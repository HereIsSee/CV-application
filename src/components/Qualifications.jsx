function Qualifications({schoolName, titleOfStudy, dateOfStudy, isEditing, handleShoolName,
    handleTitleOfStudy, handleDateOfStudy, toggleEditing}) {
    let schoolNameElement, titleOfStudyElement, dateOfStudyElement, buttonElement;

    if(isEditing){
        schoolNameElement = <input type="text" value={schoolName} onChange={handleShoolName}/>;
        titleOfStudyElement = <input type="text" value={titleOfStudy} onChange={handleTitleOfStudy}/>;
        dateOfStudyElement = <input type="text" value={dateOfStudy} onChange={handleDateOfStudy}/>;
        buttonElement = <button type="button" onClick={toggleEditing}>Save</button>;
    } else{
        schoolNameElement = <div>{schoolName}</div>; 
        titleOfStudyElement = <div>{titleOfStudy}</div>;
        dateOfStudyElement = <div>{dateOfStudy}</div>;
        buttonElement = <button type="button" onClick={toggleEditing}>Edit</button>;
    }
    
    return(
        <div className="qualifications">
            <h2>Qualifications</h2>

            <div><b>School Name</b></div>
            {schoolNameElement}

            <div><b>Title of Study</b></div>
            {titleOfStudyElement}

            <div><b>Date of Study</b></div>
            {dateOfStudyElement}

            {buttonElement}
        </div>
    );
}

export default Qualifications;