import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useLang } from '../i18n'


const ContactForm: React.FC = () => {
const { t } = useLang()
const navigate = useNavigate()
const [form, setForm] = React.useState({ name: '', email: '', message: '' })


const submit = (e: React.FormEvent) => {
e.preventDefault()
// send data via state through route
navigate('/display', { state: form })
}


return (
<main className="container">
<h2>{t('contact')}</h2>
<form className="form" onSubmit={submit}>
<label>{t('name')}<input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required /></label>
<label>{t('email')}<input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required /></label>
<label>{t('message')}<textarea value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} required /></label>
<button type="submit">{t('submit')}</button>
</form>
</main>
)
}


export default ContactForm