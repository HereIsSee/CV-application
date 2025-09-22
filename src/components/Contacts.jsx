function Contacts({phoneNumber, email}){

    return(
        <div className='contacts'>
            <h1>Contacts</h1>
            <div className='item'>
                <div>Phone Number</div>
                <div>{phoneNumber}</div>
            </div>

            <div className='item'>
                <div>Email</div>
                <div>{email}</div>
            </div>
        </div>
    );
}

export default Contacts;