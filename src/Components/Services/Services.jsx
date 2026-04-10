import Services_Data from '../../data/services_data';
import SectionTitle from '../SectionTitle/SectionTitle';
import './Services.css';
import { arrow_icon } from '../../utils/images.js';
  
const Services = () => {
    return (
        <div className='services' id='services'>
            <SectionTitle title='My Services' />

            <div className="services__container">
                {Services_Data.map((service, index) => (
                    <div
                        className="services-box"
                        key={index}
                    >
                        <h3>{service.s_no}</h3>
                        <h2>{service.s_name}</h2>
                        <p>{service.s_desc}</p>
                        <div className="services-box__btn">
                            <p>Read More</p>
                            <img src={arrow_icon} alt="read_more" />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Services
