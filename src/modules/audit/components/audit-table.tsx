"use client";

import { createColumnHelper } from "@tanstack/react-table";

import { DataTable, dataTableFeatures } from "@/components/shared/data-table";

export type AuditRow = {
  id: string;
  when: string;
  actor: string;
  action: string;
  entity: string;
  summary: string;
};

const helper = createColumnHelper<typeof dataTableFeatures, AuditRow>();
const columns = helper.columns([
  helper.accessor("when", { header: "When" }),
  helper.accessor("actor", { header: "Who" }),
  helper.accessor("action", { header: "Action" }),
  helper.accessor("entity", { header: "Record" }),
  helper.accessor("summary", { header: "Summary" }),
]);

export function AuditTable({ data }: { data: AuditRow[] }) {
  return <DataTable columns={columns} data={data} empty="No audit events yet." />;
}
