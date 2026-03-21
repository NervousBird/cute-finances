import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth"
import { fbAuth } from "firebase/firebaseConfig"
import { useState } from "react"
import { useNavigate } from "react-router"
import "./styles.css"

export default function SignUp() {
  const navigate = useNavigate()
  const auth = fbAuth
  const [loginInfo, setLoginInfo] = useState({ name: "", email1: "", email2: "", password1: "", password2: "" })
  const [loginErrors, setLoginErrors] = useState({ code: "", message: "" })
  const [user, setUser] = useState({ name: "", email: "", uid: "" })

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = event.target
    setLoginInfo((prev) => ({...prev, [name]: value}))
  }

  function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    const { name, email1, email2, password1, password2 } = loginInfo

    if(name === "") {
      setLoginErrors((prev) => ({...prev, message: "Need a display name."}))
    }

    if(email1 !== email2) {
      setLoginErrors((prev) => ({...prev, message: "Emails must match."}))
      return
    }

    if(password1 !== password2) {
      setLoginErrors((prev) => ({...prev, message: "Passwords must match."}))
      return
    }

    createUserWithEmailAndPassword(auth, email1, password2)
      .then((userCredential) => {
        const user = userCredential.user
        console.log(user)
        setUser({ name: user.displayName || "", email: user.email || "", uid: user.uid })
        addUserDisplayName()
        navigate("/home")
      })
      .catch((error) => {
        const errorCode = error.code
        const errorMessage = error.message
        //  NOTE: remove superfluous text from code and message
        setLoginErrors({ code: errorCode, message: errorMessage })
      })
    setLoginInfo({ name: "", email1: "", email2: "", password1: "", password2: "" })
    setLoginErrors({ code: "", message: "" })
  }

  function addUserDisplayName() {
    if(auth.currentUser) {
      updateProfile(auth.currentUser, {
        displayName: loginInfo.name
      }).then(() => {
          console.log("user name updated")
        }).catch((error) => {
          const errorCode = error.code
          const errorMessage = error.message
          //  NOTE: remove superfluous text from code and message
          setLoginErrors({ code: errorCode, message: errorMessage })
        })
    }
  }

  return (
    <section className="signup-container">
      <h2>SignUp</h2>
      <form className="signup-form" onSubmit={handleSubmit}>
        <label htmlFor="signup-username">Display Name:</label>
        <input id="signup-username" name="name" value={loginInfo.name} onChange={handleChange} />
        <div className="input-container">
          <label htmlFor="email1">Email:</label>
          <label htmlFor="email2">Email:</label>
          <input name="email1" value={loginInfo.email1} type="email" onChange={handleChange} />
          <input name="email2" value={loginInfo.email2} type="email" onChange={handleChange} />
        </div>
        <div className="input-container">
          <label htmlFor="password1">Password:</label>
          <label htmlFor="password2">Password:</label>
          <input name="password1" value={loginInfo.password1} type="password" onChange={handleChange}/>
          <input name="password2" value={loginInfo.password2} type="password" onChange={handleChange}/>
        </div>
        <button type="submit">Sign Up</button>
      </form>
    </section>
  )
}
