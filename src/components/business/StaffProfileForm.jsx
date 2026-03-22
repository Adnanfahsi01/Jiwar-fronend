import { Input } from "../ui/Input";

export const StaffProfileForm = ({ register }) => (
  <div className="space-y-3">
    <Input placeholder="Display name" {...register("displayName")} />
    <Input placeholder="Skills" {...register("skills")} />
  </div>
);
