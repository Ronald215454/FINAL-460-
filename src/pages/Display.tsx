import React from 'react'
import { useLocation } from 'react-router-dom'
import { useLang } from '../i18n'


const Display: React.FC = () => {
const { t } = useLang()
const { state } = useLocation() as any
const data = state ?? {}


return (
<main className="container">
<h2>{t('results')}</h2>
<div className="result-text">
<p><strong>{t('name')}:</strong> {data.name}</p>
<p><strong>{t('email')}:</strong> {data.email}</p>
<p><strong>{t('message')}:</strong> {data.message}</p>
</div>
</main>
)
}


export default Display