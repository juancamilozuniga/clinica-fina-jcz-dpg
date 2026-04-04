function Medico() {
  return (
    <div className="medico">
      <h2>medico</h2>

      <form>
        <input type="text" placeholder="Nombre" />
        <input type="text" placeholder="cita" />
        

        <button type="submit">Guardar</button>
      </form>
    </div>
  )
}

export default Medico;