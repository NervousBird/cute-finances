import { Outlet, Link, redirect, useNavigate } from "react-router"
import { useEffect } from "react"
import { onAuthStateChanged } from "firebase/auth"
import { isAuth } from "../../services/auth"
import fbAuth from "firebase/firebaseConfig"
import useAuth from "../../context/useauth"
import Nav from "./nav"
import "./styles.css"


export async function clientLoader() {
  //  NOTE: figure out wtf this is for (loading animation?)
  await new Promise((res) =>
    setTimeout(() => {
      res(undefined)
    }, 10),
  )
  const isLogged = await isAuth()
  if (!isLogged) {
    throw redirect("/")
  }
}

export default function Home() {
  const navigate = useNavigate()
  const { user, setUser } = useAuth()

  //  NOTE: can load all data here, maybe, and then pass it down through the context window?

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(fbAuth, (user) => {
      if (!user) {
        navigate("/")
      }
    })
    return () => unsubscribe()
  }, [navigate])

  return (
    <main className="home-container">
      <Nav user={user} />
      <Outlet context={{user}} />
    </main>
  )
}
