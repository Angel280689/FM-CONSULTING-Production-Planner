import { FMCard, FMInput, FMPage } from "../../components/ui";

import { useWorkshop } from "../../context/WorkshopContext";

export default function WorkshopSettings() {

  const { settings } = useWorkshop();

  return (
    <FMPage
      title="Configuración del Taller"
      subtitle="Datos generales para el cálculo de capacidad."
    >
      <FMCard>

        <FMInput
          label="Nombre del Taller"
          value={settings.workshopName}
          onChange={() => {}}
        />

        <FMInput
          label="Hora Inicio Mañana"
          value={settings.morningStart}
          onChange={() => {}}
        />

        <FMInput
          label="Hora Fin Mañana"
          value={settings.morningEnd}
          onChange={() => {}}
        />

        <FMInput
          label="Hora Inicio Tarde"
          value={settings.afternoonStart}
          onChange={() => {}}
        />

        <FMInput
          label="Hora Fin Tarde"
          value={settings.afternoonEnd}
          onChange={() => {}}
        />

      </FMCard>

    </FMPage>
  );

}