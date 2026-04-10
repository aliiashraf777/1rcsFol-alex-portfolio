import './Hero.css';
import profile_img from '../../assets/profile_img.svg';

const Hero = () => {
    return (  
        <div className='hero' id='hero'>
            <img src={profile_img} alt="profile" className='hero__profile' />
            <h1>
                <span>I'm Alex Bennett,</span> frontend developer based in USA.
            </h1>
            <p>
                I am a frontend developer from California, USA with 10 years of experience in multiple companies like Microsoft, Tesla and Apple.
            </p>

            <div className="hero__btns">
                <div className="hero__btns-connect">
                    Connect With Me
                </div>
                <div className="hero__btns-resume">
                    My Resume
                </div>
            </div>
        </div>
    )
}

export default Hero
