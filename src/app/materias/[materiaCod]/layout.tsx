import { IconRenderer } from "@/components/ui/IconRenderer";
import { createClient } from "@/lib/supabase/server";
import type { Materia } from "@/types/database";
import { notFound } from "next/navigation";
import { MateriaTabs } from "./MateriaTabs";

type Props = {
  children: React.ReactNode;
  params: Promise<{ materiaCod: string }>;
};

export default async function MateriaLayout({ params, children }: Props) {
  const { materiaCod } = await params;
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("materia")
    .select("*")
    .eq("acronimo", materiaCod)
    .single();

  if (error || !data) notFound();

  const materia = data as Materia;

  return (
    <section className="h-full flex flex-col gap-10 justify-left pt-20">
      <header className="flex flex-col gap-15 border-b-2 border-border1 px-5 sm:px-10">
        <div className="flex gap-7 items-center">
          <span
            className="grid content-center bg-card p-3 rounded-xs h-full w-auto outline-3 shadow-bs1"
            style={{ color: materia.color_border }}
          >
            <IconRenderer iconName={materia.icon_name ?? "BookText"} size={48} />
          </span>
          <span>
            <h1 className="font-font1 text-t1 text-3xl sm:text-5xl">{materia.nombre}</h1>
            <span className="font-font2 text-t2">Estudiantes cursando:</span>
          </span>
        </div>

        <MateriaTabs
          materiaCod={materiaCod}
          color={materia.color_border}
          hasRoadmap={materia.hasRoadmap === true}
        />
      </header>

      {children}
    </section>
  );
}
