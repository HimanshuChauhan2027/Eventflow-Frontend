import Image from 'next/image'
import { notFound } from 'next/navigation'
import { ArrowLeft, Calendar, Clock, MapPin, User, Users, Share2, CalendarPlus } from 'lucide-react'
import { Button, ButtonLink } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Countdown } from '@/components/countdown'
import { Logo } from '@/components/logo'
import { events } from '@/lib/mock-data'

export default async function EventDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const event = events.find((e) => e.id === id)
  if (!event) notFound()

  const soldOut = event.seatsRemaining === 0
  const details = [
    { icon: Calendar, label: 'Date', value: event.date },
    { icon: Clock, label: 'Time', value: event.time },
    { icon: MapPin, label: 'Venue', value: event.venue },
    { icon: User, label: 'Organizer', value: event.organizer },
  ]

  return (
    <main className="min-h-screen bg-background">
      <header className="sticky top-0 z-40 border-b border-border/60 bg-background/70 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
          <Logo />
          <ButtonLink variant="ghost" className="gap-2" href="/#events">
            <ArrowLeft className="size-4" /> Back
          </ButtonLink>
        </div>
      </header>

      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
        {/* Banner */}
        <div className="relative aspect-[16/7] w-full overflow-hidden rounded-3xl border border-border">
          <Image src={event.banner || '/placeholder.svg'} alt={event.title} fill priority className="object-cover" sizes="100vw" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
          <div className="absolute bottom-0 left-0 flex flex-col gap-3 p-6 sm:p-8">
            <div className="flex items-center gap-2">
              <Badge variant="accent">{event.category}</Badge>
              {soldOut ? <Badge variant="danger">Sold out</Badge> : <Badge variant="success">Open</Badge>}
            </div>
            <h1 className="text-balance text-3xl font-bold tracking-tight sm:text-5xl">{event.title}</h1>
          </div>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1.6fr_1fr]">
          {/* Left: description + details */}
          <div className="flex flex-col gap-6">
            <section className="rounded-2xl border border-border glass p-6">
              <h2 className="text-lg font-semibold">About this event</h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">{event.description}</p>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                Join fellow students for an unforgettable experience. Doors open 30 minutes before start time. Bring your
                student ID and your EventFlow digital pass for a smooth QR check-in at the venue.
              </p>
            </section>

            <section className="grid gap-3 sm:grid-cols-2">
              {details.map((d) => (
                <div key={d.label} className="flex items-center gap-3 rounded-2xl border border-border glass p-4">
                  <span className="flex size-10 items-center justify-center rounded-xl bg-primary/12 text-primary">
                    <d.icon className="size-5" />
                  </span>
                  <div className="flex flex-col">
                    <span className="text-xs text-muted-foreground">{d.label}</span>
                    <span className="text-sm font-medium">{d.value}</span>
                  </div>
                </div>
              ))}
            </section>
          </div>

          {/* Right: registration card */}
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="flex flex-col gap-5 rounded-2xl border border-border glass p-6 glow-soft">
              <div>
                <p className="text-sm text-muted-foreground">Event starts in</p>
                <div className="mt-3">
                  <Countdown startsAt={event.startsAt} />
                </div>
              </div>

              <div className="rounded-xl border border-border bg-background/40 p-4">
                <div className="mb-2 flex items-center justify-between text-sm">
                  <span className="flex items-center gap-1.5 text-muted-foreground">
                    <Users className="size-4" /> Seats remaining
                  </span>
                  <span className="font-semibold">{event.seatsRemaining}/{event.seatsTotal}</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
                  <div
                    className="h-full rounded-full bg-gradient-brand"
                    style={{ width: `${Math.max(((event.seatsTotal - event.seatsRemaining) / event.seatsTotal) * 100, 4)}%` }}
                  />
                </div>
              </div>

              <Button
                size="lg"
                disabled={soldOut}
                className="h-11 w-full bg-gradient-brand text-primary-foreground glow-primary disabled:opacity-60"
              >
                {soldOut ? 'Fully booked' : 'Register now'}
              </Button>

              <div className="flex gap-2">
                <Button variant="outline" className="flex-1 gap-2">
                  <CalendarPlus className="size-4" /> Add to calendar
                </Button>
                <Button variant="outline" size="icon-lg" aria-label="Share event">
                  <Share2 className="size-4" />
                </Button>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  )
}
