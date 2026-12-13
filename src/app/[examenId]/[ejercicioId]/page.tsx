import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { isNotFoundError } from "@/lib/supabase/errors";
import { MarkdownViewer } from "@/components/shared/MarkdownViewer";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";

interface Ejercicio {
  id_ejercicio: string;
  id_examen: string;
  consigna: string;
  respuesta: string | null;
  numero: number | null;
  video: string | null;
  created_at: string;
}

interface Examen {
  id: string;
  descripcion: string;
  año: number;
  profesor?: {
    nombre: string;
  };
  examen_categoria: {
    nombre: string;
    color: string;
  };
  ejercicio: Ejercicio[];
}

interface PageProps {
  params: Promise<{ examenId: string; ejercicioId: string }>;
}

export default async function Page({ params }: PageProps) {
  const { examenId, ejercicioId } = await params;
  const supabase = await createClient();

  const { data: examen, error } = await supabase.from("examen").select("*, examen_categoria(*), ejercicio(*)").eq("id_examen", examenId).single<Examen>();

  if (isNotFoundError(error) || !examen) {
    notFound();
  }

  if (error) {
    console.error("Error al cargar el ejercicio:", error);
    return <p>Error al cargar el ejercicio</p>;
  }

  const ejercicioIndex = examen.ejercicio.findIndex((e) => e.id_ejercicio === ejercicioId);

  if (ejercicioIndex === -1) {
    notFound();
  }

  const ejercicio = examen.ejercicio[ejercicioIndex];
  const prevEjercicio = examen.ejercicio[ejercicioIndex - 1] ?? null;
  const nextEjercicio = examen.ejercicio[ejercicioIndex + 1] ?? null;

  return (
    <main className="h-full flex flex-col gap-10 justify-left py-20 px-8 sm:px-20">
      <article className="flex flex-col gap-3 bg-card font-font2 rounded-xl border-2 border-border1 shadow-bs1 sm:text-2xl">
        <header className="font-font1">
          <div className="rounded-t-xl font-font1 text-t1 text-3xl px-5 py-1 border-t-6 border-t-amber-50/50 border-b-6 border-b-black/50" style={{backgroundColor: examen.examen_categoria.color}}>
            <p className="font-font2 font-semibold uppercase text-base text-t1">Ejercicio {ejercicioIndex+1}</p>
          </div>
          <div className="bg-card2 px-5 py-1">
            <Link href={`/${examenId}`} className="font-font2 text-base text-t2 uppercase font-semibold hover:underline">
              {examen.examen_categoria.nombre} {examen.año}
            </Link>
          </div>
        </header>
        <section className="flex flex-col gap-5 p-5 text-base">
      
          <MarkdownViewer content={ejercicio.consigna} />

          {ejercicio.respuesta && (
            <details className="flex flex-col gap-3">
              <summary className="text-2xl cursor-pointer text-t1 font-font1 select-none">Ver respuesta</summary>
              <div className="text-t2">
                <MarkdownViewer content={ejercicio.respuesta} />
              </div>
            </details>
          )}
        </section>

        <footer className="flex justify-end items-center">
          <label htmlFor="check-ejercicio" className="flex items-center gap-2 font-font2 text-base text-t2 px-5 py-3 cursor-pointer">
            <input type="checkbox" name="check-ejercicio" id="check-ejercicio" title="Marcar como completado" className="h-5 w-5 rounded-none accent-success"/>
            Completado
          </label>

          {prevEjercicio &&
            <Link href={`/${examenId}/${prevEjercicio.id_ejercicio}`} title={`Ejercicio ${ejercicioIndex}`} className="p-3 text-t2 ">
              <ChevronLeft size={22} />
            </Link>}


            <Link href={`/${examenId}/${nextEjercicio?.id_ejercicio}`} title={`Ejercicio ${ejercicioIndex+2}`} className={`p-3 text-t2 border-border2 ${nextEjercicio ? 'visible' : 'invisible'}`}>
              <ChevronRight size={22} />
            </Link>
        </footer>
      </article>
    </main>
  );
}
