import SectionTitle from '../SectionTitle/SectionTitle';
import './Contact.css';
import { mail_icon, location_icon, call_icon } from '../../utils/images';
  
const Contact = () => {
    return (
        <div className='contact' id='contact'>
            <SectionTitle title='Get In Touch' />

            <div className="contact__content">
                {/* contact left */}
                <div className="contact__content-left">
                    <h1>Let's talk</h1>
                    <p>
                        I'm currently avaliable to take on new projects, so feel free to send me a message about anything that you want me to work on. You can contact anytime.
                    </p>

                    <div
                        className="contact__content-left__details"
                    >
                        <div
                            className="contact__content-left__details-box"
                        >
                            <img src={mail_icon} alt="mail" />
                            <p>alexbennet@gmail.com</p>
                        </div>

                        <div
                            className="contact__content-left__details-box"
                        >
                            <img src={call_icon} alt="mail" />
                            <p>+772-825-524</p>
                        </div>

                        <div
                            className="contact__content-left__details-box"
                        >
                            <img src={location_icon} alt="mail" />
                            <p>CA, United States</p>
                        </div>
                    </div>
                </div>

                {/* contact right */}
                <form className="contact__content-right">
                    <div className="contact__content-right__input">
                        <label htmlFor="">Your Name</label>
                        <input type="text" name='name' placeholder='Enter your name' />
                    </div>
                    <div className="contact__content-right__input">
                        <label htmlFor="">Your Email</label>
                        <input type="email" name='name' placeholder='Enter your email' />
                    </div>
                    <div className="contact__content-right__input">
                        <label htmlFor="">Write your message here</label>
                        <textarea name="message" rows='8' placeholder='Enter your message'></textarea>
                    </div>

                    <button type="submit" className="contact__submit">
                        Submit Now
                    </button>
                </form>
            </div>
        </div>
    )
}

export default Contact
