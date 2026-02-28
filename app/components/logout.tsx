import { useNavigate } from "react-router"
import useAuth from "../context/useauth"
import { fbAuth } from "firebase/firebaseConfig"

export default function Logout() {
  const navigate = useNavigate()
  const { user, setUser } = useAuth()

  const handleLogout = async () => {
    try {
      await fbAuth.signOut()
      setUser(null)
      navigate("/")
    } catch(error) {
      console.error("Error logging out: ", error)
    }
  }

  if(!user) {
    return <></>
  }

  return (
  <button onClick={handleLogout}>Logout</button>
  )
}
