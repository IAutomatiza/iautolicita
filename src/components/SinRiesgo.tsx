/* 7-dic: la frase que quita el miedo a comprometerse, pegada a cada botón
   de prueba (buena práctica: va al lado del botón, no abajo en la página).
   Respaldada por los Términos: «No hay permanencia mínima: puedes cancelar
   cuando quieras». Un solo lugar para el texto, así no se desalinea. */

export const SIN_RIESGO = ["Sin tarjeta", "sin permanencia", "cancelas cuando quieras"];
export const SIN_RIESGO_CON_DIAS = ["14 días gratis", "sin tarjeta", "sin permanencia"];

export default function SinRiesgo({
  items = SIN_RIESGO,
  oscuro = false,
  className = "",
}: {
  items?: string[];
  oscuro?: boolean;
  className?: string;
}) {
  return (
    <p
      className={`font-sans text-[13.5px] leading-[1.5] ${oscuro ? "text-white/60" : "text-cream-400"} ${className}`}
    >
      {items.join(" · ")}
    </p>
  );
}
