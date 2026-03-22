import { useParams } from "react-router-dom";
import { useShopMembers } from "../hooks/useShopMembers";
import { Card } from "../../../components/ui/Card";

export default function ManageMembersPage() {
  const { shopId } = useParams();
  const { data } = useShopMembers(shopId);
  const members = data?.staff || data || [];

  return (
    <div className="space-y-3">
      <h2 className="text-xl font-bold">Manage members</h2>
      {members.map((member) => (
        <Card key={member.id}>
          <p className="font-semibold">{member.fullName || member.name}</p>
          <p className="text-sm text-slate-500">{member.role || "staff"}</p>
        </Card>
      ))}
    </div>
  );
}
