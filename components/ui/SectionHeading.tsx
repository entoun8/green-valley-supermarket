import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  children: React.ReactNode;
  className?: string;
  centered?: boolean;
}

export default function SectionHeading({
  children,
  className,
  centered = false,
}: SectionHeadingProps) {
  return (
    <h2
      className={cn(
        "text-3xl font-bold tracking-tight",
        "text-[var(--color-deep-val)]",
        centered && "text-center",
        className
      )}
    >
      {children}
    </h2>
  );
}
