import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from "./App.jsx"

const flag=[
   {
      image: "https://flagcdn.com/w320/in.png",
      title: "India",
      desc: "Known for unity in diversity and rich culture."
    },
    {
      image: "https://flagcdn.com/w320/us.png",
      title: "United States",
      desc: "Known for innovation and global influence."
    },
    {
      image: "https://flagcdn.com/w320/gb.png",
      title: "United Kingdom",
      desc: "Famous for history and monarchy."
    },
    {
      image: "https://flagcdn.com/w320/fr.png",
      title: "France",
      desc: "Renowned for art and fashion."
    },
    {
      image: "https://flagcdn.com/w320/jp.png",
      title: "Japan",
      desc: "Known for technology and tradition."
    },
    {
     image:"https://flagcdn.com/w320/de.png",
      title: "Germany",
      desc: "Famous for engineering excellence."
    },
    {
      image: "https://flagcdn.com/w320/ca.png",
      title: "Canada",
      desc: "Known for natural beauty and friendliness."
    },
    {
      image:"https://flagcdn.com/w320/au.png",
      title: "Australia",
      desc: "Famous for wildlife and beaches."
    }
]

const root = createRoot(document.getElementById("root"))
 
root.render(
  <>
    <div className="container">
      <h1>GALLERY</h1>
      <div className="gallery-box">
      <div className="card-container">
        {flag.map(function (item, index) {
          return (
            <App
              key={index}
              image={item.image}
              title={item.title}
              desc={item.desc}
            />
          );
        })}
      </div>
</div>
    </div>
  </>
)