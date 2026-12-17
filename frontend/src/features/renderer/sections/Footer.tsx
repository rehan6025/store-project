import type { FooterProps } from "../types";

export function Footer({ copyrightText }: FooterProps) {
  return (
    <footer className="border-t border-gray-200 px-6 py-8 text-center text-sm text-gray-500">
      {copyrightText}
    </footer>
  );
}
