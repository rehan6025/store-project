import { useEffect, useRef } from "react";
import type { ClipboardEvent, KeyboardEvent } from "react";

type EditableTag = "span" | "p" | "h1" | "h2" | "h3" | "div";

interface EditableTextProps {
  value: string;
  onChange: (value: string) => void;
  as?: EditableTag;
  multiline?: boolean;
  className?: string;
  placeholder?: string;
  ariaLabel?: string;
}

function insertPlainTextAtSelection(text: string): void {
  const selection = window.getSelection();
  if (!selection || selection.rangeCount === 0) return;

  const range = selection.getRangeAt(0);
  range.deleteContents();

  const textNode = document.createTextNode(text);
  range.insertNode(textNode);

  range.setStartAfter(textNode);
  range.collapse(true);
  selection.removeAllRanges();
  selection.addRange(range);
}

export function EditableText({
  value,
  onChange,
  as = "span",
  multiline = false,
  className = "",
  placeholder = "Click to edit",
  ariaLabel,
}: EditableTextProps) {
  const elementRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = elementRef.current;
    if (!el) return;
    if (document.activeElement !== el && el.textContent !== value) {
      el.textContent = value;
    }
  }, [value]);

  function handleBlur() {
    const el = elementRef.current;
    if (!el) return;
    const raw = el.textContent ?? "";
    const normalized = multiline ? raw : raw.replace(/[\r\n]+/g, " ");
    if (el.textContent !== normalized) {
      el.textContent = normalized;
    }
    if (normalized !== value) {
      onChange(normalized);
    }
  }

  function handlePaste(event: ClipboardEvent<HTMLElement>) {
    event.preventDefault();
    const plain = event.clipboardData.getData("text/plain");
    const sanitized = multiline ? plain : plain.replace(/[\r\n]+/g, " ");
    insertPlainTextAtSelection(sanitized);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (!multiline && event.key === "Enter") {
      event.preventDefault();
      event.currentTarget.blur();
    }
  }

  const Tag = as;

  return (
    <Tag
      ref={(node: HTMLElement | null) => {
        elementRef.current = node;
      }}
      contentEditable
      suppressContentEditableWarning
      role="textbox"
      aria-label={ariaLabel}
      aria-multiline={multiline}
      data-placeholder={placeholder}
      onBlur={handleBlur}
      onPaste={handlePaste}
      onKeyDown={handleKeyDown}
      className={`min-w-[1ch] cursor-text rounded-sm transition-shadow outline-none empty:before:text-gray-400 empty:before:content-[attr(data-placeholder)] focus:ring-2 focus:ring-gray-400 focus:ring-offset-1 ${className}`}
    />
  );
}
