import Link from "next/link";
import { MarkdownViewer } from "../shared/MarkdownViewer";

interface EjercicioLinkProps {
  id_ejercicio: string;
  id_examen: string;
  consigna: string;
  index?: number | undefined;
}

function EjercicioLink({ id_ejercicio, id_examen, consigna, index }: EjercicioLinkProps) {
  return (
    <Link href={`/${id_examen}/${id_ejercicio}`}>
      <div className={`flex flex-col gap-1 py-5 hover:bg-hover/30 border-t border-t-border1`}>
        {index && (<h3 className="font-font1 text-base uppercase">Ejercicio {index}</h3>)}
        <div className="flex flex-col gap-5 text-sm sm:text-base font-font2">
          <MarkdownViewer content={consigna} />
        </div>
      </div>
    </Link>
  );
}

export default EjercicioLink;
