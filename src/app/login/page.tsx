import { login, signup } from './actions'
import { InputField } from '../../components/shared/FormComponents';
import { Button } from '../../components/shared/Button';

export default function LoginPage() {
  return (
    <main className="h-screen py-20 px-10 grid place-content-center">
      <form className="flex flex-col items-center gap-4 bg-card p-10 rounded-lg shadow-bs1 border-border1 border-2" action={login}>
        <h1 className='font-font1 text-5xl'>Iniciar Sesión</h1>
        <InputField id="email" name="email" label='Email:' type="email" required placeholder='usuario@frba.utn.edu.ar'/>
        <InputField id="password" label='Contraseña:' name="password" type="password" required/>
        <Button formAction={login} className='mt-5 w-full'>Ingresar</Button>
      </form>
    </main>
  )
}