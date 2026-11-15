import type { ComponentProps } from "react";

export function ExtLink({ href, children, ...rest }: ComponentProps<"a"> & { href: string }) {
  const external = /^https?:/.test(href);
  return (
    <a href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...rest}>
      {children}
    </a>
  );
}
