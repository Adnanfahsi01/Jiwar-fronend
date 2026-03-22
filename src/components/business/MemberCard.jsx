import { Card } from "../ui/Card";

export const MemberCard = ({ member }) => (
  <Card>
    <p className="font-medium">{member.fullName || member.name}</p>
    <p className="text-xs text-slate-500">{member.role}</p>
  </Card>
);
