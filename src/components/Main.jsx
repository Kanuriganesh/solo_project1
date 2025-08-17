import React from 'react'
import "../App.css"
const Main = () => { 

  return (
     <div className='mainDescriptionContainer'>
         <div className='descriptionConatiner'>
              <h1 style={{color:"#FFFFFF"}}>About</h1>
              <p>
                I am a frontend developer with a particular interest in making things simple and automating daily tasks. I try to keep up with security and best practices, and am always looking for new things to learn.
              </p>
         </div>  
         <div className='descriptionConatiner'>
            <h1 style={{color:"#FFFFFF"}}>Interests</h1>
            <p>
                Food expert. Music scholar. Reader. Internet fanatic. Bacon buff. Entrepreneur. Travel geek. Pop culture ninja. Coffee fanatic.
            </p>
         </div>
     </div>
  )
}

export default Main