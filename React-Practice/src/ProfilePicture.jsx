
function ProfilePIcture(params) {
    const imgUrl = './src/assets/Profile-Photo.png'

    const handleClick = (e) => e.target.style.display = "none";
    
    return(
        <img onClick={(e) => handleClick(e)} src={imgUrl} alt="Profile Photo" />
    );
}

export default ProfilePIcture