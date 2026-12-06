import { signup } from './actions'
import { InputField, SelectField } from '../../components/shared/FormComponents';
import { Button } from '../../components/shared/Button';

export default function Page() {
  return (
    <main className="h-screen py-20 px-10 grid place-content-center">
      <form className="flex flex-col items-center gap-4 bg-card p-10 rounded-lg shadow-bs1 border-border1 border-2" action={signup}>
        <h1 className='font-font1 text-3xl'>Crear una cuenta</h1>
        <InputField id="nombre" name="nombre" label='Nombre Completo:' type="text" required/>
        <SelectField id="carrera" name="carrera" label='Carrera:' required placeholder='Selecciona tu carrera' options={[
          { value: "Sistemas", label: 'Ingeniería en Sistemas de Información' },
          { value: "Civil", label: 'Ingeniería Civil' },
          { value: "Industrial", label: 'Ingeniería Industrial' },
          { value: "Mecánica", label: 'Ingeniería Mecánica' },
          { value: "Electronica", label: 'Ingeniería Electrónica' },
          { value: "Electrica", label: 'Ingeniería Eléctrica' },
          { value: "Química", label: 'Ingeniería Química' },
          { value: "Textil", label: 'Ingeniería Textil' },
          { value: "Naval", label: 'Ingeniería Naval' },
        ]} />
        <InputField id="email" name="email" label='Email:' type="email" required placeholder='usuario@frba.utn.edu.ar'/>
        <InputField id="password" label='Contraseña:' name="password" min={"6"} type="password" required/>
        <Button formAction={signup} className='mt-5 w-full'>Registrarme</Button>
      </form>
    </main>
  )
}