import React from 'react'
import Card from '../components/Card'


const About: React.FC = () => {
return (
<main className="container">
<h2>About</h2>
<section className="cards">
<Card title="Team">Short bios</Card>
<Card title="Mission">Project mission</Card>
<Card title="Vision">Project vision</Card>
</section>
</main>
)
}


export default About