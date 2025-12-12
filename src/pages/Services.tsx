import React from 'react'
import Card from '../components/Card'


const Services: React.FC = () => {
return (
<main className="container">
<h2>Services</h2>
<section className="cards">
<Card title="Service A">Description A</Card>
<Card title="Service B">Description B</Card>
<Card title="Service C">Description C</Card>
</section>
</main>
)
}


export default Services