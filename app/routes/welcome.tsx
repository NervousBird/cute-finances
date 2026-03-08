import type { Route } from "./+types/welcome";
import type { User } from "~/types/user"
import { Link } from "react-router";
import { useEffect } from "react"
import SignUp from "../components/signup";
import SignIn from "../components/signin";
import Logout from "~/components/logout";
import useAuth from "../context/useauth"
import { getUserSettings, addUserSettings, updateUserSettings } from "firebase/firebaseCalls";
import { updateSettings, userSettings } from "~/utils/usersettings"
import "../components/styles.css"

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Finance App" },
    { name: "description", content: "Learning React from scratch" },
  ];
}

//  NOTE: load session storage or something for user data??

export default function Welcome() {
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
    <main className="welcome-container">
      <h1>Cute Finances</h1>
      {!user &&
        <div>
          <SignIn />
          <SignUp />
        </div>
      }
      {user &&
        <div className="welcome-home-logout">
          <h2>Welcome {user.displayName}</h2>
          <Logout />
          <Link to="/home">Home</Link>
        </div>
      }
    </main>
  );
}
