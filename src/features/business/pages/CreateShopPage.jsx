import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { useCreateShop } from "../hooks/useCreateShop";
import { Input } from "../../../components/ui/Input";
import { Button } from "../../../components/ui/Button";

export default function CreateShopPage() {
  const { t } = useTranslation();
  const { register, handleSubmit } = useForm();
  const mutation = useCreateShop();

  return (
    <form className="surface-card mx-auto max-w-xl space-y-4 p-5" onSubmit={handleSubmit((v) => mutation.mutate(v))}>
      <h2 className="text-xl font-bold">{t("business:createShop")}</h2>
      <Input placeholder={t("business:shopName")} {...register("name")} />
      <Input placeholder={t("business:category")} {...register("category")} />
      <Input placeholder={t("business:description")} {...register("description")} />
      <Button type="submit" disabled={mutation.isPending}>{t("business:createShopAction")}</Button>
    </form>
  );
}
