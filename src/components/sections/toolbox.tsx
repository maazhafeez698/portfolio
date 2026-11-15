import type { CSSProperties } from "react";
import { toolbox } from "@/content/toolbox";
import { ToolLogo } from "./tool-logo";

export function ToolboxSection() {
  return (
    <div className="tool-groups">
      {toolbox.map((group) => {
        const groupId = `tools-${group.caption.toLowerCase().replace(/\s+/g, "-")}`;
        return (
          <section key={group.caption} className="tool-group" aria-labelledby={groupId}>
            <h3 id={groupId}>{group.caption}</h3>
            <div className="tool-chips" role="list">
              {group.items.map((tool) => (
                <span
                  key={tool.name}
                  className="chip"
                  style={{ "--c": tool.color } as CSSProperties}
                  role="listitem"
                >
                  <ToolLogo icon={tool.icon} />
                  {tool.name}
                </span>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
