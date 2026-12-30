import { useState } from "react"
import { useNavigate } from "react-router"
import { post } from "../api/client"
import FormCard from "../components/FormCard"

const LoginPage = () => {
  const [mensaje, setMensaje] = useState("")
  const [cargando, setCargando] = useState(false)

  const navigate = useNavigate()

  const login = async (valores: Record<string, string>) => {
    setMensaje("")

    setCargando(true)

    const res = await post("/auth/login", {
      nombreUsuario: valores.nombreUsuario,
      clave: valores.clave,
    })

    setCargando(false)
    if (!res.success) {
      setMensaje(res.message)
      return
    }

    alert("Inicio de sesion exitoso")

    navigate("/saving")
  }
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 px-4 py-8">
      <FormCard
        campos={[
          { nombre: "nombreUsuario", etiqueta: "Nombre de usuario", type: "text", placeholder: "Luisito" },
          { nombre: "clave", etiqueta: "Contraseña", type: "password", placeholder: "Ingresa tu contraseña" },
        ]}
        textoBoton="Iniciar sesion"
        mensaje={mensaje}
        cargando={cargando}
        onSubmit={login} />
    </div>
  )
}

export default LoginPage
