import Link from "next/link";

import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { can } from "@/config/rbac";
import { requirePermission } from "@/lib/actor";
import { format, addDays, startOfWeek } from "date-fns";
import {
  AppointmentForm,
  AvailabilityEditor,
  StatusSelect,
} from "@/modules/appointments/components/appointment-forms";
import { listAppointments, listAvailability } from "@/modules/appointments/services/appointment.service";
import { listDoctors } from "@/modules/organizations/services/organization.service";
import { listPatientOptions } from "@/modules/patients/services/patient.service";

export async function AppointmentsScreen({
  searchParams,
}: {
  searchParams: Promise<{ week?: string }>;
}) {
  const actor = await requirePermission("appointments:read");
  const { week } = await searchParams;
  const [schedule, doctors, patients, availability] = await Promise.all([
    listAppointments(actor, { week }),
    listDoctors(actor),
    listPatientOptions(actor),
    listAvailability(actor),
  ]);
  const current = week && /^\d{4}-\d{2}-\d{2}$/.test(week) ? week : format(startOfWeek(new Date(), { weekStartsOn: 1 }), "yyyy-MM-dd");
  const previous = format(addDays(new Date(current), -7), "yyyy-MM-dd");
  const next = format(addDays(new Date(current), 7), "yyyy-MM-dd");
  const canWrite = can(actor.role, "appointments:write");
  const canStatus = can(actor.role, "appointments:status");
  const canEditHours =
    actor.role === "SUPER_ADMIN" || actor.role === "ORG_ADMIN" || actor.role === "DOCTOR";

  return (
    <div>
      <PageHeader
        eyebrow="Clinical"
        title="Appointments"
        description="Week view, statuses, and the hours each doctor is actually available."
        actions={
          <div className="flex gap-2">
            <Link className="text-sm underline-offset-4 hover:underline" href={`/appointments?week=${previous}`}>Previous</Link>
            <Link className="text-sm underline-offset-4 hover:underline" href={`/appointments?week=${next}`}>Next</Link>
          </div>
        }
      />
      <Tabs defaultValue="calendar">
        <TabsList>
          <TabsTrigger value="calendar">Calendar</TabsTrigger>
          <TabsTrigger value="list">List</TabsTrigger>
          {canWrite ? <TabsTrigger value="book">Book</TabsTrigger> : null}
          {canEditHours ? <TabsTrigger value="hours">Availability</TabsTrigger> : null}
        </TabsList>
        <TabsContent value="calendar">
          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4 2xl:grid-cols-7">
            {schedule.days.map((day) => (
              <Card key={day.key} size="sm">
                <CardHeader>
                  <CardTitle>{day.label}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {schedule.rows.filter((row) => row.day === day.key).map((row) => (
                    <div key={row.id} className="rounded-lg bg-muted/70 p-2 text-xs">
                      <p className="font-medium">{row.time}</p>
                      <p>{row.patient}</p>
                      <p className="text-muted-foreground">{row.doctor}</p>
                      <p className="capitalize">{row.status.replaceAll("_", " ")}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
        <TabsContent value="list" className="space-y-2">
          {schedule.rows.map((row) => (
            <div key={row.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-card px-4 py-3 ring-1 ring-foreground/10">
              <div>
                <p className="text-sm font-medium">{row.patient} · {row.time}</p>
                <p className="text-xs text-muted-foreground">{row.doctor} · {row.reason}</p>
              </div>
              {canStatus ? <StatusSelect id={row.id} status={row.status} /> : <span className="text-xs capitalize">{row.status}</span>}
            </div>
          ))}
        </TabsContent>
        {canWrite ? (
          <TabsContent value="book">
            <Card>
              <CardContent className="pt-4">
                <AppointmentForm patients={patients} doctors={doctors} />
              </CardContent>
            </Card>
          </TabsContent>
        ) : null}
        {canEditHours ? (
          <TabsContent value="hours" className="grid gap-4 lg:grid-cols-2">
            <Card>
              <CardHeader><CardTitle>Set weekly hours</CardTitle></CardHeader>
              <CardContent>
                <AvailabilityEditor
                  doctors={actor.role === "DOCTOR" ? doctors.filter((doctor) => doctor.id === actor.userId) : doctors}
                  defaultDoctorId={actor.role === "DOCTOR" ? actor.userId : doctors[0]?.id ?? ""}
                />
              </CardContent>
            </Card>
            <Card>
              <CardHeader><CardTitle>Current hours</CardTitle></CardHeader>
              <CardContent className="space-y-2 text-sm">
                {availability.map((slot) => (
                  <p key={slot.id}>{slot.doctor} · {slot.day} {slot.startTime}–{slot.endTime}</p>
                ))}
              </CardContent>
            </Card>
          </TabsContent>
        ) : null}
      </Tabs>
    </div>
  );
}
