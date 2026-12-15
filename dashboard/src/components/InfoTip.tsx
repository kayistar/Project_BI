import { useState } from "react";
import { Info } from "lucide-react";

export function InfoTip({ text }: { text: string }) {
  const [open, setOpen] = useState(false);

  return (
    <button
      type="button"
      className="tip-btn"
      aria-label={text}
      aria-expanded={open}
      onClick={() => setOpen(true)}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onBlur={() => setOpen(false)}
      onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
    >
      <Info size={14} />
      <span className={"tip-popover" + (open ? " shown" : "")} role="tooltip">
        {text}
      </span>
    </button>
  );
}
