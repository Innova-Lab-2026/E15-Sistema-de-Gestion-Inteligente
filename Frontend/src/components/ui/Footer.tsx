import { Users } from "lucide-react";

export default function Footer() {
  return (
    <footer className="w-full bg-primary-blue text-white px-4 sm:px-8 py-6">
      <div className="flex flex-col gap-5 max-w-5xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-[0.8fr_1.5fr] gap-6 sm:gap-10">
          {/* Identidad del proyecto */}
          <div className="flex flex-col gap-2">
            <h2 className="font-semibold text-base sm:text-lg tracking-tight">
              Gestión Inteligente
            </h2>

            <p className="text-sm text-gray-200/80 leading-relaxed">
              Una plataforma para facilitar el acceso a información y orientar a
              los ciudadanos en sus trámites y consultas.
            </p>
          </div>

          {/* Integrantes */}
          <div className="flex flex-col gap-3 sm:border-l sm:border-white/20 sm:pl-8">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-primary-yellow" />
              <h3 className="text-sm font-semibold">Integrantes</h3>
            </div>

            <ul className="grid grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-2 text-left text-xs text-gray-200/80">
              <li>
                <a href="mailto:victorpintowake@gmail.com" target="_blank">
                  Víctor Pinto
                </a>
              </li>
              <li>
                <a href="mailto:lutereau.s@gmail.com" target="_blank">
                  Santiago Lutereau
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/in/mauriciochambi/"
                  target="_blank"
                >
                  Mauricio Chambi Cáceres
                </a>
              </li>
              <li>
                <a href="mailto:salcedochristian04@gmail.com" target="_blank">
                  Christian Salcedo
                </a>
              </li>
              <li>
                <a href="mailto:ariadnacursos518@gmail.com" target="_blank">
                  Ariadna Siares
                </a>
              </li>
              <li>
                <a href="mailto:aleniuk8@gmail.com" target="_blank">
                  Maria Alejandra Cholomoniuk
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/in/aisha-hadassa-casta%C3%B1eda-eichenberger-424a49335/"
                  target="_blank"
                >
                  Aisha Hadassa Castañeda Eichenberger
                </a>
              </li>
              <li>
                <a href="mailto:ruthpetit97@gmail.com" target="_blank">
                  Ruth Mane Petit Frere
                </a>
              </li>
              <li>
                <a href="mailto:iancvasques@gmail.com" target="_blank">
                  Ivan Alberto Nicolas Collar Rithsen
                </a>
              </li>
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
