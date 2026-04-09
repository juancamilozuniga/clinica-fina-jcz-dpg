import { Link } from 'react-router-dom'

function ComponenteMenu(){
    return(
        <div className="contenedor-clinica ">
            <p className="tamaño-letra">CLINICA</p>
            <nav className="contenedor">
                <ul className="lista-items">
                    <li><Link to="/Medico">MEDICO</Link></li> 
                    <li><Link to="/paciente">PACIENTE</Link></li>
                    <li><Link to="/Clinicas">CLINICAS</Link></li>
                </ul>
            </nav>
        </div>
    )
}

export default ComponenteMenu;