import { Input } from "../ui/Input";
import { Button } from "../ui/Button";

export const InviteMemberForm = () => (
  <form className="flex gap-2">
    <Input placeholder="Email" />
    <Button type="button">Invite</Button>
  </form>
);
