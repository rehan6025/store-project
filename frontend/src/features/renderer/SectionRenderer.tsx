import type { Section } from "./types";
import { sectionRegistry } from "./sectionRegistry";

interface SectionRendererProps {
  section: Section;
}

export function SectionRenderer({ section }: SectionRendererProps) {
  switch (section.type) {
    case "hero": {
      const Component = sectionRegistry.hero;
      return <Component {...section.props} />;
    }
    case "product-grid": {
      const Component = sectionRegistry["product-grid"];
      return <Component {...section.props} />;
    }
    case "text-block": {
      const Component = sectionRegistry["text-block"];
      return <Component {...section.props} />;
    }
    case "footer": {
      const Component = sectionRegistry.footer;
      return <Component {...section.props} />;
    }
    default: {
      const unknownSection = section as { type: string };
      if (import.meta.env.DEV) {
        console.warn(`[renderer] Unknown section type: "${unknownSection.type}"`, section);
      }
      return (
        <div>
          Unsupported section type: <code>{unknownSection.type}</code>
        </div>
      );
    }
  }
}
