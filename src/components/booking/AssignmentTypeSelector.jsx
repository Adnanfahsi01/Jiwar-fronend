import { Tabs } from "../ui/Tabs";
import { useTranslation } from "react-i18next";

export const AssignmentTypeSelector = ({ value, onChange }) => {
  const { t } = useTranslation();

  return (
    <Tabs
      active={value}
      onChange={onChange}
      tabs={[
        { value: "random", label: t("reservation:assignmentRandom") },
        { value: "specific", label: t("reservation:assignmentSpecific") }
      ]}
    />
  );
};
