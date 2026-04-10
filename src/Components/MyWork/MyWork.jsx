import mywork_data from '../../data/mywork_data';
import SectionTitle from '../SectionTitle/SectionTitle';
import './MyWork.css';
import { arrow_icon } from '../../utils/images';
  
const MyWork = () => {
    return (
        <div className='mywork' id='mywork'>
            <SectionTitle title='My Latest Work' />

            <div className="mywork__container">
                {mywork_data.map((work, index) => (
                    <figure className="mywork__container-box" key={index}>
                        <img src={work.w_img} alt="w_img" />
                    </figure>
                ))}
            </div>

            <div className="mywork__btn">
                <p>Show More</p>
                <img src={arrow_icon} alt="arrow_icon" />
            </div>
        </div>
    )
}

export default MyWork
