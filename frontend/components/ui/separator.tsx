import * as React from "react";

function Separator({
  className,
  orientation = "horizontal",
  ...props
}: React.ComponentProps<"div"> & {
  orientation?: "horizontal" | "vertical";
}) {
  return (
    <div
      data-slot="separator"
      data-orientation={orientation}
      className={`shrink-0 bg-border ${
        orientation === "horizontal" ? "h-px w-full" : "h-full w-px"
      } ${className ?? ""}`}
      {...props}
    />
  );
}

export default Separator;