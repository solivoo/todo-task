import './css/SignIn.css'
import { Button, CheckBox, TextBox, ValidationGroup, Validator } from 'devextreme-react'
import { Button as TextBoxButton } from 'devextreme-react/text-box'
import type { TextBoxTypes } from 'devextreme-react/text-box'
import type { ButtonTypes } from 'devextreme-react/button'
import type { ValidationGroupRef } from 'devextreme-react/validation-group'
import { RequiredRule } from 'devextreme-react/validator'
import { useMemo, useRef, useState } from 'react'

interface ISignIn {    
    handleRegister: () => void
    handleRecover: () => void
}

interface ISignInFormData {
    name: string
    contraseña: string
    recordar: boolean
}

const SignIn = ({ handleRegister, handleRecover }: ISignIn) => {
    
    const validationGroupRef = useRef<ValidationGroupRef>(null)
    const [passwordMode, setPasswordMode] = useState<TextBoxTypes.TextBoxType>('password');

    const [formData, setFormData] = useState<ISignInFormData>({
        name: '',
        contraseña: '',
        recordar: false
    })

    const handleSubmit = (e?: React.FormEvent) => {
        e?.preventDefault()
        
        const validationResult = validationGroupRef.current?.instance().validate();
        
        if (validationResult?.isValid) {
            console.log('Datos del formulario:', formData)
            // Aquí puedes agregar la lógica para enviar los datos al servidor
        } else {
            console.log('El formulario tiene errores de validación')
        }
    }

    const passwordButton = useMemo<ButtonTypes.Properties>(
        () => ({
          icon: passwordMode === 'text' ? 'eyeclose' : 'eyeopen',
          stylingMode: 'text',
          onClick: () => {
            setPasswordMode((prevPasswordMode) =>
              (prevPasswordMode === 'text' ? 'password' : 'text'));
          },
        }),
        [passwordMode],
      );


    return (
        <>
            <div className='sign-in-container' >
                <div className='sign-in-container-content' >
                    <div className='sign-in-container-title' >
                        <p className='title-primary'>Todo Task</p>
                        <p className='title-secondary'>Iniciar sesión</p>
                        <p className='title-tertiary'>No tienes una cuenta? <a href="#" className='title-tertiary-link' onClick={handleRegister}>Regístrarse</a></p>
                    </div>
                    <form onSubmit={handleSubmit} style={{ width: '100%' }}>
                        <ValidationGroup ref={validationGroupRef}>
                            <div className='sign-in-container-select-box' >
                                <TextBox
                                    labelMode='outside'                            
                                    label="Email:"
                                    placeholder="Ingrese un correo electrónico"
                                    width="100%"
                                    value={formData.name}
                                    onValueChanged={(e) => setFormData({ ...formData, name: e.value || '' })}
                                >
                                    <Validator>
                                        <RequiredRule message="El usuario es requerido" />
                                    </Validator>
                                </TextBox>

                                <TextBox
                                    labelMode='outside'                            
                                    label="Contraseña:"
                                    placeholder="Ingrese una contraseña"
                                    width="100%"
                                    mode={passwordMode}
                                    value={formData.contraseña}
                                    onValueChanged={(e) => setFormData({ ...formData, contraseña: e.value || '' })}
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
                                    text="Ingresar"
                                    type="default"
                                    width="100%"
                                    height="50px"
                                    useSubmitBehavior={true}
                                />

                                <div className='sign-in-container-forgot-password' >                            
                                        <CheckBox
                                            text="Recordar"
                                            value={formData.recordar}
                                            onValueChanged={(e) => setFormData({ ...formData, recordar: e.value || false })}
                                        />
                                    <p className='sign-in-forgot-password-text-secondary' onClick={handleRecover}>Olvidastes tu contraseña?</p>
                                </div>
                            </div>
                        </ValidationGroup>
                    </form>
                </div>

                <div className='sign-in-container-footer' >
                    <p className='sign-in-footer-text'>© 2025 Todo Task. Todos los derechos reservados | Sinfoec.</p>
                </div>
            </div>
        </>
    )
}

export default SignIn