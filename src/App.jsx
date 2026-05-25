import { useState } from 'react'
import './App.css'
import { analyzeImage } from "./gemini"

function App() {
  const [preview, setPreview] = useState(null)
  const [loading, setLoading] = useState(false)
  const [showResult, setShowResult] = useState(false)

const handleImageUpload = (e) => {

  const file = e.target.files[0]

  if(file){
    setPreview(URL.createObjectURL(file))
  }
}

const analyzeWaste = async () => {
  if(loading) return
  if(!preview) return

  setLoading(true)

  setShowResult(false)

  try{

   const response = await analyzeImage()

console.log(response)

setLoading(false)

setShowResult(true)

  }catch(error){

    console.log(error)

    setLoading(false)
  }
}
const chartData = [

  { month:"Jan", waste:400 },
  { month:"Feb", waste:650 },
  { month:"Mar", waste:900 },
  { month:"Apr", waste:1200 },
  { month:"May", waste:1700 },
  { month:"Jun", waste:2100 }

]
  return (
    <>

      <div className="hero">

        <div className="overlay"></div>

        <nav className="navbar">
          <h1 className="logo">EcoSort AI</h1>

          <div className="nav-links">
            <a href="#">Home</a>
            <a href="#">AI Detector</a>
            <a href="#">Waste Exchange</a>
            <a href="#">Dashboard</a>
          </div>
        </nav>

        <div className="hero-content">

          <h1>
            AI Powered Smart Waste
            <span> Segregation System</span>
          </h1>

          <p>
            Detect hazardous waste, identify recyclables,
            and create a circular reuse ecosystem.
          </p>

          <div className="scanner-box">

            <div className="scanner-line"></div>

            <div className="scanner-content">

              <div className="garbage-icon">♻️</div>

              <p>AI Waste Scanner Active</p>

            </div>

          </div>

          <div className="buttons">

            <button className="primary-btn">
              Scan Waste
            </button>

            <button className="secondary-btn">
              Find Disposal Centers
            </button>

          </div>

        </div>

      </div>

      <section className="features">

        <h2>Core Features</h2>

        <div className="feature-grid">

          <div className="feature-card">
            <div className="feature-icon">🤖</div>

            <h3>AI Waste Detection</h3>

            <p>
              Detect garbage type using AI-powered image analysis.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">⚠️</div>

            <h3>Hazard Analysis</h3>

            <p>
              Identify hazardous waste and recommend safe disposal.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">♻️</div>

            <h3>Waste Exchange</h3>

            <p>
              Connect reusable waste materials with industries.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">📍</div>

            <h3>Smart Disposal</h3>

            <p>
              Locate nearby disposal and recycling centers.
            </p>
          </div>

        </div>

      </section>
      <section className="detector-section">
      <section className="stats-section">

  <h2>Environmental Impact</h2>

  <div className="stats-grid">

    <div className="stat-card">
      <h3>12,450 kg</h3>
      <p>Waste Analyzed</p>
    </div>

    <div className="stat-card">
      <h3>5,200+</h3>
      <p>Recyclables Recovered</p>
    </div>

    <div className="stat-card">
      <h3>850</h3>
      <p>Hazard Alerts</p>
    </div>

    <div className="stat-card">
      <h3>3.2 Tons</h3>
      <p>CO₂ Emissions Reduced</p>
    </div>

  </div>

</section>
  <h2>AI Waste Detection</h2>

  <p className="detector-subtext">
    Upload waste images and let AI analyze recyclability and hazard level.
  </p>

 <div className="upload-box">

  <div className="upload-icon">📷</div>

  <h3>Upload Waste Image</h3>

  <p>Drag and drop or browse files</p>

  <input
    type="file"
    accept="image/*"
    onChange={handleImageUpload}
  />

  {
    preview && (
      <img
        src={preview}
        alt="preview"
        className="preview-image"
      />
    )
  }

  <button
  className="upload-btn"
  onClick={analyzeWaste}
>
  Analyze Waste
</button>

</div>

 {
  loading && (
    <div className="loading-box">
       waste..AI analyzing.
    </div>
  )
}

{
  showResult && (
    <div className="result-card">

      <h3>Detection Result</h3>

      <div className="result-item">
        <span>Waste Type:</span>
        <strong>Plastic Bottle</strong>
      </div>

      <div className="result-item">
        <span>Hazard Level:</span>
        <strong className="safe">Low</strong>
      </div>

      <div className="result-item">
        <span>Recyclable:</span>
        <strong className="yes">Yes</strong>
      </div>
    

      <div className="result-item">
        <span>Recommended Bin:</span>
        <strong>Dry Waste</strong>
      </div>

    </div>
  )
}

</section>
<section className="exchange-section">

  <h2>Waste Exchange</h2>

  <p className="exchange-subtext">
    Connect reusable waste materials with industries and recyclers.
  </p>

  <div className="exchange-grid">

    <div className="exchange-card">
      <div className="exchange-image">🥥</div>

      <h3>Coconut Shells</h3>

      <p>
        Bulk reusable coconut shells available for biomass and activated carbon industries.
      </p>

      <button>Request Pickup</button>
    </div>

    <div className="exchange-card">
      <div className="exchange-image">📦</div>

      <h3>Cardboard Scraps</h3>

      <p>
        Recyclable cardboard waste available for packaging industries.
      </p>

      <button>Request Pickup</button>
    </div>

    <div className="exchange-card">
      <div className="exchange-image">🔩</div>

      <h3>Metal Waste</h3>

      <p>
        Scrap metal materials suitable for industrial reuse and recycling.
      </p>

      <button>Request Pickup</button>
    </div>

  </div>

</section>
<section className="disposal-section">

  <h2>Smart Disposal Centers</h2>

  <p className="disposal-subtext">
    Find nearby waste disposal and recycling facilities.
  </p>

  <div className="disposal-grid">

    <div className="disposal-card">
      <div className="disposal-icon">🗑️</div>

      <h3>General Waste Bin</h3>

      <p>
        Smart monitored waste bins with live fill tracking.
      </p>

      <span>Bengaluru Central</span>
    </div>

    <div className="disposal-card">
      <div className="disposal-icon">🔋</div>

      <h3>E-Waste Collection</h3>

      <p>
        Safe electronic waste disposal and recycling center.
      </p>

      <span>Electronic City</span>
    </div>

    <div className="disposal-card">
      <div className="disposal-icon">♻️</div>

      <h3>Plastic Recycling Hub</h3>

      <p>
        Dedicated plastic waste segregation and recycling facility.
      </p>

      <span>Whitefield</span>
    </div>

  </div>

</section>
    
    <footer className="footer">

  <div className="footer-content">

    <div className="footer-brand">
      <h2>EcoSort AI</h2>
      <p>
        Smart AI powered waste segregation and sustainability platform.
      </p>
    </div>

    <div className="footer-links">
      <h3>Quick Links</h3>

      <a href="#">Home</a>
      <a href="#">AI Detector</a>
      <a href="#">Waste Exchange</a>
      <a href="#">Dashboard</a>
    </div>

    <div className="footer-contact">
      <h3>Contact</h3>

      <p>Email: ecosortai@gmail.com</p>
      <p>Phone: +91 9876543210</p>
      <p>Bangalore, India</p>
    </div>

  </div>

  <div className="footer-bottom">
    © 2026 EcoSort AI. All rights reserved.
  </div>

</footer>
</>
)
}

export default App