import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { isNotFoundError } from "@/lib/supabase/errors";
import EjercicioLink from "@/components/ui/EjercicioLink";

export default async function page({ params }: { params: { examenId: string } }) {
  const { examenId } = await params;

  const supabase = await createClient();
  const { data: examen, error } = await supabase
    .from("examen")
    .select("*, ejercicio(*), examen_categoria(*), materia(*), profesor(*)")
    .order("created_at", { referencedTable: "ejercicio", ascending: true })
    .eq("id_examen", examenId)
    .single();

  if (isNotFoundError(error) || !examen) {
    notFound();
  }

  if (error) {
    console.error("Error al cargar el examen:", error);
    return <p>Error al cargar el examen</p>;
  }

  interface Ejercicio {
    id_ejercicio: string;
    id_examen: string;
    consigna: string;
  }

  return (
    <main className="h-full flex gap-10 justify-center py-20 px-8 bg-background">
      {examen && (
        <article className="w-full md:sm:max-w-[60vw] flex flex-col shadow-bs1 bg-white text-black px-8 p-8">
          <header className="flex flex-col justify-center min-h-25 font-font1 uppercase gap-5">
            <span className="text-center text-lg">
              UTN - {examen.materia.nombre} - {examen.examen_categoria.nombre} {examen.año} 
            </span>
            {examen.profesor && <span className="text-sm"> Prof. {examen.profesor.nombre}</span>}
          </header>

          <div className="flex flex-col">
            {examen.ejercicio.map((ejercicio: Ejercicio, index: number) => (
              <EjercicioLink
                key={ejercicio.id_ejercicio}
                id_ejercicio={ejercicio.id_ejercicio}
                consigna={ejercicio.consigna}
                id_examen={examen.id_examen}
                index={index + 1}
              />
            ))}
          </div>
        </article>
      )}
    </main>
  );
}
