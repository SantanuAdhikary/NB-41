import React from 'react'

const About = () => {
  return (
    <div className='about-container'>

          <aside className="left">

                 <h1>25 years of Educational Excellence</h1>

                 <div className="card">
                     <div className="cardLeft">
                         <img src="https://newhorizoncollege.co.in/wp-content/uploads/2024/07/university-1.svg" alt="" />
                     </div>
                     <div className="cardRight">
                        <h2>Our Campuses</h2>
                        <p>Located in Marathahalli and Kasturi Nagar, it provides state-of-the-art infrastructure and a vibrant learning environment.</p>
                     </div>
                 </div>

                 <div className="card">
                     <div className="cardLeft">
                         <img src="https://newhorizoncollege.co.in/wp-content/uploads/2024/07/programmes-1.svg" alt="" />
                     </div>
                     <div className="cardRight">
                        <h2>Programmes Offered</h2>
                        <p>We offer B.Com, BBA, BCA</p>
                     </div>
                 </div>

                 <div className="card">
                     <div className="cardLeft">
                         <img src="https://newhorizoncollege.co.in/wp-content/uploads/2024/07/debate.svg" alt="" />
                     </div>
                     <div className="cardRight">
                        <h2>Student Support Services</h2>
                        <p>Comprehensive support to ensure every student thrives, both academically and personally.</p>
                     </div>
                 </div>


          </aside>

          <aside className="right">

          </aside>

    </div>
  )
}

export default About