'use client'
import {
  LayoutDashboard,
  Plus,
  CalendarDays,
  Users,
  BarChart3,
  ScanLine,
  MapPin,
  Clock,
} from 'lucide-react'
import { DashboardShell, type NavItem } from '@/components/dashboard/dashboard-shell'
import { StatGrid, Panel, DataTable } from '@/components/dashboard/widgets'
import { CreateEventForm } from '@/components/create-event-form'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { events, organizerStats, participants } from '@/lib/mock-data'

const nav: NavItem[] = [
  { key: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { key: 'create', label: 'Create Event', icon: Plus },
  { key: 'events', label: 'My Events', icon: CalendarDays },
  { key: 'participants', label: 'Participants', icon: Users },
  { key: 'analytics', label: 'Analytics', icon: BarChart3 },
  { key: 'qr', label: 'QR Attendance', icon: ScanLine },
]

const registrationsByMonth = [
  { label: 'Mar', value: 42 },
  { label: 'Apr', value: 68 },
  { label: 'May', value: 55 },
  { label: 'Jun', value: 90 },
  { label: 'Jul', value: 76 },
  { label: 'Aug', value: 100 },
]

const categoryBreakdown = [
  { label: 'Hackathon', value: 38 },
  { label: 'Cultural', value: 27 },
  { label: 'Workshop', value: 20 },
  { label: 'Summit', value: 15 },
]

const myEvents = events.slice(0, 4)

function BarChart({ data }: { data: { label: string; value: number }[] }) {
  const max = Math.max(...data.map((d) => d.value))
  return (
    <div className="flex h-48 items-end justify-between gap-3">
      {data.map((d) => (
        <div key={d.label} className="flex flex-1 flex-col items-center gap-2">
          <div className="flex w-full flex-1 items-end">
            <div
              className="w-full rounded-t-lg bg-gradient-brand transition-all"
              style={{ height: `${(d.value / max) * 100}%` }}
            />
          </div>
          <span className="text-xs text-muted-foreground">{d.label}</span>
        </div>
      ))}
    </div>
  )
}

const checkIns = participants.filter((p) => p.status === 'Checked-in')

export default function OrganizerDashboard() {
  const sections = {
    dashboard: (
      <div className="flex flex-col gap-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">Organizer overview</h2>
            <p className="mt-1 text-muted-foreground">Coding Club · manage your campus events.</p>
          </div>
          <Button className="gap-2 bg-gradient-brand text-primary-foreground glow-primary">
            <Plus className="size-4" /> New event
          </Button>
        </div>
        <StatGrid stats={organizerStats} />
        <div className="grid gap-6 xl:grid-cols-[1.6fr_1fr]">
          <Panel title="Registrations trend">
            <BarChart data={registrationsByMonth} />
          </Panel>
          <Panel title="Upcoming deadlines">
            <ul className="flex flex-col gap-4">
              {myEvents.slice(0, 3).map((e) => (
                <li key={e.id} className="flex items-center gap-3">
                  <span className="flex size-10 items-center justify-center rounded-xl bg-primary/12 text-primary">
                    <CalendarDays className="size-5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{e.title}</p>
                    <p className="text-xs text-muted-foreground">{e.date}</p>
                  </div>
                  <Badge variant="outline">{e.seatsRemaining} left</Badge>
                </li>
              ))}
            </ul>
          </Panel>
        </div>
      </div>
    ),
    create: (
      <div className="mx-auto max-w-3xl">
        <CreateEventForm />
      </div>
    ),
    events: (
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {myEvents.map((e) => (
          <div key={e.id} className="flex flex-col gap-3 rounded-2xl border border-border glass p-5">
            <div className="flex items-center justify-between">
              <Badge variant="accent">{e.category}</Badge>
              {e.status === 'past' ? <Badge variant="outline">Ended</Badge> : <Badge variant="success">Live</Badge>}
            </div>
            <h3 className="text-base font-semibold">{e.title}</h3>
            <div className="flex flex-col gap-1.5 text-sm text-muted-foreground">
              <span className="flex items-center gap-2"><Clock className="size-4 text-primary" />{e.date} · {e.time}</span>
              <span className="flex items-center gap-2"><MapPin className="size-4 text-accent" />{e.venue}</span>
              <span className="flex items-center gap-2"><Users className="size-4" />{e.seatsTotal - e.seatsRemaining} registered</span>
            </div>
            <div className="mt-1 flex gap-2">
              <Button variant="outline" size="sm" className="flex-1">Edit</Button>
              <Button variant="outline" size="sm" className="flex-1">View</Button>
            </div>
          </div>
        ))}
      </div>
    ),
    participants: (
      <Panel title="Participants" action={<Badge variant="outline">{participants.length} total</Badge>}>
        <DataTable headers={['Name', 'Email', 'Event', 'Registered', 'Status']}>
          {participants.map((p) => (
            <tr key={p.id} className="border-b border-border/40 last:border-0">
              <td className="py-3 pr-4 font-medium">{p.name}</td>
              <td className="py-3 pr-4 text-muted-foreground">{p.email}</td>
              <td className="py-3 pr-4 text-muted-foreground">{p.event}</td>
              <td className="py-3 pr-4 text-muted-foreground">{p.registeredOn}</td>
              <td className="py-3 pr-4">
                <Badge
                  variant={p.status === 'Checked-in' ? 'success' : p.status === 'Waitlist' ? 'warning' : 'default'}
                >
                  {p.status}
                </Badge>
              </td>
            </tr>
          ))}
        </DataTable>
      </Panel>
    ),
    analytics: (
      <div className="grid gap-6 xl:grid-cols-2">
        <Panel title="Registrations over time">
          <BarChart data={registrationsByMonth} />
        </Panel>
        <Panel title="Events by category">
          <div className="flex flex-col gap-4">
            {categoryBreakdown.map((c) => (
              <div key={c.label}>
                <div className="mb-1.5 flex justify-between text-sm">
                  <span>{c.label}</span>
                  <span className="text-muted-foreground">{c.value}%</span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-secondary">
                  <div className="h-full rounded-full bg-gradient-brand" style={{ width: `${c.value}%` }} />
                </div>
              </div>
            ))}
          </div>
        </Panel>
      </div>
    ),
    qr: (
      <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
        <Panel title="Scan attendance">
          <div className="flex flex-col items-center gap-4 py-6 text-center">
            <div className="relative flex size-52 items-center justify-center rounded-3xl border border-border bg-background/40">
              <div className="absolute inset-6 rounded-2xl border-2 border-dashed border-primary/40" />
              <ScanLine className="size-16 text-primary" />
            </div>
            <p className="text-sm text-muted-foreground">Point the camera at an attendee&apos;s digital pass to check them in.</p>
            <Button className="gap-2 bg-gradient-brand text-primary-foreground glow-primary">
              <ScanLine className="size-4" /> Start scanning
            </Button>
          </div>
        </Panel>
        <Panel title="Recent check-ins" action={<Badge variant="success">{checkIns.length} checked in</Badge>}>
          <ul className="flex flex-col divide-y divide-border/60">
            {participants.map((p) => (
              <li key={p.id} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
                <span className="flex size-9 items-center justify-center rounded-full bg-secondary text-xs font-semibold">
                  {p.name.split(' ').map((n) => n[0]).join('')}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{p.name}</p>
                  <p className="truncate text-xs text-muted-foreground">{p.event}</p>
                </div>
                <Badge variant={p.status === 'Checked-in' ? 'success' : 'outline'}>
                  {p.status === 'Checked-in' ? 'Present' : 'Pending'}
                </Badge>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    ),
  }

  return (
    <DashboardShell
      roleLabel="Organizer"
      nav={nav}
      sections={sections}
      user={{ name: 'Coding Club', email: 'coding@college.edu', initials: 'CC' }}
    />
  )
}
