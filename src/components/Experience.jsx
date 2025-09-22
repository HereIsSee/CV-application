function Experience({companyName, positionTitle, mainResponsabilities, dateFrom, dateTo, 
    isEditing, handleCompanyName, handlePositionTitle, handleMainResponsabilities, 
    handleDateFrom, handleDateTo, toggleEditing}){
    let companyNameElement, positionTitleElement, mainResponsabilitiesElement, 
        dateElement, buttonElement;

    if(isEditing){
        companyNameElement = <input type="text" value={companyName} onChange={handleCompanyName}/>;
        positionTitleElement = <input type="text" value={positionTitle} onChange={handlePositionTitle}/>;
        mainResponsabilitiesElement = <input type="text" value={mainResponsabilities} onChange={handleMainResponsabilities}/>;
        dateElement = (
            <div>
                <input type="text" value={dateFrom} onChange={handleDateFrom}/>
                <input type="text" value={dateTo} onChange={handleDateTo}/>
            </div>
        );
        buttonElement = <button type="button" onClick={toggleEditing}>Save</button>;
    } else{
        companyNameElement = <div>{companyName}</div>;
        positionTitleElement = <div>{positionTitle}</div>;
        mainResponsabilitiesElement = <div>{mainResponsabilities}</div>;
        dateElement = <div>{dateFrom} - {dateTo}</div>;
        buttonElement = <button type="button" onClick={toggleEditing}>Edit</button>;
    }
    
    return(
        <div className='experience'>
            <h2>Experience</h2>

            <div><b>Company Name</b></div>
            {companyNameElement}

            <div><b>Position Title</b></div>
            {positionTitleElement}

            <div><b>Main Responsabilites</b></div>
            {mainResponsabilitiesElement}

            <div><b>Work time frame</b></div>
            {dateElement}

            {buttonElement}
        </div>
    );
}

export default Experience;