import React, { createContext, useContext, useState } from 'react'


type Lang = 'es' | 'en'


const translations = {
en: {
home: 'Home',
services: 'Services',
about: 'About',
contact: 'Contact',
welcome: 'Welcome to Our Site',
submit: 'Submit',
name: 'Name',
email: 'Email',
message: 'Message',
results: 'Submitted Data'
},
es: {
home: 'Inicio',
services: 'Servicios',
about: 'Acerca',
contact: 'Contacto',
welcome: 'Bienvenido a Nuestro Sitio',
submit: 'Enviar',
name: 'Nombre',
email: 'Correo',
message: 'Mensaje',
results: 'Datos Enviados'
}
}


const LangContext = createContext<any>(null)


export const useLang = () => useContext(LangContext)


export const LangProvider: React.FC<{children: React.ReactNode}> = ({ children }) => {
const [lang, setLang] = useState<Lang>('es')
const t = (k: keyof typeof translations.en) => translations[lang][k]


return (
<LangContext.Provider value={{ lang, setLang, t }}>
{children}
</LangContext.Provider>
)
}