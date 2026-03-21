import { Link } from "react-router"
import { useEffect } from "react"
import Logout from "~/components/logout"
import useAuth from "~/context/useauth"
import { getUserSettings, addUserSettings, updateUserSettings } from "firebase/firebaseCalls";
import { updateSettings, userSettings } from "~/utils/usersettings"
import "./styles.css"

//  TODO: Fix this fucking type bs
type AuthUser = {
  user: {
    displayName: string
    email: string
    uid: string
  }
}

export default function Nav() {
  const { user }: AuthUser = useAuth()

  async function getSettings() {
    const settings = await getUserSettings(user.uid)
    if(Object.keys(settings).length !== 0) {
      updateSettings(settings)
      updateUserSettings(user.uid, settings.id, settings)
    } else {
      const id = await addUserSettings(user.uid, userSettings)
      updateSettings(settings)
    }
  }

  useEffect(() => {
    if(user) {
      console.log(user)
      getSettings()
    }
  }, [user])

  return (
    <nav>
      <div className="nav-favicon-container">
        <img src="/public/pigeon_01.png" />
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
