import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { loginSchema } from "../schemas/loginSchema";
import { useLogin } from "../hooks/useLogin";
import { Input } from "../../../components/ui/Input";
import { Button } from "../../../components/ui/Button";

export default function LoginPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const mutation = useLogin();
  const { register, handleSubmit } = useForm({ resolver: zodResolver(loginSchema) });

  const onSubmit = async (values) => {
    await mutation.mutateAsync(values);
    navigate("/app/home");
  };

  return (
    <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
      <h1 className="text-2xl font-bold">{t("auth:loginTitle")}</h1>
      <Input placeholder={t("auth:email")} {...register("email")} />
      <Input type="password" placeholder={t("auth:password")} {...register("password")} />
      {mutation.error ? <p className="text-sm text-red-600">{mutation.error.userMessage || t("auth:loginFailed")}</p> : null}
      <Button className="w-full" type="submit" disabled={mutation.isPending}>
        {t("auth:signIn")}
      </Button>
      <div className="flex justify-between text-sm">
        <Link to="/forgot-password" className="text-brand-primary">{t("auth:forgotPassword")}</Link>
        <Link to="/signup" className="text-brand-primary">{t("auth:createAccount")}</Link>
      </div>
    </form>
  );
}
