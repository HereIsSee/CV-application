function Qualifications({schoolName, titleOfStudy, dateOfStudy}) {
    return(
        <div className="qualifications">
            <h2>Qualifications</h2>

            <div><b>School Name</b></div>
            <div>{schoolName}</div>

            <div><b>Title of Study</b></div>
            <div>{titleOfStudy}</div>

            <div><b>Date of Study</b></div>
            <div>{dateOfStudy}</div>
        </div>
    );
}

export default Qualifications;