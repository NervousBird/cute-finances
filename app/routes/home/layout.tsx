import { Link, useOutletContext } from "react-router"
import { useState } from "react"
import useAuth from "../../context/useauth";
import { padDate, changeDatesByMonth } from "../../utils/datecalculations"

const currentYear = new Date().getFullYear()
const currentMonth = new Date().getMonth()

const setDate = [
  `${currentYear}-${padDate(currentMonth+1)}-${padDate(new Date(currentYear, currentMonth+1).getDate())}`,
  `${currentYear}-${padDate(currentMonth+1)}-${padDate(new Date(currentYear, currentMonth+1, 0).getDate())}`,
]

export default function Layout() {
  // const { user, setUser } = useAuth(); // ignore the type warning for now
  const { user } = useOutletContext()

  return (
    <section>
      {user &&
        <h2>Welcome {user.displayName}</h2>
      }
      <div>
        <Link to="/home/finances">Finances</Link>
        <Link to="/home/summaries">Summaries</Link>
        <Link to="/home/user">User</Link>
      </div>
      <div>
        <h3>Testing area</h3>
        <p>I will test date grabbers etc here</p>
      </div>
    </section>
  )
}
