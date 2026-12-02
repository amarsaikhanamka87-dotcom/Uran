import { MEASUREMENT_FIELDS } from "@/lib/constants";
import { useDictionary } from "@/lib/i18n/useDictionary";
import type { MeasurementKey, Measurements } from "@/types/pattern";
import MeasurementSlider from "./MeasurementSlider";
import PanelSection from "./PanelSection";

type MeasurePanelProps = { measurements: Measurements; onChange: (key: MeasurementKey, value: number) => void };

export default function MeasurePanel({ measurements, onChange }: MeasurePanelProps) {
  const { measure: t, measurements: labels } = useDictionary().studio;

  return (
    <PanelSection title={t.title} hint={t.hint}>
      {MEASUREMENT_FIELDS.map((field) => (
        <MeasurementSlider
          key={field.key}
          id={`measure-${field.key}`}
          label={labels[field.key]}
          value={measurements[field.key]}
          min={field.min}
          max={field.max}
          decreaseLabel={t.decrease}
          increaseLabel={t.increase}
          unit={t.unit}
          onChange={(value) => onChange(field.key, value)}
        />
      ))}
    </PanelSection>
  );
}
