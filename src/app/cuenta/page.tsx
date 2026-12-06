import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { Button } from '@/components/shared/Button'
import { logout } from './actions'

export default async function Page() {
  const supabase = await createClient()
  const { data, error } = await supabase.auth.getClaims()

  if (error || !data) redirect('/login')

  const { email, user_metadata } = data.claims
  const nombre = user_metadata?.nombre ?? 'Sin nombre'
  const carrera = user_metadata?.carrera ?? 'Sin carrera'

  return (
    <main className="h-screen py-20 px-10 grid place-content-center">
      <section className="flex flex-col items-center gap-4 bg-card p-10 rounded-lg shadow-bs1 border-border1 border-2">
        <h1 className="font-font1 text-3xl">Mi cuenta</h1>

        <dl className="w-full min-w-[40ch] flex flex-col gap-2 font-font2 text-base">
          <div className="flex justify-between gap-6">
            <dt className="text-t2">Nombre</dt>
            <dd className="text-t1">{nombre}</dd>
          </div>
          <div className="flex justify-between gap-6">
            <dt className="text-t2">Carrera</dt>
            <dd className="text-t1">{carrera}</dd>
          </div>
          <div className="flex justify-between gap-6">
            <dt className="text-t2">Email</dt>
            <dd className="text-t1">{email}</dd>
          </div>
        </dl>

        <form action={logout} className="mt-5 w-full">
          <Button type="submit" className="w-full">
            Cerrar sesión
          </Button>
        </form>
      </section>
    </main>
  )
}
