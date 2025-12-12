import React from 'react'
import { Link } from 'react-router-dom'
import { useLang } from '../i18n'
import ThemeToggle from './ThemeToggle'
import LanguageToggle from './LanguageToggle'


const Navbar: React.FC = () => {
const { t } = useLang()
const [open, setOpen] = React.useState(false)


return (
<nav className="nav">
<div className="nav-inner">
<div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
  <img src="src/img/foto32_90.jpg" alt="Logo" style={{ width: '20px', height: '20px' }} />
  P R O H O M E
</div>
<button className="burger" onClick={() => setOpen(!open)} aria-label="menu">☰</button>
<div className={`links ${open ? 'open' : ''}`}>
<Link to="/">Inicio</Link>
<Link to="/producto">Producto</Link>
<Link to="/contacto">Formulario de Contactos</Link>
<Link to="/acerca">Acerca</Link>
<LanguageToggle />
<ThemeToggle />
</div>
</div>
</nav>
)
}


export default Navbar