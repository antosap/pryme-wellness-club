import { Container } from "./Container";

export function Section({
  id,
  children,
  className = "",
  dark = false,
}: {
  id?: string;
  children: React.ReactNode;
  className?: string;
  dark?: boolean;
}) {
  return (
    <section id={id} className={`section ${dark ? "section-dark" : ""} ${className}`}>
      <Container>{children}</Container>
    </section>
  );
}