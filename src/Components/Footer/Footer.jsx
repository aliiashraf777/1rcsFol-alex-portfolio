import './Footer.css';
import { footer_logo, user_icon } from '../../utils/images';
  
const Footer = () => {
    return (
        <div className='footer'>
            {/* footer-top */}
            <div className="footer-top">
                <div className="footer-top__left">
                    <img src={footer_logo} alt="logo" />
                    <p>
                        I am a frontend developer from, USA with 10 years of experience in companies like Microsoft, Tesla and Apple.
                    </p>
                </div>

                <div className="footer-top__right">
                    <div className="footer-top__right-input">
                        <img src={user_icon} alt="user" />
                        <input
                            type="email"
                            name="email"
                            placeholder='Enter your email'
                        />
                    </div>

                    <button type="submit" className="footer__submit">
                        Submit Now
                    </button>
                </div>
            </div>

            <hr className="footer__hr" />

            {/* Footer-bottom */}
            <div className="footer-bottom">
                <p>
                    &copy; 2023 Alex Bennett. All rights reserved.
                </p>

                <ul>
                    <li>
                        <a href="#">Terms of Use</a>
                    </li>
                    <li>
                        <a href="#">Privacy Policy</a>
                    </li>
                    <li>
                        <a href="#">Connect with Me</a>
                    </li>
                </ul>
            </div>
        </div>
    )
}

export default Footer
