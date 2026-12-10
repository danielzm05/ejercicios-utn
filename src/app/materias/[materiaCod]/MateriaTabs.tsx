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
    <div className="flex gap-10 *:font-font2 *:text-base *:hover:underline">
      {tabs.map((tab) => (
        <Link
          key={tab.href}
          href={tab.href}
          replace
          style={{ color: pathname === tab.href ? (color ?? undefined) : "var(--t1)" }}
        >
          {tab.label}
        </Link>
      ))}
    </div>
  );
}
