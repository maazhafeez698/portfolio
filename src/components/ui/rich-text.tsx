import type { Rich } from "@/content/types";

export function RichText({ value }: { value: Rich }) {
  return (
    <>
      {value.map((seg, i) =>
        typeof seg === "string" ? (
          seg
        ) : "b" in seg ? (
          <b key={i}>{seg.b}</b>
        ) : (
          <span key={i} className="hand-underline">
            {seg.u}
          </span>
        ),
      )}
    </>
  );
}
