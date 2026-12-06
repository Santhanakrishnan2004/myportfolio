import { clsx } from "clsx";

export function Section({
  children,
  className,
  as: Tag = "section",
}: {
  children: React.ReactNode;
  className?: string;
  as?: keyof React.JSX.IntrinsicElements;
}) {
  return (
    <Tag className={clsx("mx-auto max-w-content px-6 py-20 lg:px-8 lg:py-28", className)}>
      {children}
    </Tag>
  );
}