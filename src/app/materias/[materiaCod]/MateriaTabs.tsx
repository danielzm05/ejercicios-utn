"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type Props = {
  materiaCod: string;
  color?: string | null;
  hasRoadmap: boolean;
};

export function MateriaTabs({ materiaCod, color, hasRoadmap }: Props) {
  const pathname = usePathname();

  const tabs = [
    { label: "Exámenes", href: `/materias/${materiaCod}/examenes` },
    { label: "Ejercicios", href: `/materias/${materiaCod}/ejercicios` },
    { label: "Recursos", href: `/materias/${materiaCod}/recursos` },
    ...(hasRoadmap
      ? [{ label: "Roadmap", href: `/materias/${materiaCod}/roadmap` }]
      : []),
  ];

  return (
    <div className="flex *:font-font2 *:text-base">
      {tabs.map((tab) => (
        <Link
          key={tab.href}
          href={tab.href}
          replace
          style={{ color: pathname === tab.href ? (color ?? undefined) : "var(--t1)" }}
          className={`border-t-2 border-x-2 py-2 px-4 rounded-t-xl border-border1 ${pathname === tab.href ? "ring-2 ring-background" : ""} `}
        >
          {tab.label}
        </Link>
      ))}
    </div>
  );
}
