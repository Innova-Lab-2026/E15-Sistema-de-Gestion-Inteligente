import { resultsData } from "./resultsData";

import type { ConsultResponse } from "@/utils/consult-type";
import type { LatLngExpression } from "leaflet";
import Summary from "./Summary";
import Location from "./Location";
import Procedures from "./Procedures";
import Requirements from "./Requirements";
import Roadmap from "./Roadmap";
import Sources from "./Sources";
import Attention from "./Attencion";

export default function ResultsPage({ consult }: { consult: ConsultResponse }) {
  const position: LatLngExpression = [
    consult.location.latitude,
    consult.location.longitude,
  ];

  return (
    <main className="flex flex-col justify-start text-left bg-background-white-2 h-full mx-auto w-full gap-12 px-15 py-8 max-md:px-8">
      <h1 className="text-3xl font-semibold text-primary-gray">
        Abrir {consult.interpretation.activity.raw_text} en{" "}
        {consult.location.normalized_address}
      </h1>

      <div className="grid grid-cols-[2fr_1fr] max-sm:grid-cols-1 gap-10 w-full">
        {/* Columna izquierda */}
        <div className="flex flex-col gap-8 order-2 sm:order-1">
          {/* Resumen */}
          <Summary
            activity={consult.interpretation.activity.raw_text}
            location={consult.location.normalized_address}
            summary={{
              description: consult.summary,
              title: consult.interpretation.activity.display_name,
            }}
            steps={consult.steps.length}
            procedures={consult.sources.length}
            documents={consult.sources.length}
          />

          {/* Pasos */}
          <Roadmap stepsConsult={consult.steps} />

          {/* Tramites */}
          <Procedures procedures={resultsData.procedures} />
        </div>

        {/* Columna derecha - Mapa */}
  <Location
    position={position}
    address={consult.location.normalized_address}
  />
      </div>

      {/* Requisitos */}
      <Requirements requirements={consult.requirements} />

      {/* Fuentes */}
      <Sources />

      <div className="-mx-15 -mb-8 max-md:-mx-8">
        <div className="w-full h-0.75 bg-primary-yellow"/>
      {/* Atencion al cliente */}
      <Attention
        physicalOffices={consult.physical_offices ?? []}
      />
      </div>
      
    </main>
  );
}
