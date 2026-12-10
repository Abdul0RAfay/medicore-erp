import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { requirePermission } from "@/lib/actor";
import { AuditTable } from "@/modules/audit/components/audit-table";
import { listAuditLogs } from "@/modules/audit/services/audit.service";

export async function AuditScreen({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; entity?: string }>;
}) {
  const actor = await requirePermission("audit:read");
  const query = await searchParams;
  const logs = await listAuditLogs(actor, query);

  return (
    <div>
      <PageHeader eyebrow="Administration" title="Audit log" description="Clinical and financial actions recorded for this organization." />
      <form className="mb-4 flex max-w-xl gap-2" action="/audit">
        <Input name="q" defaultValue={query.q ?? ""} placeholder="Search summaries" className="h-9" />
        <Input name="entity" defaultValue={query.entity ?? ""} placeholder="Entity" className="h-9 max-w-40" />
        <Button type="submit" variant="outline">Filter</Button>
      </form>
      <AuditTable data={logs} />
    </div>
  );
}
