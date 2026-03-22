import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { authApi } from "../api/authApi";
import { Input } from "../../../components/ui/Input";
import { Button } from "../../../components/ui/Button";

export default function ForgotPasswordPage() {
  const { t } = useTranslation();
  const { register, handleSubmit } = useForm();
  const onSubmit = async (values) => authApi.forgotPassword(values);

  return (
    <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
      <h1 className="text-2xl font-bold">{t("auth:resetPassword")}</h1>
      <Input placeholder={t("auth:email")} {...register("email")} />
      <Button className="w-full" type="submit">{t("auth:sendResetLink")}</Button>
    </form>
  );
}
