import { useRef, useState, useMemo } from 'react'
import useAuth from '../../hooks/auth'
import './css/Register.css'
import { Button, Form, TextBox, ValidationGroup, Validator } from 'devextreme-react'
import { Button as TextBoxButton } from 'devextreme-react/text-box'
import type { TextBoxTypes } from 'devextreme-react/text-box'
import type { ButtonTypes } from 'devextreme-react/button'
import type { ValidationGroupRef } from 'devextreme-react/validation-group'
import { RequiredRule, EmailRule } from 'devextreme-react/validator'
import notify from 'devextreme/ui/notify'
import SignIn from './SignIn'

interface IRegister {
    handleSignIn: () => void
}

interface IRegisterFormData {
    name: string
    email: string
    password: string
}

const Register = ({ handleSignIn }: IRegister) => {

    const validationGroupRef = useRef<ValidationGroupRef>(null)
    const { registerService } = useAuth()
    const [passwordMode, setPasswordMode] = useState<TextBoxTypes.TextBoxType>('password')
    const [isLoading, setIsLoading] = useState(false)
    
    const [formData, setFormData] = useState<IRegisterFormData>({ 
        name: '', 
        email: '', 
        password: ''        
    })

    const passwordButton = useMemo<ButtonTypes.Properties>(
        () => ({
            icon: passwordMode === 'text' ? 'eyeclose' : 'eyeopen',
            stylingMode: 'text',
            onClick: () => {
                setPasswordMode((prevPasswordMode) =>
                    (prevPasswordMode === 'text' ? 'password' : 'text')
                )
            },
        }),
        [passwordMode],
    )

    const handleRegister = async () => {
       
        const validationResult = validationGroupRef.current?.instance().validate()
        
        if (validationResult?.isValid === false) {
            notify('Por favor completa todos los campos correctamente', 'warning', 3000)
            return
        }

        setIsLoading(true)
        try {
            const response = await registerService({ 
                name: formData.name, 
                email: formData.email, 
                password: formData.password 
            })
            
            // Mostrar el mensaje específico del backend
            const message = response?.message
            notify(message, 'success', 5000)
            console.log('Respuesta del registro:', response)
            
            // Limpiar formulario y redirigir al login
            setFormData({ name: '', email: '', password: '' })
            setTimeout(() => handleSignIn(), 3000)
            
        } catch (error) {
            console.error('Error en registro:', error)
            notify('Error al registrar usuario. Intenta nuevamente', 'error', 3000)
        } finally {
            setIsLoading(false)
        }
    }


    return (
        <>
            <div className='sign-in-container' >
                <div className='sign-in-container-content' >
                    <div className='sign-in-container-title' >
                        <p className='title-primary'>Todo Task</p>
                        <p className='title-secondary'>Registro</p>
                        <p className='title-tertiary'>Ya tienes una cuenta? <a href="#" className='title-tertiary-link' onClick={handleSignIn}>Iniciar sesión</a></p>
                    </div>
                    
                        <ValidationGroup ref={validationGroupRef}>
                            <div className='sign-in-container-select-box' >
                                <TextBox
                                    labelMode='outside'
                                    label="Nombre:"
                                    placeholder="Ingrese su nombre de usuario"
                                    width="100%"
                                    value={formData.name}
                                    onValueChanged={(e) => setFormData({ ...formData, name: e.value || '' })} 
                                >
                                    <Validator>
                                        <RequiredRule message="El nombre de usuario es requerido" />                                        
                                    </Validator>
                                </TextBox>                                
                                
                                <TextBox
                                    labelMode='outside'
                                    label="Email:"
                                    placeholder="Ingrese su correo electrónico"
                                    width="100%"
                                    value={formData.email}
                                    onValueChanged={(e) => setFormData({ ...formData, email: e.value })}
                                >
                                    <Validator>
                                        <RequiredRule message="El email es requerido" />
                                        <EmailRule message="El email no es válido" type="email"/>                                   
                                    </Validator>
                                </TextBox>

                                <TextBox
                                    labelMode='outside'
                                    label="Contraseña:"
                                    placeholder="Ingrese una contraseña"
                                    width="100%"
                                    mode={passwordMode}
                                    value={formData.password}
                                    onValueChanged={(e) => setFormData({ ...formData, password: e.value || '' })}
                                >
                                    <TextBoxButton
                                        name="password"
                                        location="after"
                                        options={passwordButton}
                                    />
                                    <Validator>
                                        <RequiredRule message="La contraseña es requerida" />
                                    </Validator>
                                </TextBox>
                                
                                <Button
                                    text="Registrarse"
                                    type="default"
                                    width="100%"
                                    height="50px"                                    
                                    disabled={isLoading}                                    
                                    onClick={handleRegister}
                                />

                            </div>
                        </ValidationGroup>
                    
                </div>

                <div className='register-container-footer' >
                    <p className='register-footer-text'>© 2025 Todo Task. Todos los derechos reservados | Sinfoec.</p>
                </div>
            </div>
        </>
    )
}

export default Register