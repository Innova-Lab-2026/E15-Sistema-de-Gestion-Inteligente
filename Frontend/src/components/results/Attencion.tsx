import type { PhysicalOffice } from "@/utils/consult-type";
import { Building2, MapPin, Clock, Phone } from "lucide-react";

interface Props {
  physicalOffices: PhysicalOffice[];
}

export default function Attention({ physicalOffices }: Props) {
  if (!physicalOffices.length) return null;

  const phone = "011 4860-5200";

  return (
    <section className="space-y-3 bg-background-gray px-15 py-6 max-md:px-8">
      <h3 className="text-lg font-semibold text-primary-gray">
        Atención presencial
      </h3>

      {physicalOffices.map((office) => (
        <div key={office.id} className="flex items-start gap-3 text-sm">

          <div className="p-2 rounded-lg bg-semantic-blue/10 text-semantic-blue">
            <Building2 className="w-5 h-5" />
          </div>

          <div className="min-w-0 space-y-1">
            <p className="font-semibold text-primary-gray">
              {office.name}
            </p>

            <p className="flex items-center gap-1.5 text-xs text-primary-gray-2">
              <MapPin size={13} />
              {office.address}
            </p>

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
