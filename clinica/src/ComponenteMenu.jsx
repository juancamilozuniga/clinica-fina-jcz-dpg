import { Link } from 'react-router-dom'

function ComponenteMenu(){
    return(
        <div className="contenedor-clinica ">
            <p className="tamaño-letra">CLINICA</p>
              <nav className="contenedor">
            <ul className="lista-items">
                
                <li><Link to="/Medico">medico</Link></li> 
                <li><Link to="/paciente">paciente</Link></li>
                <li><Link to="/Clinicas">Clinicas</Link></li>

            </ul>
        </nav>
        <body className='body'>
            
        </body>

        </div>
    )
}

export default ComponenteMenu;