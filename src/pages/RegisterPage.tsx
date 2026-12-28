
import { useState } from 'react'
import { useNavigate } from 'react-router'
import { post } from '../api/client'
import FormCard from '../components/FormCard'

const RegisterPage = () => {
    const [mensaje, setMensaje] = useState('')
    const [cargando, setCargando] = useState(false)
    const navigate = useNavigate()

    const registrar = async (valores: Record<string, string>) => {
        setMensaje('')

        if (valores.clave !== valores.confirmar) {
            setMensaje('Las contraseñas no coinciden')
            return
        }

        setCargando(true)
        const res = await post('/usuarios', {
            nombre: valores.nombre,
            apellido: valores.apellido,
            nombreUsuario: valores.nombreUsuario,
            clave: valores.clave,
        })
        setCargando(false)

        if (!res.success) {
            setMensaje(res.message)
            return
        }

        navigate('/login')
    }
    return (
        <div className="flex min-h-screen items-center justify-center bg-slate-100 px-4 py-8">

            <div className="w-full max-w-md space-y-6">

                <div className="text-center">
                    <h1 className="text-3xl font-bold text-slate-800">
                        Crear cuenta
                    </h1>
                    <p className="mt-2 text-sm text-slate-500">
                        Completa tus datos para registrarte
                    </p>
                </div>

                <FormCard
                    campos={[
                        { nombre: 'nombre', etiqueta: 'Nombre', type: 'text', placeholder: 'Luis' },
                        { nombre: 'apellido', etiqueta: 'Apellido', type: 'text', placeholder: 'Hernandez' },
                        { nombre: 'nombreUsuario', etiqueta: 'Nombre de usuario', type: 'text', placeholder: 'Luisito' },
                        { nombre: 'clave', etiqueta: 'Contraseña', type: 'password', placeholder: 'Ingresa tu contraseña' },
                        { nombre: 'confirmar', etiqueta: 'Repita su contraseña', type: 'password', placeholder: 'Confirma tu contraseña' },
                    ]}
                    textoBoton="Registrarse"
                    mensaje={mensaje}
                    cargando={cargando}
                    onSubmit={registrar}
                />

            </div>
        </div>
    )
}

export default RegisterPage
