import type { ConsultResponse } from "@/utils/consult-type";
import type { LatLngExpression } from "leaflet";
import Attention from "./Attention";
import Location from "./Location/Location";
import Procedures from "./Procedures";
import Requirements from "./Requirements";
import Roadmap from "./Roadmap";
import Sources from "./Sources";
import Summary from "./Summary";

export default function ResultsPage({ consult }: { consult: ConsultResponse }) {
  const position: LatLngExpression = [
    consult.location.latitude,
    consult.location.longitude,
  ];

  return (
    <>
      <main className="flex flex-col justify-start text-left bg-background-white-2 h-full mx-auto w-full max-w-6xl gap-8 sm:gap-10 px-4 sm:px-8 lg:px-12 py-6 sm:py-8">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-primary-gray wrap-break-word leading-tight">
          Abrir {consult.interpretation.activity.raw_text} en{" "}
          {consult.location.normalized_address}
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr] gap-6 sm:gap-8 lg:gap-10 w-full items-start">
          {/* Columna izquierda */}
          <div className="flex flex-col gap-6 sm:gap-8 w-full min-w-0 order-2 md:order-1">
            {/* Resumen */}
            <Summary
              activity={consult.interpretation.activity.raw_text}
              location={consult.location.normalized_address}
              summary={{
                description: consult.summary,
                title: consult.interpretation.activity.display_name,
              }}
              steps={consult.steps.length || 0}
              procedures={consult.documents.slice(0, 3).length || 0}
              documents={consult.documents.length || 0}
            />

            {/* Pasos */}
            <Roadmap stepsConsult={consult.steps} />

            {/* Tramites */}
            <Procedures procedures={consult.documents} />
          </div>

          {/* Columna derecha - Mapa */}
          <div className="order-1 md:order-2">
            <Location
              position={position}
              address={consult.location.normalized_address}
              isAllowed={consult.zoning.rubro_allowed}
              establishments={consult.territorial_information}
            />
          </div>
        </div>

        {/* Requisitos */}
        <Requirements requirements={consult.requirements} />

        {/* Fuentes */}
        <Sources />
      </main>

      {/* Separador */}
      <div className="w-full h-0.75 bg-primary-yellow" />
      
      {/* Atencion al cliente */}
      <div className="w-full bg-background-gray-2">
        <div className="mx-auto max-w-6xl gap-8 sm:gap-10 px-4 sm:px-8 lg:px-12 py-6 sm:py-8">
          <Attention physicalOffices={consult.physical_offices ?? []} />
        </div>
      </div>
    </>
  );
}
