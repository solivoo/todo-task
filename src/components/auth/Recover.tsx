import { RequiredRule } from 'devextreme-react/cjs/data-grid'
import './css/Recover.css'
import { Button, TextBox, ValidationGroup, Validator } from 'devextreme-react'
import { useRef, useState } from 'react'
import type { ValidationGroupRef } from 'devextreme-react/cjs/validation-group'
import notify from 'devextreme/ui/notify'

interface IRecover {
    handleSignIn: () => void
    handleRegister: () => void
}

interface IRecoverFormData {
    email: string
}

const Recover = ({ handleSignIn, handleRegister }: IRecover) => {

    const [formData, setFormData] = useState<IRecoverFormData>({ email: '' })

    const validationGroupRef = useRef<ValidationGroupRef>(null)

    const handleRecover = () => {
        const validationResult = validationGroupRef.current?.instance().validate()
        if (validationResult?.isValid === false) {
            notify('Por favor completa todos los campos correctamente', 'warning', 3000)
            return
        }
    }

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
                        <ValidationGroup ref={validationGroupRef}>
                            <TextBox
                                placeholder="Email"
                                width="100%"
                                onValueChanged={(e) => setFormData({ ...formData, email: e.value })}
                            >
                                <Validator>
                                    <RequiredRule message="El email es requerido" /></Validator>
                            </TextBox>
                            
                            <Button
                                text="Recuperar"
                                type="default"
                                width="100%"
                                height="50px"
                                onClick={handleRecover}
                            />
                        </ValidationGroup>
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