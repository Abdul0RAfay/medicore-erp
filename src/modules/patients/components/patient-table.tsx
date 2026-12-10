"use client";

import Link from "next/link";
import { createColumnHelper } from "@tanstack/react-table";

import { DataTable, dataTableFeatures } from "@/components/shared/data-table";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";

export type PatientRow = {
  id: string;
  mrn: string;
  fullName: string;
  dateOfBirth: string;
  age: number | null;
  gender: string;
  phone: string;
  status: string;
};

const helper = createColumnHelper<typeof dataTableFeatures, PatientRow>();

const columns = helper.columns([
  helper.accessor("mrn", { header: "MRN" }),
  helper.accessor("fullName", {
    header: "Patient",
    cell: (info) => (
      <Link href={`/patients/${info.row.original.id}`} className="font-medium text-primary">
        {info.getValue()}
      </Link>
    ),
  }),
  helper.accessor("age", {
    header: "Age",
    cell: (info) => info.getValue() ?? "—",
  }),
  helper.accessor("gender", { header: "Gender", cell: (info) => <span className="capitalize">{info.getValue()}</span> }),
  helper.accessor("phone", { header: "Phone", cell: (info) => info.getValue() || "—" }),
  helper.accessor("status", { header: "Status", cell: (info) => <StatusBadge status={info.getValue()} /> }),
  helper.display({
    id: "open",
    header: "",
    cell: (info) => (
      <Button asChild variant="outline" size="sm">
        <Link href={`/patients/${info.row.original.id}`}>Chart</Link>
      </Button>
    ),
  }),
]);

export function PatientTable({ data }: { data: PatientRow[] }) {
  return <DataTable columns={columns} data={data} empty="No patients match this search." />;
}
