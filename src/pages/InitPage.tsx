import { useNavigate } from "react-router"

const InitPage = () => {
    const navigate =useNavigate()
  return (
    <div>
      <button onClick={() => navigate("/register")}>Register</button>
    </div>
  )
}

export default InitPage
