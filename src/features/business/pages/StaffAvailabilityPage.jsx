import { useState } from "react";
import { Card } from "../../../components/ui/Card";
import { Button } from "../../../components/ui/Button";

export default function StaffAvailabilityPage() {
  const [enabled, setEnabled] = useState(true);

  return (
    <Card>
      <h2 className="text-xl font-bold">Availability management</h2>
      <p className="mt-2 text-sm text-slate-500">Toggle your weekly availability schedule.</p>
      <Button className="mt-4" onClick={() => setEnabled((v) => !v)}>
        {enabled ? "Disable slots" : "Enable slots"}
      </Button>
    </Card>
  );
}
