import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { can } from "@/config/rbac";
import { requirePermission } from "@/lib/actor";
import { DepartmentForm, ShiftForm, StaffTable } from "@/modules/staff/components/staff-board";
import { listRoster, listStaff } from "@/modules/staff/services/staff.service";

export async function StaffScreen({ searchParams }: { searchParams: Promise<{ week?: string }> }) {
  const actor = await requirePermission("staff:read");
  const { week } = await searchParams;
  const [directory, roster] = await Promise.all([listStaff(actor), listRoster(actor, week)]);
  const canWrite = can(actor.role, "staff:write");

  return (
    <div>
      <PageHeader eyebrow="People" title="Staff and roster" description="Directory, departments, and who is on the floor this week." />
      <Tabs defaultValue="directory">
        <TabsList>
          <TabsTrigger value="directory">Directory</TabsTrigger>
          <TabsTrigger value="roster">Roster</TabsTrigger>
          {canWrite ? <TabsTrigger value="manage">Manage</TabsTrigger> : null}
        </TabsList>
        <TabsContent value="directory">
          <StaffTable data={directory.staff} />
        </TabsContent>
        <TabsContent value="roster">
          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4 2xl:grid-cols-7">
            {roster.days.map((day) => (
              <Card key={day.key} size="sm">
                <CardHeader><CardTitle>{day.label}</CardTitle></CardHeader>
                <CardContent className="space-y-2 text-xs">
                  {roster.shifts.filter((shift) => shift.date === day.key).map((shift) => (
                    <div key={shift.id} className="rounded-lg bg-muted p-2">
                      <p className="font-medium">{shift.staff}</p>
                      <p>{shift.window} · {shift.shiftType}</p>
                      <p className="text-muted-foreground">{shift.department}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
        {canWrite ? (
          <TabsContent value="manage" className="grid gap-4 lg:grid-cols-2">
            <Card>
              <CardHeader><CardTitle>Department</CardTitle></CardHeader>
              <CardContent>
                <div className="mb-4 space-y-1 text-sm">
                  {directory.departments.map((item) => (
                    <p key={item.id}>{item.code} · {item.name} · {item.headcount} people</p>
                  ))}
                </div>
                <DepartmentForm />
              </CardContent>
            </Card>
            <Card>
              <CardHeader><CardTitle>Shift</CardTitle></CardHeader>
              <CardContent>
                <ShiftForm
                  staff={directory.staff.map((person) => ({ id: person.id, name: person.name }))}
                  departments={directory.departments}
                />
              </CardContent>
            </Card>
          </TabsContent>
        ) : null}
      </Tabs>
    </div>
  );
}
