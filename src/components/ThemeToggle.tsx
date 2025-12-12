import React from 'react'
import { useTheme } from '../theme'


const ThemeToggle: React.FC = () => {
const { dark, setDark } = useTheme()
return (
<button onClick={() => setDark(!dark)} aria-label="theme">{dark ? '🌙' : '☀️'}</button>
)
}


export default ThemeToggle