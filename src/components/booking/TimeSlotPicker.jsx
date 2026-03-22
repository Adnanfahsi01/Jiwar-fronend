import { Select } from "../ui/Select";
import { useTranslation } from "react-i18next";

const defaultSlots = ["09:00", "09:30", "10:00", "10:30", "11:00", "14:00", "14:30", "15:00", "16:00"];

export const TimeSlotPicker = ({ value, onChange, slots = defaultSlots }) => {
  const { t } = useTranslation();

  return (
    <Select value={value} onChange={(e) => onChange(e.target.value)}>
      <option value="">{t("reservation:selectTime")}</option>
      {slots.map((slot) => (
        <option key={slot} value={slot}>
          {slot}
        </option>
      ))}
    </Select>
  );
};
