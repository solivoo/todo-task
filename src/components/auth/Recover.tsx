import './css/Recover.css'
import { Button, TextBox } from 'devextreme-react'

interface IRecover {
    handleSignIn: () => void
    handleRegister: () => void
}

const Recover = ({ handleSignIn, handleRegister }: IRecover) => {

    return (
        <>
            
                <div className='recover-container' >
                    <div className='recover-container-content' >
                        <div className='recover-container-title' >
                            <p className='title-primary'>Todo Task</p>
                            <p className='title-secondary' >Recuperar contraseña</p>
                            <p className='title-tertiary' >Volver a <a href="#" className='title-tertiary-link' onClick={handleSignIn}>Sign In</a></p>
                        </div>
                        <div className='recover-container-select-box' >                           
                            
                            <TextBox
                                placeholder="Email"
                                width="100%"
                            />

                            <Button
                                text="Recuperar"
                                type="default"
                                width="100%"
                                height="50px"
                                
                            />

                        </div>
                    </div>

                    <div className='recover-container-register-link' >
                        <p className='recover-register-link-text'>No tienes una cuenta? <p className='recover-register-link-text-link' onClick={handleRegister}> Register</p></p>
                    </div>

                    <div className='recover-container-footer' >
                        <p className='recover-footer-text'>© 2025 Todo Task. Todos los derechos reservados | Sinfoec.</p>
                    </div>
                </div>
            
        </>
    )
}

export default Recover