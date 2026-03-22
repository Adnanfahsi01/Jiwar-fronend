import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { signupSchema } from "../schemas/signupSchema";
import { useSignup } from "../hooks/useSignup";
import { Input } from "../../../components/ui/Input";
import { Button } from "../../../components/ui/Button";

export default function SignupPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const mutation = useSignup();
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({ resolver: zodResolver(signupSchema) });

  const onSubmit = async (values) => {
    await mutation.mutateAsync(values);
    navigate("/login");
  };

  return (
    <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
      <h1 className="text-2xl font-bold">{t("auth:signupTitle")}</h1>
      <Input placeholder={t("auth:fullName")} {...register("fullName")} />
      {errors.fullName ? <p className="text-sm text-red-600">{errors.fullName.message}</p> : null}
      <Input placeholder={t("auth:email")} {...register("email")} />
      {errors.email ? <p className="text-sm text-red-600">{errors.email.message}</p> : null}
      <Input type="password" placeholder={t("auth:password")} {...register("password")} />
      {errors.password ? <p className="text-sm text-red-600">{errors.password.message}</p> : null}
      <Input type="password" placeholder={t("auth:confirmPassword")} {...register("confirmPassword")} />
      {errors.confirmPassword ? <p className="text-sm text-red-600">{errors.confirmPassword.message}</p> : null}
      {mutation.error ? <p className="text-sm text-red-600">{mutation.error.userMessage || mutation.error.response?.data?.error?.message || t("auth:signupFailed")}</p> : null}
      <Button className="w-full" type="submit" disabled={mutation.isPending}>{t("auth:signUp")}</Button>
      <p className="text-sm">{t("auth:alreadyMember")} <Link to="/login" className="text-brand-primary">{t("auth:signIn")}</Link></p>
    </form>
  );
}
