'use client'

import { useActionState } from 'react'
import Link from 'next/link'
import { InputField } from '@/components/shared/FormComponents'
import { Button } from '@/components/shared/Button'
import { login, type LoginState } from './actions'

const initialState: LoginState = { error: null, email: '' }

export function LoginForm() {
  const [state, formAction, pending] = useActionState(login, initialState)

  return (
    <form
      className="flex flex-col items-center gap-4 bg-card p-10 rounded-lg shadow-bs1 border-border1 border-2"
      action={formAction}
    >
      <h1 className="font-font1 text-3xl">Iniciar Sesión</h1>

      <InputField
        id="email"
        name="email"
        label="Email:"
        type="email"
        required
        placeholder="usuario@frba.utn.edu.ar"
        defaultValue={state.email}
      />
      <InputField
        id="password"
        label="Contraseña:"
        name="password"
        type="password"
        required
      />

      {state.error && (
        <p
          role="alert"
          aria-live="polite"
          className="w-full text-sm font-font2 text-error rounded-sm"
        >
          {state.error}
        </p>
      )}

      <Button type="submit" disabled={pending} className="mt-5 w-full bg-primary">
        {pending ? 'Ingresando…' : 'Ingresar'}
      </Button>

      <div className="w-full flex justify-between items-center gap-8">
        <Link
          href="/recuperar-contraseña"
          className="text-sm text-left font-font2 text-t2 hover:underline"
        >
          Olvidé mi contraseña
        </Link>
        <Link
          href="/registro"
          className="text-sm font-font2 text-t2 hover:underline"
        >
          ¿No tenés cuenta? Regístrate
        </Link>
      </div>
    </form>
  )
}
