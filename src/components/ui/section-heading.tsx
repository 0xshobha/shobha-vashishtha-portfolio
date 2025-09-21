import { cn } from "@/lib/utils";

export function SectionTitle({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <h2 className={cn("text-3xl font-bold tracking-tight md:text-4xl", className)}>
      {children}
    </h2>
  );
}

export function SectionSubtitle({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <p className={cn("mt-4 max-w-2xl mx-auto text-lg text-muted-foreground", className)}>
      {children}
    </p>
  );
}
