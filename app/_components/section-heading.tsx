import { ReactNode } from "react";
import { cn } from "../_lib/utils";

interface SectionHeadingProps {
  id?: string;
  title: string;
  aside?: ReactNode;
  className?: string;
}

/** Título de seção em serifa, com uma nota discreta à direita. */
const SectionHeading = ({
  id,
  title,
  aside,
  className,
}: SectionHeadingProps) => {
  return (
    <div
      className={cn(
        "flex items-baseline justify-between gap-4 pb-4",
        className,
      )}
    >
      <h2 id={id} className="heading text-title">
        {title}
      </h2>
      {aside && (
        <div className="shrink-0 text-caption text-muted-foreground">
          {aside}
        </div>
      )}
    </div>
  );
};

export default SectionHeading;
