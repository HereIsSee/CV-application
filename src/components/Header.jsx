function Header({fullName, position}){
    return(
        <div className='header'>
            <h1>{fullName}</h1>
            <h2>{position}</h2>
        
            <hr className='line'/>
        </div>
    );
}

export default Header;