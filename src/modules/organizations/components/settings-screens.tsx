import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { assignableRoles } from "@/config/rbac";
import { requirePermission } from "@/lib/actor";
import { OrganizationForm, UserForm, UserStatusButton } from "@/modules/organizations/components/settings-forms";
import { getOrganization, listOrganizations, listUsers } from "@/modules/organizations/services/organization.service";
import { listStaff } from "@/modules/staff/services/staff.service";

export async function OrganizationSettingsScreen() {
  const actor = await requirePermission("org:manage");
  const organization = await getOrganization(actor);
  return (
    <div>
      <PageHeader eyebrow="Administration" title="Organization" description={`${organization.slug} · ${organization.plan} plan`} />
      <Card>
        <CardContent className="pt-4">
          <OrganizationForm defaults={organization} />
        </CardContent>
      </Card>
    </div>
  );
}

export async function UsersScreen() {
  const actor = await requirePermission("users:manage");
  const [users, directory] = await Promise.all([listUsers(actor), listStaff(actor)]);
  return (
    <div>
      <PageHeader eyebrow="Administration" title="Users and roles" description="Access changes apply on the next request. Sessions are re-read from the database." />
      <div className="grid gap-4 lg:grid-cols-[1fr_320px]">
        <Card>
          <CardContent className="space-y-3 pt-4">
            {users.map((user) => (
              <div key={user.id} className="flex flex-wrap items-center justify-between gap-3 border-b pb-3 last:border-0">
                <div>
                  <p className="text-sm font-medium">{user.name}</p>
                  <p className="text-xs text-muted-foreground">{user.email} · {user.role} · {user.department}</p>
                </div>
                <div className="flex items-center gap-2">
                  <StatusBadge status={user.status} />
                  {user.id === actor.userId ? null : <UserStatusButton userId={user.id} status={user.status} />}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Invite a user</CardTitle></CardHeader>
          <CardContent>
            <UserForm roles={assignableRoles(actor.role)} departments={directory.departments} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export async function TenantsScreen() {
  const actor = await requirePermission("platform:orgs");
  const organizations = await listOrganizations(actor);
  return (
    <div>
      <PageHeader eyebrow="Platform" title="All tenants" description="Super admins can see every organization. Day-to-day records stay inside the signed-in tenant." />
      <Card>
        <CardContent className="space-y-3 pt-4 text-sm">
          {organizations.map((organization) => (
            <div key={organization.id} className="flex items-center justify-between gap-3 border-b pb-3 last:border-0">
              <div>
                <p className="font-medium">{organization.name}</p>
                <p className="text-xs text-muted-foreground">{organization.slug} · {organization.type} · {organization.plan}</p>
              </div>
              <p>{organization.users} users</p>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
