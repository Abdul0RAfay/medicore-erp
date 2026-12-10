"use client";

import Link from "next/link";
import { createColumnHelper } from "@tanstack/react-table";

import { DataTable, dataTableFeatures } from "@/components/shared/data-table";
import { StatusBadge } from "@/components/shared/status-badge";

export type InvoiceRow = {
  id: string;
  number: string;
  patient: string;
  total: string;
  balance: string;
  status: string;
  due: string;
};

const helper = createColumnHelper<typeof dataTableFeatures, InvoiceRow>();
const columns = helper.columns([
  helper.accessor("number", {
    header: "Invoice",
    cell: (info) => (
      <Link className="font-medium text-primary" href={`/billing/${info.row.original.id}`}>
        {info.getValue()}
      </Link>
    ),
  }),
  helper.accessor("patient", { header: "Patient" }),
  helper.accessor("total", { header: "Total" }),
  helper.accessor("balance", { header: "Balance" }),
  helper.accessor("status", { header: "Status", cell: (info) => <StatusBadge status={info.getValue()} /> }),
  helper.accessor("due", { header: "Due" }),
]);

export function BillingTable({ data }: { data: InvoiceRow[] }) {
  return <DataTable columns={columns} data={data} empty="No invoices yet." />;
}
