import { useState } from 'react'
import taskIcon from '../assets/bx-task.svg'
import Register from '../components/auth/Register'
import SignIn from '../components/auth/SignIn'
import './css/LoginPage.css'
import Recover from '../components/auth/Recover'

const LoginPage = () => {

    const [isSignIn, setIsSignIn] = useState(true)
    const [isRegister, setIsRegister] = useState(false)
    const [isRecover, setIsRecover] = useState(false)

    const handleSignIn = () => {
        setIsSignIn(true)
        setIsRegister(false)
        setIsRecover(false)
    }

    const handleRegister = () => {
        setIsRegister(true)
        setIsSignIn(false)
        setIsRecover(false)
    }

    const handleRecover = () => {
        setIsRecover(true)
        setIsSignIn(false)
        setIsRegister(false)
    }

    return (
        <>
            <div className='app-container' >
                <div className='box-a' >
                    <img src={taskIcon} alt="task" />
                </div>
                <div className='box-b' >
                    {(isSignIn && !isRecover && !isRegister) && <SignIn handleRegister={handleRegister} handleRecover={handleRecover} />}
   
                    {(isRegister && !isRecover && !isSignIn) && <Register handleSignIn={handleSignIn} />}

                    {(isRecover && !isSignIn && !isRegister) && <Recover handleSignIn={handleSignIn} handleRegister={handleRegister} />}
                    
                </div>
            </div>
        </>
    )
}

export default LoginPage