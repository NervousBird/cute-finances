import { Outlet, Link, redirect, useNavigate } from "react-router"
import { useEffect, useState } from "react"
import { onAuthStateChanged } from "firebase/auth"
import { isAuth } from "../../services/auth"
import { fbAuth } from "firebase/firebaseConfig"
import useAuth from "../../context/useauth"
import { padDate, changeDatesByMonth } from "../../utils/datecalculations"
import { getUserIncomes, addIncome } from "firebase/firebaseCalls"
import type { IncomeObject } from "../../types/finances"
import Nav from "./nav"
import "./styles.css"

const currentYear = new Date().getFullYear()
const currentMonth = new Date().getMonth()

const setDate = [
  `${currentYear}-${padDate(currentMonth+1)}-${padDate(new Date(currentYear, currentMonth+1).getDate())}`,
  `${currentYear}-${padDate(currentMonth+1)}-${padDate(new Date(currentYear, currentMonth+1, 0).getDate())}`,
]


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
  const [incomes, setIncomes] = useState<IncomeObject[] | null>(null)

  const [dateRange, setDateRange] = useState({ startDate: setDate[0], endDate: setDate[1] })
  const [cycleType, setCycleType] = useState('monthly')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setDateRange((prev) => ({...prev, [name]: value}))
  }

  const handleChangeMonth = (e: React.MouseEvent<HTMLButtonElement>) => {
    const { name: direction } = e.target as HTMLButtonElement
    const newDates = changeDatesByMonth(direction, dateRange, cycleType)
    setDateRange(newDates)
  }

  const loadData = async () => {
    if(user) {
      const getData = async () => {
        const result = await getUserIncomes(user.uid) as IncomeObject[]
        setIncomes(result)
        console.log(result)
      }
      getData()
    }
  }

  useEffect(() => {
    loadData()
  }, [user])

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

      <button onClick={handleChangeMonth} name="back">Button 1</button>
      <input
        type='date'
        id='startDate'
        name='startDate'
        value={dateRange.startDate}
        onChange={handleChange}
      />
      <input
        type='date'
        id='endDate'
        name='endDate'
        min={dateRange.startDate}
        value={dateRange.endDate}
        onChange={handleChange}
      />
      <button onClick={handleChangeMonth} name="forward">Button 2</button>

      <Outlet context={{user, incomes}} />
    </main>
  )
}
