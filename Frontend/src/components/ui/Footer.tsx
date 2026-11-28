
import { Users } from "lucide-react";

export default function Footer() {
  return (
    <footer className="w-full bg-primary-blue text-white px-4 sm:px-8 py-6">
      <div className="max-w-5xl mx-auto space-y-5">

        <div className="grid grid-cols-1 sm:grid-cols-[0.8fr_1.5fr] sm:grid-cols-2 gap-6 sm:gap-10">

          {/* Identidad del proyecto */}
          <div className="space-y-2">
            <h2 className="font-semibold text-base sm:text-lg tracking-tight">
              Gestión Inteligente
            </h2>

            <p className="text-sm text-gray-200/80 leading-relaxed">
              Una plataforma para facilitar el acceso a información
              y orientar a los ciudadanos en sus trámites y consultas.
            </p>
          </div>

          {/* Integrantes */}
          <div className="space-y-3 sm:border-l sm:border-white/20 sm:pl-8">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-primary-yellow" />
              <h3 className="text-sm font-semibold">
                Integrantes
              </h3>
            </div>

            <ul className="grid grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-2 text-left text-xs text-gray-200/80">
              <li>Víctor Pinto</li>
              <li>Santiago Lutereau</li>
              <li>Mauricio Chambi Cáceres</li>
              <li>Christiam Salcedo</li>
              <li>Ariadna Siares</li>
              <li>Maria Alejandra Cholomoniuk</li>
              <li>Aisha Hadassa Castañeda Eichenberger</li>
              <li>Ruth Mane Petit Frere</li>
              <li>Ivan Alberto Nicolas Collar Rithsen</li>
            </ul>
          </div>

        </div>

        {/* Créditos */}
        <div className="border-t border-white/15 pt-4 text-center">
          <p className="text-xs text-gray-300/70">
            © {new Date().getFullYear()} · Todos los derechos reservados
          </p>
        </div>

      </div>
    </footer>
  );
}
