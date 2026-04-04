import { use, useState } from "react"


function Paciente() {
   


  return (
    <div className="paciente text-start">
      <h2>Formulario Paciente</h2>

      <form>
        <input type="text" placeholder="Nombre" />
        <input type="text" placeholder="Cédula" />
        <input type="email" placeholder="Correo" />
        <input type="text" placeholder="Teléfono" />

        <button type="submit">Guardar</button>
      </form>
    </div>
  )
}

export default Paciente