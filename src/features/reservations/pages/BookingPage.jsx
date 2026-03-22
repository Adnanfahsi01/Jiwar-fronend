import { useMemo } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { BookingForm } from "../../../components/booking/BookingForm";
import { useShopMembers } from "../../business/hooks/useShopMembers";
import { useCreateReservation } from "../hooks/useCreateReservation";

export default function BookingPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { shopId } = useParams();
  const { data: staffData } = useShopMembers(shopId);
  const mutation = useCreateReservation();

  const staffList = useMemo(() => staffData?.staff || staffData || [], [staffData]);

  return (
    <div className="mx-auto max-w-xl">
      <div className="mb-4">
        <h1 className="text-2xl font-bold">{t("reservation:bookAppointment")}</h1>
        <p className="text-sm text-slate-500">{t("reservation:bookingSubtitle")}</p>
      </div>
      <div className="surface-card p-5">
        <BookingForm
          shopId={shopId}
          staffList={staffList}
          pending={mutation.isPending}
          errorMessage={mutation.error?.userMessage}
          onSubmitBooking={async (payload) => {
            await mutation.mutateAsync(payload);
            navigate("/app/reservations");
          }}
        />
      </div>
    </div>
  );
}
