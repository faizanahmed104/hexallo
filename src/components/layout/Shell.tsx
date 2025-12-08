import type { ReactNode } from "react";

type ShellProps = {
  children: ReactNode;
  className?: string;
};

export function Shell({ children }: ShellProps) {
  return <div className="min-h-screen bg-grayHex-light">{children}</div>;
}

export function Constrained({ children, className = "" }: ShellProps) {
  return (
    <div
      className={`mx-auto max-w-shell bg-white shadow-sm ${className}`.trim()}
    >
      {children}
    </div>
  );
}

export function FullWidth({ children, className = "" }: ShellProps) {
  return <div className={`w-full ${className}`.trim()}>{children}</div>;
}
