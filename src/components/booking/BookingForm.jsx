import { useForm } from "react-hook-form";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { AssignmentTypeSelector } from "./AssignmentTypeSelector";
import { StaffPicker } from "./StaffPicker";
import { TimeSlotPicker } from "./TimeSlotPicker";
import { Input } from "../ui/Input";
import { Button } from "../ui/Button";

export const BookingForm = ({ shopId, staffList = [], onSubmitBooking, pending, errorMessage }) => {
  const { t } = useTranslation();
  const [assignmentType, setAssignmentType] = useState("random");
  const { register, handleSubmit, setValue, watch } = useForm({
    defaultValues: {
      shopId,
      assignmentType: "random",
      staffId: "",
      date: "",
      time: "",
      notes: ""
    }
  });

  const selectedStaff = watch("staffId");
  const selectedTime = watch("time");

  const submit = (values) => {
    const payload = {
      ...values,
      assignmentType,
      staffId: assignmentType === "specific" ? values.staffId : undefined
    };
    onSubmitBooking(payload);
  };

  return (
    <form className="space-y-4" onSubmit={handleSubmit(submit)}>
      <AssignmentTypeSelector
        value={assignmentType}
        onChange={(value) => {
          setAssignmentType(value);
          setValue("assignmentType", value);
        }}
      />

      {assignmentType === "specific" ? (
        <StaffPicker
          staff={staffList}
          value={selectedStaff}
          onChange={(value) => setValue("staffId", value)}
        />
      ) : null}

      <Input type="date" {...register("date", { required: true })} />
      <TimeSlotPicker value={selectedTime} onChange={(value) => setValue("time", value)} />
      <Input placeholder={t("reservation:optionalNotes")} {...register("notes")} />

      {errorMessage ? <p className="text-sm text-red-600">{errorMessage}</p> : null}

      <Button className="w-full" type="submit" disabled={pending}>
        {t("reservation:confirmReservation")}
      </Button>
    </form>
  );
};
