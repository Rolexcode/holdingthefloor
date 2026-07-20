import type { ReactNode } from "react";
import clsx from "clsx";

type ChapterProps = {
  id: string;
  children: ReactNode;
  className?: string;
  showFloorLine?: boolean;
  bg?: string;
};

export default function Chapter({
  id,
  children,
  className,
  showFloorLine = true,
  bg = "bg-void",
}: ChapterProps) {
  return (
    <section
      id={id}
      className={clsx(
        "relative flex min-h-[100dvh] w-full items-center overflow-hidden",
        bg,
        className
      )}
    >
      {showFloorLine && <div className="floor-line" />}
      {children}
    </section>
  );
}
