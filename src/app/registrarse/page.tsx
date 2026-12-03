import { signup } from './actions'
import { InputField } from '../../components/shared/FormComponents';
import { Button } from '../../components/shared/Button';

export default function Page() {
  return (
    <main className="h-screen py-20 px-10 grid place-content-center">
      <form className="flex flex-col items-center gap-4 bg-card p-10 rounded-lg shadow-bs1 border-border1 border-2" action={signup}>
        <h1 className='font-font1 text-5xl'>Crear una cuenta</h1>
        <InputField id="nombre" name="nombre" label='Nombre Completo:' type="text" required/>
        
        <InputField id="email" name="email" label='Email:' type="email" required placeholder='usuario@frba.utn.edu.ar'/>
        <InputField id="password" label='Contraseña:' name="password" min={"6"} type="password" required/>
        <Button formAction={signup} className='mt-5 w-full'>Registrarme</Button>
      </form>
    </main>
  )
}