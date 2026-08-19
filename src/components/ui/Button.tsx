import { ArrowUpRight } from "lucide-react";

export function Button({
  href,
  children,
  variant = "dark",
}: {
  href: string;
  children: React.ReactNode;
  variant?: "dark" | "light";
}) {
  return (
    <a className={`button button-${variant}`} href={href}>
      <span>{children}</span>
      <ArrowUpRight size={17} strokeWidth={1.5} />
    </a>
  );
}