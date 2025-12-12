import React from 'react'


const images = [
'src/img/presentaciones0_8060.jpeg',
'src/img/presentaciones0_8061.jpeg',
'src/img/presentaciones0_8106.jpg'
]


const Banner: React.FC = () => {
const [idx, setIdx] = React.useState(0)


React.useEffect(() => {
const t = setInterval(() => setIdx(i => (i + 1) % images.length), 4000)
return () => clearInterval(t)
}, [])


return (
<header className="banner">
{images.map((src, i) => (
<div key={i} className={`slide ${i === idx ? 'active' : ''}`} style={{ backgroundImage: `url(${src})` }} />
))}
<div className="banner-text">
<h1>TRANSCICION</h1>
<p></p>
</div>
</header>
)
}


export default Banner