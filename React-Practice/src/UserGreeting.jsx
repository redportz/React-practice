
function UserGreeting({isLoggedIn= false, username = "Guest"}) {
    
    const welcomeMsg = <h2 className="welcome-msg"> Welcome {username}!</h2>
    const loginPrompt =  <h2 className="login-prompt"> You need to log in!</h2>

    return(isLoggedIn ? welcomeMsg : loginPrompt);
}

export default UserGreeting