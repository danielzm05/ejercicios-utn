'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'

export type LoginState = {
  error: string | null
  email: string
}

const errorMessages: Record<string, string> = {
  invalid_credentials: 'Email o contraseña incorrectos.',
  email_not_confirmed:
    'Todavía no confirmaste tu email. Revisá tu bandeja de entrada.',
  phone_not_confirmed: 'Todavía no confirmaste tu teléfono.',
  user_banned: 'Esta cuenta está bloqueada. Contactá al administrador.',
  over_request_rate_limit:
    'Demasiados intentos. Esperá unos minutos y volvé a probar.',
  over_email_send_rate_limit:
    'Demasiados intentos. Esperá unos minutos y volvé a probar.',
  too_many_requests:
    'Demasiados intentos. Esperá unos minutos y volvé a probar.',
  signup_disabled: 'El registro está deshabilitado.',
  email_provider_disabled: 'El inicio de sesión con email está deshabilitado.',
}

export async function login(
  _prevState: LoginState,
  formData: FormData
): Promise<LoginState> {
  const supabase = await createClient()

  const email = String(formData.get('email') ?? '').trim()
  const password = String(formData.get('password') ?? '')

  if (!email || !password) {
    return { error: 'Completá email y contraseña.', email }
  }

  const { error } = await supabase.auth.signInWithPassword({ email, password })

  if (error) {
    console.error('[login]', error.code ?? error.status, error.message)

    return {
      error:
        errorMessages[error.code ?? ''] ??
        'No pudimos iniciar sesión. Intentá de nuevo.',
      email,
    }
  }

  revalidatePath('/', 'layout')
  redirect('/cuenta')
}
