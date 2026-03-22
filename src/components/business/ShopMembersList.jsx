import { MemberCard } from "./MemberCard";

export const ShopMembersList = ({ members = [] }) => (
  <div className="space-y-2">
    {members.map((member) => (
      <MemberCard key={member.id} member={member} />
    ))}
  </div>
);
