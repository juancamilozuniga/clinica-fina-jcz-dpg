import { useEffect, useState } from "react";

function Paciente() {
  const [datos, setDatos] = useState([]);
  const [nombre, setNombre] = useState("");
  const [cedula, setCedula] = useState("");
  const [correo, setCorreo] = useState("");
  const [telefono, setTelefono] = useState("");

  
  const API_URL = "https://ibvoipngyxxcmasdqhvo.supabase.co/rest/v1/paciente"; // tabla exacta: paciente
  const API_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imlidm9pcG5neXh4Y21hc2RxaHZvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzU2NjAyMjIsImV4cCI6MjA5MTIzNjIyMn0.JI9PCj-QNsm-aGVFeeuSxoKuSlkSK5ZSbqnlm-azyt8"; // reemplaza con tu anon key

  
  async function cargarDatos() {
    try {
      const res = await fetch(`${API_URL}?select=*`, {
        headers: {
          "apikey": API_KEY,
          "Authorization": `Bearer ${API_KEY}`,
          "Content-Type": "application/json",
        },
      });
      if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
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
          "apikey": API_KEY,
          "Authorization": `Bearer ${API_KEY}`,
          "Content-Type": "application/json",
          "Prefer": "return=representation", // devuelve el registro insertado
        },
        body: JSON.stringify({ nombre, cedula, correo, telefono }),
      });
      if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
      const nuevoPaciente = await res.json();
      setDatos([...datos, ...nuevoPaciente]); // agrega al estado
      setNombre("");
      setCedula("");
      setCorreo("");
      setTelefono("");
    } catch (error) {
      console.log("Error insertando paciente:", error);
    }
  }

  return (
    <div>
      <h1>Pacientes</h1>
      <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Nombre"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Cédula"
          value={cedula}
          onChange={(e) => setCedula(e.target.value)}
          required
        />
        <input
          type="email"
          placeholder="Correo"
          value={correo}
          onChange={(e) => setCorreo(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Teléfono"
          value={telefono}
          onChange={(e) => setTelefono(e.target.value)}
          required
        />
        <button type="submit">Guardar</button>
      </form>

      <table border="1" cellPadding="5">
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Cédula</th>
            <th>Correo</th>
            <th>Teléfono</th>
          </tr>
        </thead>
        <tbody>
          {datos.map((p) => (
            <tr key={p.id}>
              <td>{p.nombre}</td>
              <td>{p.cedula}</td>
              <td>{p.correo}</td>
              <td>{p.telefono}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Paciente;