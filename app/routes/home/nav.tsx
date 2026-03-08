import { Link } from "react-router"
import { useEffect } from "react"
import Logout from "~/components/logout"
import useAuth from "~/context/useauth"
import { getUserSettings, addUserSettings, updateUserSettings } from "firebase/firebaseCalls";
import { updateSettings, userSettings } from "~/utils/usersettings"
import "./styles.css"

export default function Nav() {
  const { user } = useAuth()

  async function getSettings() {
    const settings = await getUserSettings(user.uid)
    console.log(settings)
    if(Object.keys(settings).length !== 0) {
      updateSettings(settings)
      updateUserSettings(user.uid, settings.id, settings)
      console.log(userSettings)
    } else {
      console.log("create user settings")
      const id = await addUserSettings(user.uid, userSettings)
      updateSettings(settings)
      console.log(userSettings)
    }
  }

  useEffect(() => {
    console.log("user", user)
    if(user) {
      getSettings()
    }
  }, [user])

  return (
    <nav>
      <div className="nav-favicon-container">
        <Link to="/">Welcome Page</Link>
      </div>
      <div className="nav-links-container">
        <Link to="/home">Home</Link>
        <Link to="/home/finances">Finances</Link>
        <Link to="/home/summaries">Summaries</Link>
        <Link to="/home/user">User</Link>
      </div>
      <div className="nav-user-container">
        {user && <Link to="/home/user">Welcome {user.displayName}</Link>}
        <Logout />
      </div>
    </nav>
  )
}
