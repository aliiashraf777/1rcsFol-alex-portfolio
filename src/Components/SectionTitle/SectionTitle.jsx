import './SectionTitle.css';
import title_img from '../../assets/theme_pattern.svg';

const SectionTitle = (props) => {
    return (
        <div className="section-title-wrap">
            <div className='section-title'>
                <h1>{props.title}</h1>
                <img src={title_img} alt="title_img" />
            </div>
        </div>
    )
}

export default SectionTitle
