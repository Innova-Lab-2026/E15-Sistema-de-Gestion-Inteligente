import type { PhysicalOffice } from "@/utils/consult-type";
import { Building2, MapPin, Clock, Phone } from "lucide-react";

interface Props {
  physicalOffices: PhysicalOffice[];
}

export default function Attention({ physicalOffices }: Props) {
  if (!physicalOffices.length) return null;

  const phone = "011 4860-5200";

  return (
    <section className="flex flex-col gap-3">
      <h3 className="text-lg font-semibold text-primary-gray">
        Atención presencial
      </h3>

      {physicalOffices.map((office) => (
        <div key={office.id} className="flex items-start gap-3 text-sm">
          <div className="p-2 rounded-lg bg-semantic-blue/10 text-semantic-blue">
            <Building2 className="w-5 h-5" />
          </div>

          <div className="flex flex-col gap-2 min-w-0">
            <p className="font-semibold text-primary-gray pb-1">{office.name}</p>

            <div className="grid grid-cols-[13px_minmax(0,1fr)] items-start gap-1.5 text-xs text-primary-gray-2">
              <MapPin size={13} className="mt-0.5" />

              <p className="flex flex-wrap items-center gap-2 min-w-0">
                <span>{office.address}</span>

                <span className="shrink-0 text-xs font-medium px-3 py-1 -my-1 rounded-full bg-semantic-blue/10 text-semantic-blue whitespace-nowrap">
                  {(office.distance_meters / 1000).toFixed(1)} km
                </span>
              </p>
            </div>
            
            <p className="flex items-center gap-1.5 text-xs text-primary-gray-2">
              <Clock size={13} />
              {office.opening_hours}
            </p>

            {phone && (
              <a
                href={`tel:${phone}`}
                className="flex items-center gap-1.5 text-xs text-semantic-blue hover:text-semantic-blue"
              >
                <Phone size={13} />
                {phone}
              </a>
            )}

            <a
              href={`https://www.google.com/maps/search/?api=1&query=${office.latitude},${office.longitude}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block text-xs font-semibold text-semantic-blue hover:underline"
            >
              Cómo llegar
            </a>
          </div>
        </div>
      ))}
    </section>
  );
}
