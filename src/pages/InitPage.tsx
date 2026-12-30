import { useNavigate } from "react-router"

const InitPage = () => {
    const navigate =useNavigate()
  return (
    <div className="flex flex-col">
      <button onClick={() => navigate("/register")}>Register</button>
      <button onClick={() => navigate("/login")}>Iniciar sesion</button>
    </div>
  )
}

export default InitPage
