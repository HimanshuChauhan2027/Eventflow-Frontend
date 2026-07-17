'use client'

import { useState } from 'react'
import { ImagePlus, Rocket, Tag } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { eventCategories } from '@/lib/mock-data'
import { cn } from '@/lib/utils'

export function CreateEventForm() {
  const [category, setCategory] = useState(eventCategories[0])

  return (
    <form className="flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
      {/* Banner upload */}
      <div className="flex flex-col gap-2">
        <Label>Event banner</Label>
        <label className="group flex aspect-[16/6] w-full cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-border bg-background/40 text-center transition-colors hover:border-primary/50 hover:bg-primary/5">
          <span className="flex size-12 items-center justify-center rounded-xl bg-primary/12 text-primary transition-colors group-hover:bg-gradient-brand group-hover:text-primary-foreground">
            <ImagePlus className="size-6" />
          </span>
          <span className="text-sm font-medium">Click to upload banner</span>
          <span className="text-xs text-muted-foreground">PNG or JPG up to 5MB · 1600×600 recommended</span>
          <input type="file" accept="image/*" className="hidden" />
        </label>
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="title">Event title</Label>
        <Input id="title" placeholder="e.g. HackNova 2026" />
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="desc">Description</Label>
        <Textarea id="desc" rows={4} placeholder="Tell students what makes this event special..." />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor="venue">Venue</Label>
          <Input id="venue" placeholder="e.g. Innovation Hall, Block C" />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="max">Maximum participants</Label>
          <Input id="max" type="number" min={1} placeholder="e.g. 300" />
        </div>
      </div>

      {/* Category */}
      <div className="flex flex-col gap-2">
        <Label className="gap-1.5">
          <Tag className="size-4 text-primary" /> Category
        </Label>
        <div className="flex flex-wrap gap-2">
          {eventCategories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategory(c)}
              className={cn(
                'rounded-full border px-3.5 py-1.5 text-sm transition-all',
                category === c
                  ? 'border-primary/60 bg-primary/15 text-primary'
                  : 'border-border bg-background/40 text-muted-foreground hover:text-foreground',
              )}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="flex flex-col gap-2">
          <Label htmlFor="date">Event date</Label>
          <Input id="date" type="date" />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="time">Start time</Label>
          <Input id="time" type="time" />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="deadline">Registration deadline</Label>
          <Input id="deadline" type="date" />
        </div>
      </div>

      <div className="flex flex-col gap-3 border-t border-border/60 pt-6 sm:flex-row sm:justify-end">
        <Button type="button" variant="outline" size="lg" className="h-11">
          Save as draft
        </Button>
        <Button type="submit" size="lg" className="h-11 gap-2 bg-gradient-brand text-primary-foreground glow-primary">
          <Rocket className="size-4" /> Publish event
        </Button>
      </div>
    </form>
  )
}
