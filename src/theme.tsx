import React, { createContext, useContext, useState, useEffect } from 'react'


const ThemeContext = createContext<any>(null)
export const useTheme = () => useContext(ThemeContext)


export const ThemeProvider: React.FC<{children: React.ReactNode}> = ({ children }) => {
const [dark, setDark] = useState<boolean>(false)


useEffect(() => {
document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light')
}, [dark])


return (
<ThemeContext.Provider value={{ dark, setDark }}>
{children}
</ThemeContext.Provider>
)
}