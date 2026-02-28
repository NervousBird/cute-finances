import { signInWithEmailAndPassword } from "firebase/auth"
import { fbAuth } from "firebase/firebaseConfig"
import { useState } from "react"
import { useNavigate } from "react-router"


export default function SignIn() {
  const navigate = useNavigate()
  const auth = fbAuth
  const [loginInfo, setLoginInfo] = useState({ email: "", password: ""})
  const [loginErrors, setLoginErrors] = useState({ code: "", message: "" })
  const [user, setUser] = useState({ name: "", email: "", uid: "" })

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = event.target
    setLoginInfo((prev) => ({...prev, [name]: value}))
  }

  function handleLogin(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    const { email, password } = loginInfo
    signInWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        const user = userCredential.user
        setUser({ name: user.displayName || "", email: user.email || "", uid: user.uid })
        navigate("/home")
      })
      .catch((error) => {
        const errorCode = error.code
        const errorMessage = error.message
        //  NOTE: remove superfluous text from code and message
        setLoginErrors({ code: errorCode, message: errorMessage })
      })
    setLoginInfo({ email: "", password: ""})
  }

  return (
    <div>
      <h2>SignIn</h2>
      <p>{user.name}</p>
      <p>{user.email}</p>
      <p>{user.uid}</p>
      <p>{loginErrors.code}</p>
      <p>{loginErrors.message}</p>

      <form onSubmit={handleLogin}>
        <label htmlFor="signin-email">Email:</label>
        <input id="signin-email" name="email" value={loginInfo.email} type="email" onChange={handleChange} />
        <label htmlFor="signin-password">Password:</label>
        <input id="signin-password" name="password" value={loginInfo.password} type="password" onChange={handleChange}/>
        <button type="submit">Login</button>
      </form>
    </div>
  )
}
