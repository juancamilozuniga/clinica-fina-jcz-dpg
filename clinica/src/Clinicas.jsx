import { useEffect, useState } from "react";

function Clinicas() {

  const [datos, setDatos] = useState([]);
  const [nombrepaciente, setNombrePaciente] = useState("");
  const [lugaratencion, setLugarAtencion] = useState("");

  const API_URL = "https://ibvoipngyxxcmasdqhvo.supabase.co/rest/v1/clinica";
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
        body: JSON.stringify({ nombrepaciente, lugaratencion }),
      });

      const nuevaClinica = await res.json();
      setDatos([...datos, ...nuevaClinica]);

      setNombrePaciente("");
      setLugarAtencion("");
    } catch (error) {
      console.log("Error insertando clinica:", error);
    }
  }

  return (
    <div className="container mt-4 bg-dark text-white p-4">

      <h2>Formulario Clinicas</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Ingrese nombre del paciente"
          value={nombrepaciente}
          onChange={(e) => setNombrePaciente(e.target.value)}
          className="form-control mb-2"
        />

        <input
          type="text"
          placeholder="Ingrese lugar de atención"
          value={lugaratencion}
          onChange={(e) => setLugarAtencion(e.target.value)}
          className="form-control mb-2"
        />

        <button type="submit" className="btn btn-light">
          Guardar
        </button>
      </form>

      <h2 className="mt-4">Lista de Clínicas</h2>

      <table className="table table-bordered table-dark">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre Paciente</th>
            <th>Lugar Atención</th>
          </tr>
        </thead>

        <tbody>
          {datos.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.nombrepaciente}</td>
              <td>{item.lugaratencion}</td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
}

export default Clinicas;