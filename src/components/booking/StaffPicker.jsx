import { Select } from "../ui/Select";
import { useTranslation } from "react-i18next";

export const StaffPicker = ({ staff = [], value, onChange }) => {
  const { t } = useTranslation();

  return (
    <Select value={value} onChange={(e) => onChange(e.target.value)}>
      <option value="">{t("reservation:selectStaff")}</option>
      {staff.map((person) => (
        <option key={person.id} value={person.id}>
          {person.fullName || person.name}
        </option>
      ))}
    </Select>
  );
};
