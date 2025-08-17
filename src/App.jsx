import React from 'react'
import "./App.css"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLinkedin } from "@fortawesome/free-brands-svg-icons"; 
import { faEnvelope } from "@fortawesome/free-solid-svg-icons"; 
import Main from './components/Main'; 
import Footer from './components/Footer';
const App = () => {
  return (
    <div className='MainContainer'>
      <header>
        <img src="profile.png" alt="profilePic" className='profileStyling' />
        <h1>Laura Smith</h1>
        <p>Frontend Developer</p>
        <p className='websiteURL'>laurasmith.website</p>
        <div>
          <button className='mailCSS'><FontAwesomeIcon icon={faEnvelope} style={{ marginRight: "8px" }}/> Email</button>
          <a target='_blank' href='https://www.linkedin.com/in/kanuri-ganesh-833766246/'>
             <button className='linkedCSS'>
             <FontAwesomeIcon icon={faLinkedin} />
            LinkedIn 
          </button>
          </a>
        </div>
      </header>   
       <Main/>  
       <Footer/>  
    </div>
  )
}
export default App