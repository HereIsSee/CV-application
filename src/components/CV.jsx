import { useState } from 'react';
import defaultPhoto from '../assets/default-photo.webp';

import Contacts from './Contacts';
import Header from './Header';
import Description from './Description';
import Experience from './Experience';
import Qualifications from './Qualifications';


function CV(){
    const [contactsInfo, setContactsInfo] = useState({phoneNumber: "+37000000000", email: "test@gmail.com", isEditing: false});
    const [headerInfo, setHeaderInfo] = useState({fullName: "John Brown", position: "Junior Programmer", isEditing: false});
    const [descriptionInfo, setDescriptionInfo] = useState({text:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean eu tortor finibus, bibendum tortor nec, blandit erat. Phasellus sed condimentum sapien. Maecenas nibh odio, pharetra id enim at, molestie tempor velit.", isEditing: false});
    const [experienceInfo, setExperienceInfo] = useState({companyName: "Google", positionTitle: "Junior Programmer", mainResponsabilities: "Debugging code, creating small changes to applications, setting up new projects", dateFrom: "2025-03", dateTo:"2025-05", isEditing: false});
    const [qualificationsInfo, setQualificationsInfo] = useState({schoolName: "Kaunas University of Technology", titleOfStudy: "Bachelor's of Computer Science", dateOfStudy: "2025", isEditing: false})
    

    return(
        <div className='container'>
            <div className='left-section'>
                <img  src={defaultPhoto} alt="placeholder photo of a man" />

                <Contacts 
                    phoneNumber={contactsInfo.phoneNumber} 
                    email={contactsInfo.email} 
                    isEditing={contactsInfo.isEditing} 
                    handlePhone={(e)=> setContactsInfo({...contactsInfo, phoneNumber: e.target.value})}
                    handleEmail={(e)=> setContactsInfo({...contactsInfo, email: e.target.value})}
                    toggleEditing={(e)=> setContactsInfo({...contactsInfo, isEditing: !contactsInfo.isEditing})}
                />
            </div>
            <div className='right-section'>
                <Header 
                    fullName={headerInfo.fullName} 
                    position={headerInfo.position}
                    isEditing={headerInfo.isEditing}
                    handleFullName={(e)=> setHeaderInfo({...headerInfo, fullName: e.target.value})}
                    handlePosition={(e)=>setHeaderInfo({...headerInfo, position: e.target.value})}
                    toggleEditing={(e)=>setHeaderInfo({...headerInfo, isEditing: !headerInfo.isEditing})}
                />

                <Description 
                    text={descriptionInfo.text}
                    isEditing={descriptionInfo.isEditing}
                    handleText={(e)=> setDescriptionInfo({...descriptionInfo, text: e.target.value})}
                    toggleEditing={(e)=> setDescriptionInfo({...descriptionInfo, isEditing: !descriptionInfo.isEditing})}
                />

                <Experience 
                    companyName={experienceInfo.companyName} 
                    positionTitle={experienceInfo.positionTitle}
                    mainResponsabilities={experienceInfo.mainResponsabilities} 
                    dateFrom={experienceInfo.dateFrom} 
                    dateTo={experienceInfo.dateTo}
                    isEditing={experienceInfo.isEditing}
                    handleCompanyName={(e)=> setExperienceInfo({...experienceInfo, companyName: e.target.value})}
                    handlePositionTitle={(e)=> setExperienceInfo({...experienceInfo, positionTitle: e.target.value})}
                    handleMainResponsabilities={(e)=> setExperienceInfo({...experienceInfo, mainResponsabilities: e.target.value})}
                    handleDateFrom={(e)=> setExperienceInfo({...experienceInfo, dateFrom: e.target.value})}
                    handleDateTo={(e)=> setExperienceInfo({...experienceInfo, dateTo: e.target.value})}
                    toggleEditing={(e)=> setExperienceInfo({...experienceInfo, isEditing: !experienceInfo.isEditing})}
                />

                <Qualifications 
                    schoolName={qualificationsInfo.schoolName} 
                    titleOfStudy={qualificationsInfo.titleOfStudy} 
                    dateOfStudy={qualificationsInfo.dateOfStudy}
                    isEditing={qualificationsInfo.isEditing}
                    handleShoolName={(e)=> setQualificationsInfo({...qualificationsInfo, schoolName: e.target.value})}
                    handleTitleOfStudy={(e)=> setQualificationsInfo({...qualificationsInfo, titleOfStudy: e.target.value})}
                    handleDateOfStudy={(e)=> setQualificationsInfo({...qualificationsInfo, dateOfStudy: e.target.value})}
                    toggleEditing={(e)=> setQualificationsInfo({...qualificationsInfo, isEditing: !qualificationsInfo.isEditing})} 
                />
            </div>
        </div>
    );
}

export default CV;