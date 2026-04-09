import { BrowserRouter, Routes, Route } from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css'
//import './App.css'
import ComponenteMenu from './ComponenteMenu'
import Paciente from './Paciente'
import Medico from './Medico'
import Clinicas from './Clinicas'

function App() {
  return (
    <BrowserRouter> 
      <ComponenteMenu />

      <Routes> 
        <Route path="/" element={<h1></h1>} />
        <Route path="/paciente" element={<Paciente />} />
        <Route path="/medico" element={<Medico />} />
        <Route path="/Clinicas" element={<Clinicas />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App