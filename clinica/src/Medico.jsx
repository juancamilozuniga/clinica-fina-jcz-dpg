import { useEffect, useState } from "react";

function Medico() {

  const [datos, setDatos] = useState([]);
  const [nombremedico, setNombreMedico] = useState("");
  const [nombrepaciente, setNombrePaciente] = useState("");

  const API_URL = "https://ibvoipngyxxcmasdqhvo.supabase.co/rest/v1/medico";
  const API_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imlidm9pcG5neXh4Y21hc2RxaHZvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzU2NjAyMjIsImV4cCI6MjA5MTIzNjIyMn0.JI9PCj-QNsm-aGVFeeuSxoKuSlkSK5ZSbqnlm-azyt8";

  async function cargarDatos() {
    try {
      const res = await fetch(`${API_URL}?select=*`, {
        headers: {
          apikey: API_KEY,
          Authorization: `Bearer ${API_KEY}`,
          "Content-Type": "application/json",
        },
      });
      const data = await res.json();
      setDatos(data);
    } catch (error) {
      console.log("Error cargando datos:", error);
    }
  }

  useEffect(() => {
    cargarDatos();
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: {
          apikey: API_KEY,
          Authorization: `Bearer ${API_KEY}`,
          "Content-Type": "application/json",
          Prefer: "return=representation",
        },
        body: JSON.stringify({ nombremedico, nombrepaciente }),
      });

      const nuevoMedico = await res.json();
      setDatos([...datos, ...nuevoMedico]);

      setNombreMedico("");
      setNombrePaciente("");
    } catch (error) {
      console.log("Error insertando medico:", error);
    }
  }

  return (
    <div className="container mt-4">

      <h2>Formulario Medico</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Ingrese nombre del médico"
          value={nombremedico}
          onChange={(e) => setNombreMedico(e.target.value)}
          className="form-control mb-2"
        />

        <input
          type="text"
          placeholder="Ingrese nombre del paciente"
          value={nombrepaciente}
          onChange={(e) => setNombrePaciente(e.target.value)}
          className="form-control mb-2"
        />

        <button type="submit" className="btn btn-primary">
          Guardar
        </button>
      </form>

      <h2 className="mt-4">Lista de Médicos</h2>

      <table className="table table-bordered">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre Médico</th>
            <th>Nombre Paciente</th>
          </tr>
        </thead>

        <tbody>
          {datos.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.nombremedico}</td>
              <td>{item.nombrepaciente}</td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
}

export default Medico;