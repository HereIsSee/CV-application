import { useState } from 'react';
import defaultPhoto from '../assets/default-photo.webp';
function CV(){
    const [generalInformation, setGeneralInformation] = useState({name: "", email: "", phone: ""});
    const [educationalExperience, setEducationalExperience] = useState({shoolName: "", titleOfStudy: "", dateOfStudy: ""});
    const [practicalExperience, setPracticalExperience] = useState({companyName: "", positionTitle: "", mainResponsabilities:"", dateFrom: "", dateTo: ""});

    return(
        <div className='container'>
            <div className='left-section'>
                <img  src={defaultPhoto} alt="placeholder photo of a man" />

                <div className='contacts'>
                    <h1>Contacts</h1>
                    <div className='item'>
                        <div>Phone Number</div>
                        <div>+370 60288266</div>
                    </div>

                    <div className='item'>
                        <div>Email</div>
                        <div>biramantvydas@gmail.com</div>
                    </div>
                </div>
            </div>
            <div className='right-section'>
                <div className='header'>
                    <h1>Mantvydas Bira</h1>
                    <h2>Junior Programmer</h2>
                
                    <hr className='line'/>
                </div>

                <div className="description">
                    <h2>Description</h2>
                    <p>
                        yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada ydayada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada 
                    </p>
                </div>

                <div className='experience'>
                    <h2>Experience</h2>
                    <p>
                        yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada ydayada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada 
                    </p>
                </div>

                <div className="qualifications">
                    <h2>Qualifications</h2>
                    <p>
                        yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada ydayada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada 
                    </p>
                </div>
            </div>
        </div>
    );
}

export default CV;