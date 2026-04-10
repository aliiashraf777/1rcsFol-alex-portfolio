import './About.css';
import SectionTitle from '../SectionTitle/SectionTitle';
import profile_img from '../../assets/about_profile.svg';
  
const About = () => {
    return (
        <div className='about' id='about'>
            <SectionTitle title='About Me' />

            <div className="about__content">
                <div className="about__content-left">
                    <img src={profile_img} alt="profile_img" />
                </div>

                <div className="about__content-right">
                    <div className="about__content-right__para">
                        <p>
                            I am an experienced Frontend Developer with over a decade of professional expertise in the field. Throughout my career, I have had the privilege of collaborating with prestigious organizations, contributing to their success and growth.
                        </p>
                        <p>
                            My passion for frontend development is not only reflected in my extensive experience but also in the enthusiasm and dedication I bring to each project.
                        </p>
                    </div>

                    <div className="about__content-right__skills">
                        <div className="about__content-right__skills-box">
                            <p>HTML & CSS</p>
                            <hr style={{ width: '50%' }} />
                        </div>
                        <div className="about__content-right__skills-box">
                            <p>JavaScript</p>
                            <hr style={{ width: '80%' }} />
                        </div>
                        <div className="about__content-right__skills-box">
                            <p>React JS</p>
                            <hr style={{ width: '65%' }} />
                        </div>
                        <div className="about__content-right__skills-box">
                            <p>NEXT JS</p>
                            <hr style={{ width: '75%' }} />
                        </div>
                    </div>
                </div>
            </div>

            <div className="about__achievements">
                <div className="about__achievements-box">
                    <h1>10+</h1>
                    <p>YEARS OF EXPERIECNE</p>
                </div>
                <hr />
                <div className="about__achievements-box">
                    <h1>90+</h1>
                    <p>PROJECTS COMPLETED</p>
                </div>
                <hr />
                <div className="about__achievements-box">
                    <h1>15+</h1>
                    <p>HAPPY CLIENTS</p>
                </div>
            </div>
        </div>
    )
}

export default About
