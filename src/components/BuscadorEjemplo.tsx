/* El buscador por producto, dibujado con un ejemplo.

   7-dic (W7, aprobado por Carlos): /buscador-licitaciones explica que
   buscando «aseo» no aparece «servicio de higienización», pero nunca se
   veía. Licitaciones inventadas: no sale nada de la base. HTML y no
   imagen para que se lea nítido; aria-hidden porque es decorativo y el
   texto que importa para Google sigue siendo el de la página. */

const FILAS = [
  { t: "Servicio de higienización de oficinas", tipo: "Licitación", org: "Servicio de Salud de ejemplo" },
  { t: "Mantención de áreas comunes y baños", tipo: "Compra Ágil", org: "Municipalidad de ejemplo" },
  { t: "Sanitización de dependencias del liceo", tipo: "Compra Ágil", org: "Liceo de ejemplo" },
];

export default function BuscadorEjemplo() {
  return (
    <figure className="mt-14">
      <figcaption className="mb-4">
        <span className="font-display font-medium text-[22px] md:text-[26px] leading-tight tracking-[-0.03em] text-cream-50">
          Lo que buscando la palabra no aparece
        </span>
        <span className="mt-1.5 block font-sans text-[14px] text-cream-400">
          Ejemplo con licitaciones inventadas. Ninguna dice «aseo» en el título.
        </span>
      </figcaption>

      <div aria-hidden="true" className="select-none rounded-2xl bg-[#EEF1F6] p-3 sm:p-6">
        <div className="mx-auto max-w-[560px] overflow-hidden rounded-xl bg-white shadow-[0_20px_50px_-30px_rgba(0,40,120,0.45)]">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 border-b border-black/[0.07] px-5 py-3.5 sm:px-7">
            <span className="font-sans text-[12.5px] text-[#78716C]">Tú vendes</span>
            <span className="rounded-full bg-[#0064E0]/[0.08] px-3 py-1 font-sans text-[13.5px] font-semibold text-[#0064E0]">aseo</span>
            <span className="ml-auto font-sans text-[12.5px] text-[#78716C]">
              Buscando «aseo»: <b className="text-[#D80027]">0</b> · Por producto: <b className="text-[#16A34A]">3</b>
            </span>
          </div>
          <div className="px-5 py-2 sm:px-7">
            {FILAS.map((f) => (
              <div key={f.t} className="flex items-start gap-3 border-b border-black/[0.07] py-3.5 last:border-b-0">
                <div className="min-w-0 flex-1">
                  <p className="font-sans text-[14.5px] font-semibold leading-snug text-[#0A0A0A]">{f.t}</p>
                  <p className="mt-1 font-sans text-[12.5px] text-[#78716C]">
                    {f.tipo} · {f.org}
                  </p>
                </div>
                <span className="shrink-0 rounded-full bg-[#16A34A]/[0.10] px-2.5 py-1 font-sans text-[11.5px] font-semibold text-[#16A34A]">
                  Calza contigo
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </figure>
  );
}
