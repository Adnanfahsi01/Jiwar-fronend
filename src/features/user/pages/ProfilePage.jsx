import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { useProfile } from "../hooks/useProfile";
import { useUpdateProfile } from "../hooks/useUpdateProfile";
import { PageHeader } from "../../../components/common/PageHeader";
import { Input } from "../../../components/ui/Input";
import { Button } from "../../../components/ui/Button";

export default function ProfilePage() {
  const { t } = useTranslation();
  const { data } = useProfile();
  const update = useUpdateProfile();
  const { register, handleSubmit } = useForm({
    values: {
      fullName: data?.fullName || "",
      phone: data?.phone || ""
    }
  });

  return (
    <div>
      <PageHeader title={t("user:profile")} subtitle={t("user:profileSubtitle")} />
      <form className="surface-card space-y-4 p-5" onSubmit={handleSubmit((v) => update.mutate(v))}>
        <Input placeholder={t("auth:fullName")} {...register("fullName")} />
        <Input placeholder={t("user:phone")} {...register("phone")} />
        <Button type="submit">{t("user:saveProfile")}</Button>
      </form>
    </div>
  );
}
