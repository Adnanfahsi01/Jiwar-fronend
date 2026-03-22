import { Card } from "../ui/Card";

export const ShopDetailsCard = ({ shop }) => (
  <Card>
    <h3 className="text-lg font-semibold">{shop?.name}</h3>
    <p className="mt-1 text-sm text-slate-600">{shop?.description}</p>
  </Card>
);
