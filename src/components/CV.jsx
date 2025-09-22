import { useState } from 'react';
import defaultPhoto from '../assets/default-photo.webp';

import Contacts from './Contacts';
import Header from './Header';
import Description from './Description';
import Experience from './Experience';
import Qualifications from './Qualifications';


function CV(){
    const [fullName, setFullName] = useState('John Brown');


    return(
        <div className='container'>
            <div className='left-section'>
                <img  src={defaultPhoto} alt="placeholder photo of a man" />

                <Contacts phoneNumber={"+370 60288266"} email={"biramantvydas@gmail.com"}/>
            </div>
            <div className='right-section'>
                <Header fullName={"Mantvydas Bira"} position={"Junior Programmer"}/>

                <Description text={"yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada ydayada yda yada yda yada yda yada yda yada yda yada yda yada yda yada yda yada "}/>

                <Experience companyName="Presta Rock" positionTitle="Junior Programmer" mainResponsabilities="Debugging code, creating small changes to applications, setting up new projects" dateFrom="2025-03" dateTo="2025-06"/>

                <Qualifications schoolName={"Kauno Technologiju Universitetas"} titleOfStudy={"Bachelor's of Computer Science"} dateOfStudy={"2025"} />
            </div>
        </div>
    );
}

export default CV;