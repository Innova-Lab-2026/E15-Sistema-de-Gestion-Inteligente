import Alert from "../ui/Alert";

export default function ContextZone({ isAllowed }: { isAllowed: boolean }) {
  return (
    <div>
      {/* Contexto de la zona */}
      <h3 className="text-base font-semibold text-primary-gray">
        Contexto de la zona
      </h3>

      <div className="flex flex-col gap-4">
        {isAllowed && (
          <Alert
            title="El rubro está permitido en esta dirección"
            layout="block"
            message="La actividad cumple con la normativa de Mixtura de Usos del lote."
            type="info"
          />
        )}
        {!isAllowed && (
          <Alert
            title="Actividad no permitida en esta parcela"
            layout="block"
            message={
              "egún el Código Urbanístico (Ciudad 3D), este rubro no está habilitado para la mixtura de usos de la dirección ingresada. Probá consultando otra ubicación o corredor comercial."
            }
            type="error"
          />
        )}

        <Alert
          title="Area de protección histórica"
          layout="block"
          message="La marquesina del local requiere aprobación (APH)."
          type="warning"
        />
      </div>
    </div>
  );
}
