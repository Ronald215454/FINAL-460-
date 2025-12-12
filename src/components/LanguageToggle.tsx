import React from 'react'
import { useLang } from '../i18n'


const LanguageToggle: React.FC = () => {
const { lang, setLang } = useLang()
return (
<select value={lang} onChange={e => setLang(e.target.value as any)} aria-label="language">
<option value="es">ES</option>
<option value="en">EN</option>
</select>
)
}


export default LanguageToggle