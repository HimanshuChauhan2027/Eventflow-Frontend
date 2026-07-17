'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { ArrowRight, GraduationCap, Megaphone, Info, Check } from 'lucide-react'
import { AuthShell } from '@/components/auth/auth-shell'
import { GoogleButton } from '@/components/auth/google-button'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { cn } from '@/lib/utils'

type Role = 'student' | 'organizer'

const roles: { value: Role; label: string; desc: string; icon: typeof GraduationCap }[] = [
  { value: 'student', label: 'Student', desc: 'Discover & join events', icon: GraduationCap },
  { value: 'organizer', label: 'Organizer', desc: 'Create & host events', icon: Megaphone },
]

export default function SignupPage() {
  const router = useRouter()
  const [role, setRole] = useState<Role>('student')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const redirectPath = role === 'organizer' ? '/dashboard/organizer' : '/dashboard/student'
    router.push(redirectPath)
  }

  return (
    <AuthShell>
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Create your account</h1>
        <p className="text-sm text-muted-foreground">Join EventFlow with your college email.</p>
      </div>

      <div className="mt-6 flex flex-col gap-4">
        <GoogleButton label="Sign up with Google" />

        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          <span className="h-px flex-1 bg-border" />
          or sign up with email
          <span className="h-px flex-1 bg-border" />
        </div>

        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          <div className="flex flex-col gap-2">
            <Label htmlFor="name">Full name</Label>
            <Input id="name" placeholder="Alex Johnson" autoComplete="name" />
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="email">College email</Label>
            <Input id="email" type="email" placeholder="you@college.edu" autoComplete="email" />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-2">
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" placeholder="••••••••" autoComplete="new-password" />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="confirm">Confirm password</Label>
              <Input id="confirm" type="password" placeholder="••••••••" autoComplete="new-password" />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <Label>Select your role</Label>
            <div className="grid grid-cols-2 gap-3">
              {roles.map((r) => {
                const active = role === r.value
                return (
                  <button
                    key={r.value}
                    type="button"
                    onClick={() => setRole(r.value)}
                    aria-pressed={active}
                    className={cn(
                      'relative flex flex-col items-start gap-1.5 rounded-xl border p-4 text-left transition-all',
                      active
                        ? 'border-primary/60 bg-primary/10 glow-soft'
                        : 'border-border glass hover:border-primary/30',
                    )}
                  >
                    <span
                      className={cn(
                        'flex size-9 items-center justify-center rounded-lg',
                        active ? 'bg-gradient-brand text-primary-foreground' : 'bg-secondary text-muted-foreground',
                      )}
                    >
                      <r.icon className="size-4.5" />
                    </span>
                    <span className="text-sm font-semibold">{r.label}</span>
                    <span className="text-xs text-muted-foreground">{r.desc}</span>
                    {active && (
                      <span className="absolute right-3 top-3 flex size-5 items-center justify-center rounded-full bg-primary text-primary-foreground">
                        <Check className="size-3" />
                      </span>
                    )}
                  </button>
                )
              })}
            </div>
          </div>

          {role === 'organizer' && (
            <div className="flex items-start gap-3 rounded-xl border border-accent/30 bg-accent/10 p-3.5 text-sm text-foreground/90">
              <Info className="mt-0.5 size-4.5 shrink-0 text-accent" />
              <p>Your organizer account will become active after admin approval.</p>
            </div>
          )}

          <Button
            type="submit"
            size="lg"
            className="mt-1 h-11 gap-2 bg-gradient-brand text-primary-foreground glow-primary"
          >
            Create account <ArrowRight className="size-4" />
          </Button>
        </form>

        <p className="text-center text-sm text-muted-foreground">
          Already have an account?{' '}
          <Link href="/login" className="font-medium text-primary hover:underline">
            Log in
          </Link>
        </p>
      </div>
    </AuthShell>
  )
}
