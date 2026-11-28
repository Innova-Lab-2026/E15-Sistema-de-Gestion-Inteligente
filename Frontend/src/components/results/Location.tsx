import { useState } from "react";
import { type LatLngExpression } from "leaflet";
import MapLocation from "@/components/ui/MapLocation";
import Alert from "../ui/Alert";

interface Props {
  position: LatLngExpression;
  address: string;
}

export default function Location({
  position,
  address,
}: Props) {
  const [showMap, setShowMap] = useState(false);

  return (
    <article className="flex flex-col p-6 h-fit w-full gap-4 bg-background-gray rounded-xl border border-secundary-gray shadow-[0_4px_4px_0px_rgba(0,0,0,0.25)] order-1 sm:order-2">

      {/* Ubicación */}
      <div className="flex flex-col gap-4 w-full h-full bg-background-white border-2 border-background-gray-2 p-4 rounded-xl">
        <div>
          <h2 className="text-xl font-semibold text-primary-gray bg-background-white">
            Ubicación
          </h2>

          <p className="text-primary-gray text-sm">
            {address}
          </p>
        </div>

        <div className="h-[250px] w-[250px] mx-auto">
          <MapLocation position={position} />
        </div>

        <button
          onClick={() => setShowMap(true)}
          className="shrink-0 px-4 py-2 bg-semantic-blue text-white hover:brightness-95 active:scale-[0.98] transition-all cursor-pointer font-semibold rounded-lg text-sm sm:text-base"
        >
          Abrir mapa interactivo
        </button>
      </div>

      {/* Modal del mapa */}
      {showMap && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 p-3 sm:p-6"
          onClick={() => setShowMap(false)}
        >
          <div
            className="flex flex-col w-full max-w-6xl h-[85dvh] max-h-[900px] bg-primary-gray rounded-xl border border-primary-blue shadow-[0_8px_30px_rgba(0,0,0,0.25)] p-3 sm:p-5 gap-3 sm:gap-4 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Cabecera */}
            <div className="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <h2 className="text-lg sm:text-xl font-semibold text-white">
                  Ubicación
                </h2>

                <p className="text-xs sm:text-sm text-white truncate">
                  {address}
                </p>
              </div>

              <button
                onClick={() => setShowMap(false)}
                className="shrink-0 flex items-center justify-center px-3 sm:px-4 py-2 text-primary-gray border rounded-lg font-semibold text-sm hover:bg-background-gray-2 bg-primary-yellow active:scale-[0.98] transition-all border-primary-blue"
              >
                ✕ <span className="hidden sm:inline ml-2">Cerrar</span>
              </button>
            </div>

            {/* Mapa ampliado */}
            <div className="flex-1 min-h-0 w-full overflow-hidden rounded-xl border border-primary-blue bg-white shadow-sm">
              <MapLocation
                position={position}
              />
            </div>

            <p className="text-xs text-secundary-gray text-center">
              Podés acercar o alejar el mapa utilizando la rueda del mouse o los controles de zoom.
            </p>
          </div>
        </div>
      )}

      {/* Contexto de la zona */}
      <h3 className="text-base font-semibold text-primary-gray">
        Contexto de la zona
      </h3>

      <div className="flex flex-col gap-4">
        <Alert
          title="Alta densidad peatonal"
          layout="block"
          message="Zona de alto tráfico ideal para cafeterías"
          type="info"
        />

        <Alert
          title="Area de protección histórica"
          layout="block"
          message="La marquesina del local requiere aprobación (APH)."
          type="warning"
        />
      </div>
    </article>
  );
}
