import { clsx } from "clsx";

type PageShellProps = {
  children: React.ReactNode;
  className?: string;
  wide?: boolean;
};

export function PageShell({ children, className, wide = false }: PageShellProps) {
  return <div className={clsx("page-shell", wide && "page-shell-wide", className)}>{children}</div>;
}
