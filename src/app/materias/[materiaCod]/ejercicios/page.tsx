import { createClient } from "@/lib/supabase/server";
import { Exercise } from '../../../../types/database';
import EjercicioLink from '@/components/ui/EjercicioLink';


type Props = {
  params: Promise<{ materiaCod: string }>;
};

export default async function Page({ params }: Props) {
  const { materiaCod } = await params;
  

  const supabase = await createClient();

  const { data: ejercicios, error } = await supabase
  .from('ejercicio')
  .select(`
    *,
    examen!inner(
      id_materia,
      materia!inner(acronimo)
    )
  `)
  .eq('examen.materia.acronimo', materiaCod)

  
  if (error) {
    return <p>Error al cargar los ejercicios</p>;
  }

  console.log(ejercicios);

  return (
    <div className="w-full flex flex-col">
      {ejercicios.map((e : Exercise)=>(
        <EjercicioLink key={e.id_ejercicio} id_ejercicio={e.id_ejercicio} id_examen={e.id_examen} consigna={e.consigna} />
      ))}
    </div>
  );
}
