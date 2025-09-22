function Description({text, isEditing, handleText, toggleEditing}){
    let textElement, buttonElement;
    
    if(isEditing){
        textElement = <textarea rows="3" cols="70"value={text} onChange={handleText}/>;
        buttonElement = <button type="button" onClick={toggleEditing}>Save</button>;
    } else{
        textElement = <p>{text}</p>;
        buttonElement = <button type="button" onClick={toggleEditing}>Edit</button>;
    }
    
    return(
        <div className="description">
            <h2>Description</h2>
            {textElement}
            {buttonElement}
        </div>
    );
}

export default Description;