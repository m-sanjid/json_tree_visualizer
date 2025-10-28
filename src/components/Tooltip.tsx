import React, { useState } from "react";

interface TooltipWrapperProps {
  content: React.ReactNode;
  children: React.ReactNode;
}

export default function TooltipWrapper({
  content,
  children,
}: TooltipWrapperProps) {
  const [visible, setVisible] = useState(false);

  return (
    <div
      className="relative inline-block"
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
    >
      {children}
      {visible && (
        <div className="bg-popover text-popover-foreground border-border absolute bottom-full left-1/2 z-50 mb-2 w-max -translate-x-1/2 rounded border px-2 py-1 text-xs whitespace-nowrap shadow-md">
          {content}
        </div>
      )}
    </div>
  );
}
