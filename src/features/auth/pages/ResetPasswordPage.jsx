import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { authApi } from "../api/authApi";
import { Input } from "../../../components/ui/Input";
import { Button } from "../../../components/ui/Button";

export default function ResetPasswordPage() {
  const { t } = useTranslation();
  const { register, handleSubmit } = useForm();

  const onSubmit = async (values) => {
    await authApi.resetPassword(values);
  };

  return (
    <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
      <h1 className="text-2xl font-bold">{t("auth:setNewPassword")}</h1>
      <Input placeholder={t("auth:token")} {...register("token")} />
      <Input type="password" placeholder={t("auth:newPassword")} {...register("password")} />
      <Button className="w-full" type="submit">{t("auth:updatePassword")}</Button>
    </form>
  );
}
