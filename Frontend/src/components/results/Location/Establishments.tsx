import type { TerritorialInformation } from "@/utils/consult-type";
import { Store, MapPin, Building2 } from "lucide-react";

interface Props {
  items: TerritorialInformation[];
}

export default function Establishments({ items }: Props) {
  const item = items.find((item) =>
    item.source_ids.includes("source-002")
  );

  if (!item) return null;

  const description = item.description;

  const totalCaba = description.match(
    /(\d+)\s+locales en CABA/i
  );

  const comuna = description.match(
    /Comuna\s+([^:]+):\s*(\d+)\s+establecimientos/i
  );

  const barrio = description.match(
    /Barrio\s+([^:]+):\s*(\d+)\s+establecimientos/i
  );

  const formatNumber = (value: string) =>
    Number(value).toLocaleString("es-AR");


  return (
    <section className="flex flex-col gap-3 p-2">

      {/* Título */}
      <div className="flex items-center gap-2">
        <Store className="w-5 h-5 text-semantic-blue shrink-0" />

        <h3 className="text-base sm:text-lg font-semibold text-primary-gray">
          Oferta gastronómica
        </h3>
      </div>

      <div className="flex flex-col gap-3">
        {/* Barrio - Dato principal */}
        {barrio && (
          <div className="flex flex-col gap-0.5">
            <span className="text-2xl font-bold text-primary-gray">
              {formatNumber(barrio[2])}
            </span>
            <p className="text-sm text-primary-gray-2">
              Establecimientos en {barrio[1]}
            </p>
          </div>
        )}

        {/* Comuna y CABA */}
        {(comuna || totalCaba) && (
          <div className="grid grid-cols-2 md:grid-cols-1 gap-3 pt-3 border-t border-secundary-gray">

            {comuna && (
              <div className="flex items-center gap-3 max-[400px]:flex-col max-[400px]:items-start">
                <div className="p-2 rounded-lg bg-semantic-blue/10 text-semantic-blue shrink-0">
                  <MapPin size={18} />
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="text-xs sm:text-sm text-primary-gray-2">
                    Comuna {comuna[1]}
                  </span>
                  <div className="flex flex-wrap items-baseline gap-x-1">
                    <span className="text-xl font-semibold text-primary-gray tabular-nums">
                      {formatNumber(comuna[2])}
                    </span>
                    <span className="text-sm max-[350px]:text-xs text-primary-gray-2">
                      establecimientos
                    </span>
                  </div>
                </div>
              </div>
            )}

            {totalCaba && (
              <div className="flex items-center gap-3 max-[400px]:flex-col max-[400px]:items-start">
                <div className="p-2 rounded-lg bg-semantic-blue/10 text-semantic-blue shrink-0">
                  <Building2 size={18} />
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="text-xs sm:text-sm text-primary-gray-2">
                    CABA
                  </span>
                  <div className="flex flex-wrap items-baseline gap-x-1">
                    <span className="text-xl font-semibold text-primary-gray tabular-nums">
                      {formatNumber(totalCaba[1])}
                    </span>
                    <span className="text-sm max-[350px]:text-xs text-primary-gray-2">
                      establecimientos
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
