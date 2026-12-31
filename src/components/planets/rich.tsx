import type { ReactNode } from "react";
import Link from "next/link";
import { routes } from "@/lib/routes";

const TOKEN = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*/g;

/** True when an internal path is a real, registered page. */
export const isLive = (href: string) => routes.some((r) => r.path === href.split("#")[0]);

/** A link that turns into plain text while its page doesn't exist yet. */
export function LiveLink({
  href,
  children,
  className = "font-medium text-slate-900 underline underline-offset-4 hover:text-[#3d3a6b]",
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  if (!href.startsWith("/")) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
        {children}
      </a>
    );
  }
  return isLive(href) ? (
    <Link href={href} className={className}>
      {children}
    </Link>
  ) : (
    <>{children}</>
  );
}

/** Copy with [links](/path) and **bold**. */
export function Rich({ children }: { children: string }) {
  const out: ReactNode[] = [];
  let last = 0;
  for (const m of children.matchAll(TOKEN)) {
    if (m.index > last) out.push(children.slice(last, m.index));
    out.push(
      m[3] ? (
        <strong key={m.index}>{m[3]}</strong>
      ) : (
        <LiveLink key={m.index} href={m[2]}>
          {m[1]}
        </LiveLink>
      ),
    );
    last = m.index + m[0].length;
  }
  out.push(children.slice(last));
  return <>{out}</>;
}
