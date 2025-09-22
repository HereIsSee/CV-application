function Header({fullName, position, isEditing, handleFullName, handlePosition, toggleEditing}){
    let fullNameElement, positionElement, buttonElement;
    
    if(isEditing){
        fullNameElement = <input type="text" value={fullName} onChange={handleFullName}/>;
        positionElement = <input type="text" value={position} onChange={handlePosition}/>
        buttonElement= buttonElement = <button type="button" onClick={toggleEditing}>Save</button> ;
    }else{
        fullNameElement = <h1>{fullName}</h1>;
        positionElement = <h2>{position}</h2>
        buttonElement= <button type="button" onClick={toggleEditing}>Edit</button> ;
    }

    return(
        <div className='header'>
            {fullNameElement}
            {positionElement}
            {buttonElement}

            <hr className='line'/>
        </div>
    );
}

export default Header;