'use client'

import { LayoutDashboard, CalendarDays, TicketCheck, History, Bell, User } from 'lucide-react'
import { DashboardShell, type NavItem } from '@/components/dashboard/dashboard-shell'
import { StatGrid, Panel } from '@/components/dashboard/widgets'
import { EventCard } from '@/components/event-card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import {
  events,
  registeredEvents,
  pastEvents,
  notifications,
  studentStats,
} from '@/lib/mock-data'

const nav: NavItem[] = [
  { key: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { key: 'upcoming', label: 'Upcoming Events', icon: CalendarDays },
  { key: 'registered', label: 'Registered Events', icon: TicketCheck },
  { key: 'past', label: 'Past Events', icon: History },
  { key: 'notifications', label: 'Notifications', icon: Bell },
  { key: 'profile', label: 'Profile', icon: User },
]

const upcoming = events.filter((e) => e.status === 'upcoming')

function EmptyState({ text }: { text: string }) {
  return (
    <div className="rounded-2xl border border-dashed border-border p-10 text-center text-sm text-muted-foreground">
      {text}
    </div>
  )
}

function EventGrid({ list }: { list: typeof events }) {
  if (list.length === 0) return <EmptyState text="Nothing here yet." />
  return (
    <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {list.map((e) => (
        <EventCard key={e.id} event={e} />
      ))}
    </div>
  )
}

export default function StudentDashboard() {
  const sections = {
    dashboard: (
      <div className="flex flex-col gap-6">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Welcome back, Alex</h2>
          <p className="mt-1 text-muted-foreground">Here&apos;s what&apos;s happening on campus.</p>
        </div>
        <StatGrid stats={studentStats} />
        <div className="grid gap-6 xl:grid-cols-[1.6fr_1fr]">
          <Panel title="Recommended for you">
            <div className="grid gap-5 sm:grid-cols-2">
              {upcoming.slice(0, 2).map((e) => (
                <EventCard key={e.id} event={e} />
              ))}
            </div>
          </Panel>
          <Panel title="Recent notifications">
            <ul className="flex flex-col gap-3">
              {notifications.slice(0, 4).map((n) => (
                <li key={n.id} className="flex gap-3">
                  <span className={`mt-1.5 size-2 shrink-0 rounded-full ${n.unread ? 'bg-primary' : 'bg-muted-foreground/40'}`} />
                  <div>
                    <p className="text-sm font-medium">{n.title}</p>
                    <p className="text-xs text-muted-foreground">{n.body}</p>
                    <p className="mt-0.5 text-xs text-muted-foreground/70">{n.time}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Panel>
        </div>
      </div>
    ),
    upcoming: <EventGrid list={upcoming} />,
    registered: <EventGrid list={registeredEvents} />,
    past: <EventGrid list={pastEvents} />,
    notifications: (
      <Panel title="All notifications">
        <ul className="flex flex-col divide-y divide-border/60">
          {notifications.map((n) => (
            <li key={n.id} className="flex items-start gap-3 py-4 first:pt-0 last:pb-0">
              <span className={`mt-1.5 size-2 shrink-0 rounded-full ${n.unread ? 'bg-primary' : 'bg-muted-foreground/40'}`} />
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <p className="text-sm font-medium">{n.title}</p>
                  {n.unread && <Badge>New</Badge>}
                </div>
                <p className="text-sm text-muted-foreground">{n.body}</p>
              </div>
              <span className="text-xs text-muted-foreground/70">{n.time}</span>
            </li>
          ))}
        </ul>
      </Panel>
    ),
    profile: (
      <div className="grid gap-6 lg:grid-cols-[1fr_1.4fr]">
        <Panel title="Your profile">
          <div className="flex flex-col items-center gap-3 text-center">
            <span className="flex size-20 items-center justify-center rounded-full bg-gradient-brand text-2xl font-bold text-primary-foreground glow-primary">
              AJ
            </span>
            <div>
              <p className="text-lg font-semibold">Alex Johnson</p>
              <p className="text-sm text-muted-foreground">alex.johnson@college.edu</p>
            </div>
            <Badge variant="accent">Student · Rank #14</Badge>
          </div>
        </Panel>
        <Panel title="Account details">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-2">
              <Label htmlFor="p-name">Full name</Label>
              <Input id="p-name" defaultValue="Alex Johnson" />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="p-email">College email</Label>
              <Input id="p-email" defaultValue="alex.johnson@college.edu" />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="p-dept">Department</Label>
              <Input id="p-dept" defaultValue="Computer Science" />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="p-year">Year</Label>
              <Input id="p-year" defaultValue="Third Year" />
            </div>
          </div>
          <div className="mt-5 flex justify-end">
            <Button className="bg-gradient-brand text-primary-foreground">Save changes</Button>
          </div>
        </Panel>
      </div>
    ),
  }

  return (
    <DashboardShell
      roleLabel="Student"
      nav={nav}
      sections={sections}
      user={{ name: 'Alex Johnson', email: 'alex.johnson@college.edu', initials: 'AJ' }}
    />
  )
}
