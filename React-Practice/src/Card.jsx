import profilePic from './assets/Profile-Photo.png'
function Card() {
    
    return(
        <div className="card">
            <img className='cardImg' src={profilePic} alt="Profile Picture" />
            <h2 className='cardTitle'>Eric Zabala</h2>
            <p className='cardText'>Im working getting my first job and I love playing Old School Runescape</p>
        </div>
    );
}

export default Card