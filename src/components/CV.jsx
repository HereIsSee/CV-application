import { useState } from 'react';
import defaultPhoto from '../assets/default-photo.webp';
function CV(){
    const [generalInformation, setGeneralInformation] = useState({name: "", email: "", phone: ""});
    const [educationalExperience, setEducationalExperience] = useState({shoolName: "", titleOfStudy: "", dateOfStudy: ""});
    const [practicalExperience, setPracticalExperience] = useState({companyName: "", positionTitle: "", mainResponsabilities:"", dateFrom: "", dateTo: ""});

    return(
        <div className='CV'>
            <div className='left-section'>
                <img  src={defaultPhoto} alt="placeholder photo of a man" />
            </div>
            <div className='right-section'>
                <div className='header'>

                </div>

                <div className="description">

                </div>

                <div className='experience'>

                </div>

                <div className="qualifications">

                </div>
            </div>
        </div>
    );
}

export default CV;