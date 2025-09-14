import React from 'react'
import './About.css'
import theme_pattern from '../../assets/theme_pattern.svg'
import profile_image from '../../assets/about_profile.svg'
// i will upload my image

function About() {
  return (
    <div id='about' className='about'>
        <div className="about-title">
            <h1>About me</h1>
            <img src={theme_pattern}alt="" />
        </div>

        <div className="about-sections">
            <div className="about-left">
                <img src={profile_image} alt="" />
            </div>
            <div className="about-right">
                <div className="about-para">
                    <p>I am a proactive Electronics and Telecommunication Engineering student (2021–2025) with strong skills in full-stack web development using the MERN stack. I enjoy building scalable, user-focused applications and have worked on projects like Study Notion, DevDetective, Netflix clone and Tic Tac Toe Game.</p>
                    <p>My passion for development is reflected not only in my technical expertise but also in the leadership and teamwork skills I gained as the President of ETSA. I aim to contribute to innovative software projects and grow as a professional developer.</p>
                </div>
                
                <div className="about-skills">
                    <div className="about-skill"><p>HTML & CSS</p><hr style={{width:"50%"}}/></div>
                    <div className="about-skill"><p>JavaScript</p><hr style={{width:"60%"}}/></div>
                    <div className="about-skill"><p>React JS</p><hr style={{width:"70%"}}/></div>
                    <div className="about-skill"><p>Node.js & Express.js</p><hr style={{width:"60%"}}/></div>
                    <div className="about-skill"><p>MongoDB</p><hr style={{width:"50%"}}/></div>
                </div>
            </div>
        </div>

        {/* <div className="about-achievements">
            <div className="about-achievement">
                <h1></h1>
                <p></p>
            </div>
        </div> */}
        {/* about achievements  */}
    </div>
  )
}

export default About