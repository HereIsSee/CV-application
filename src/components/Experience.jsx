function Experience({companyName, positionTitle, mainResponsabilities, dateFrom, dateTo}){
    return(
        <div className='experience'>
            <h2>Experience</h2>

            <div><b>Company Name</b></div>
            <div>{companyName}</div>

            <div><b>Position Title</b></div>
            <div>{positionTitle}</div>

            <div><b>Main Responsabilites</b></div>
            <div>{mainResponsabilities}</div>

            <div><b>Work time frame</b></div>
            <div>{dateFrom} - {dateTo}</div>
        </div>
    );
}

export default Experience;