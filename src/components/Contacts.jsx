function Contacts({phoneNumber, email, isEditing, handlePhone, handleEmail, toggleEditing}){
    let phoneNumberElement, emailElement, buttonElement;

    if(isEditing){
        phoneNumberElement = <input type="text" value={phoneNumber} onChange={handlePhone}/>;
        emailElement = <input type="text" value={email} onChange={handleEmail}/>;
        buttonElement = <button type="button" onClick={toggleEditing}>Save</button> 
    }else{
        phoneNumberElement = <div>{phoneNumber}</div>;
        emailElement = <div>{email}</div>;
        buttonElement = <button type="button" onClick={toggleEditing}>Edit</button>
    }

    return(
        <form className='contacts'>
            <h1>Contacts</h1>
            <div className='item'>
                <div>Phone Number</div>
                {phoneNumberElement}
                
            </div>

            <div className='item'>
                <div>Email</div>
                {emailElement}
            </div>

            {buttonElement}
        </form>
    );
}

export default Contacts;