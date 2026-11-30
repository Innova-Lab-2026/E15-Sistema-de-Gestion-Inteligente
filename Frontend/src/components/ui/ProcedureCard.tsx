export default function ProcedureCard({
  title,
  description,
  url_fuente,
}: {
  title: string;
  description: string;
  url_fuente: string;
}) {
  return (
    <article className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 sm:p-6 w-full bg-background-gray rounded-xl border border-secundary-gray shadow-[0_4px_4px_0px_rgba(0,0,0,0.25)]">
      <div className="min-w-0 flex flex-col gap-1.5 sm:gap-2">
        <h3 className="text-sm sm:text-base font-semibold text-primary-gray wrap-break-word">
          {title}
        </h3>

        <p className="text-xs sm:text-sm text-primary-gray-2 wrap-break-word leading-relaxed">
          {description}
        </p>
      </div>

      <button
        onClick={() => window.open(url_fuente)}
        className="w-full sm:w-auto shrink-0 px-4 py-2 rounded-lg border bg-secundary-gray text-primary-gray-2 font-medium hover:bg-semantic-blue/10 hover:border-semantic-blue hover:text-semantic-blue transition-colors cursor-pointer active:scale-[0.98] text-xs sm:text-sm text-center"
      >
        Ver detalles
      </button>
    </article>
  );
}
