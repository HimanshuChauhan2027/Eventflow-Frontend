'use client'

import { useState } from 'react'
import { PieChart, UserCheck, Users, CalendarDays, ShieldAlert, Check, X, Search, UserX } from 'lucide-react'
import { DashboardShell, type NavItem } from '@/components/dashboard/dashboard-shell'
import { StatGrid, Panel, DataTable } from '@/components/dashboard/widgets'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  adminStats,
  pendingOrganizers,
  managedUsers,
  type ManagedUser,
} from '@/lib/mock-data'

const nav: NavItem[] = [
  { key: 'overview', label: 'Overview', icon: PieChart },
  { key: 'approvals', label: 'Approvals', icon: UserCheck },
  { key: 'users', label: 'Users', icon: Users },
  { key: 'events', label: 'Events', icon: CalendarDays },
  { key: 'reports', label: 'Reports', icon: ShieldAlert },
]

const categoryActivity = [
  { label: 'Hackathons', pct: 34 },
  { label: 'Cultural', pct: 26 },
  { label: 'Workshops', pct: 22 },
  { label: 'Sports', pct: 18 },
]

function ApprovalsPanel({
  pending,
  onResolve,
}: {
  pending: typeof pendingOrganizers
  onResolve: (id: number) => void
}) {
  return (
    <Panel title="Pending organizer approvals" action={<Badge variant="accent">{pending.length} pending</Badge>}>
      {pending.length === 0 ? (
        <p className="py-8 text-center text-sm text-muted-foreground">All caught up. No pending requests.</p>
      ) : (
        <ul className="flex flex-col divide-y divide-border/60">
          {pending.map((o) => (
            <li key={o.id} className="flex items-center gap-3 py-4 first:pt-0 last:pb-0">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/15 text-sm font-semibold text-primary">
                {o.name.charAt(0)}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{o.name}</p>
                <p className="truncate text-xs text-muted-foreground">
                  {o.club} · {o.email}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Button size="sm" className="bg-gradient-brand text-primary-foreground" onClick={() => onResolve(o.id)}>
                  <Check className="size-4" /> Approve
                </Button>
                <Button size="sm" variant="outline" onClick={() => onResolve(o.id)}>
                  <X className="size-4" /> Reject
                </Button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </Panel>
  )
}

function UsersPanel({
  users,
  onToggle,
}: {
  users: ManagedUser[]
  onToggle: (id: number) => void
}) {
  const [query, setQuery] = useState('')
  const filtered = users.filter(
    (u) => u.name.toLowerCase().includes(query.toLowerCase()) || u.email.toLowerCase().includes(query.toLowerCase()),
  )
  return (
    <Panel
      title="User management"
      action={
        <div className="relative w-44 sm:w-64">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search users" className="pl-9" />
        </div>
      }
    >
      <DataTable headers={['User', 'Role', 'Status', '']}>
        {filtered.map((u) => (
          <tr key={u.id} className="border-b border-border/40 last:border-0">
            <td className="py-3 pr-4">
              <p className="font-medium">{u.name}</p>
              <p className="text-xs text-muted-foreground">{u.email}</p>
            </td>
            <td className="py-3 pr-4">
              <Badge variant="outline">{u.role}</Badge>
            </td>
            <td className="py-3 pr-4">
              <Badge variant={u.status === 'Active' ? 'success' : 'danger'}>{u.status}</Badge>
            </td>
            <td className="py-3 text-right">
              <Button size="sm" variant="outline" onClick={() => onToggle(u.id)}>
                {u.status === 'Active' ? (
                  <>
                    <UserX className="size-4" /> Suspend
                  </>
                ) : (
                  <>
                    <UserCheck className="size-4" /> Activate
                  </>
                )}
              </Button>
            </td>
          </tr>
        ))}
        {filtered.length === 0 && (
          <tr>
            <td colSpan={4} className="py-8 text-center text-muted-foreground">
              No users match your search.
            </td>
          </tr>
        )}
      </DataTable>
    </Panel>
  )
}

export default function AdminDashboard() {
  const [pending, setPending] = useState(pendingOrganizers)
  const [users, setUsers] = useState<ManagedUser[]>(managedUsers)

  const resolveOrganizer = (id: number) => setPending((p) => p.filter((x) => x.id !== id))
  const toggleUser = (id: number) =>
    setUsers((prev) =>
      prev.map((x) => (x.id === id ? { ...x, status: x.status === 'Active' ? 'Suspended' : 'Active' } : x)),
    )

  const activityPanel = (
    <Panel title="Activity by category">
      <div className="flex flex-col gap-3">
        {categoryActivity.map((c) => (
          <div key={c.label}>
            <div className="mb-1 flex items-center justify-between text-xs">
              <span className="font-medium">{c.label}</span>
              <span className="text-muted-foreground">{c.pct}%</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-secondary">
              <div className="h-full rounded-full bg-gradient-brand" style={{ width: `${c.pct}%` }} />
            </div>
          </div>
        ))}
      </div>
    </Panel>
  )

  const sections = {
    overview: (
      <div className="flex flex-col gap-6">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Platform overview</h2>
          <p className="mt-1 text-muted-foreground">Monitor activity, approve organizers, and keep the campus safe.</p>
        </div>
        <StatGrid stats={adminStats} />
        <div className="grid gap-6 xl:grid-cols-[1.6fr_1fr]">
          <ApprovalsPanel pending={pending} onResolve={resolveOrganizer} />
          {activityPanel}
        </div>
        <UsersPanel users={users} onToggle={toggleUser} />
      </div>
    ),
    approvals: <ApprovalsPanel pending={pending} onResolve={resolveOrganizer} />,
    users: <UsersPanel users={users} onToggle={toggleUser} />,
    events: activityPanel,
    reports: (
      <Panel title="Reports needing review">
        <ul className="flex flex-col divide-y divide-border/60">
          {[
            { title: 'Spam registrations flagged', event: 'HackNova 2026', sev: 'High' },
            { title: 'Duplicate organizer account', event: 'Music Society', sev: 'Medium' },
            { title: 'Inappropriate event description', event: 'Founders Summit', sev: 'Low' },
          ].map((r, i) => (
            <li key={i} className="flex items-center gap-3 py-4 first:pt-0 last:pb-0">
              <ShieldAlert className="size-5 shrink-0 text-primary" />
              <div className="flex-1">
                <p className="text-sm font-medium">{r.title}</p>
                <p className="text-xs text-muted-foreground">{r.event}</p>
              </div>
              <Badge variant={r.sev === 'High' ? 'danger' : r.sev === 'Medium' ? 'accent' : 'outline'}>{r.sev}</Badge>
            </li>
          ))}
        </ul>
      </Panel>
    ),
  }

  return (
    <DashboardShell
      roleLabel="Admin"
      nav={nav}
      sections={sections}
      user={{ name: 'Admin Office', email: 'admin@college.edu', initials: 'AO' }}
    />
  )
}
