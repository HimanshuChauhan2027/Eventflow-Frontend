import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { ButtonLink } from '@/components/ui/button'
import { EventCard } from '@/components/event-card'
import { events } from '@/lib/mock-data'

export function UpcomingEvents() {
  const upcoming = events.filter((e) => e.status === 'upcoming').slice(0, 3)

  return (
    <section id="events" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16 sm:px-6 sm:py-24">
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h2 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">Upcoming events</h2>
          <p className="mt-3 text-pretty text-muted-foreground">The most anticipated happenings on campus right now.</p>
        </div>
        <ButtonLink variant="outline" className="gap-2" href="/signup">
          View all <ArrowRight className="size-4" />
        </ButtonLink>
      </div>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {upcoming.map((event) => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>
    </section>
  )
}
