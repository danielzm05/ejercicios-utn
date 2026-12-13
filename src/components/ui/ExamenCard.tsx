import { User } from "lucide-react";
import Link from "next/link";
interface ExamenCardProps {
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
}

export function ExamenCard({ id, descripcion, año, profesor, examen_categoria }: ExamenCardProps) {

  return (
    <Link href={`/${id}`} className="w-min">
      <article className="w-40 flex flex-col rounded-sm bg-card h-45 shadow-bs1 py-3 px-5 outline-2 outline-border1 border-l-4 hover:-translate-y-0.5 transition" style={{borderColor: examen_categoria.color}}>
          <h2 className="font-font1 text-base text-t1">{año} {examen_categoria.nombre} </h2>
          

          {profesor && (
            <p className="flex items-center gap-1 font-font2 text-sm text-t2">
              <User size={14}/>
              {profesor.nombre}
            </p>
          )}

          <p className="font-font2 text-sm text-t2">{descripcion}</p>
      </article>
    </Link>
  )
}

