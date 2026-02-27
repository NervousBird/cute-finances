import { Link } from "react-router"
import { useState } from "react"
import useAuth from "../../context/useauth";
import { padDate, changeDatesByMonth } from "../../utils/datecalculations"

import { getIncome, getIncomes, getUserIncomes, addIncome, uploadIncome } from "firebase/firebaseConfig"

const currentYear = new Date().getFullYear()
const currentMonth = new Date().getMonth()

const setDate = [
  `${currentYear}-${padDate(currentMonth+1)}-${padDate(new Date(currentYear, currentMonth+1).getDate())}`,
  `${currentYear}-${padDate(currentMonth+1)}-${padDate(new Date(currentYear, currentMonth+1, 0).getDate())}`,
]

export default function Layout() {
  const { user, setUser } = useAuth(); // ignore the type warning for now
  const [dateRange, setDateRange] = useState({ startDate: setDate[0], endDate: setDate[1] })
  const [cycleType, setCycleType] = useState('monthly')

  const [data, setData] = useState({ name: "", amount: 0, date: 0 })

  const createData = async () => {
    await addIncome(user.uid)
  }

  const loadData = async () => {

    const getData = async () => {
      const result = await getUserIncomes(user.uid)
      console.log(result)
    }

    getData()
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setDateRange((prev) => ({...prev, [name]: value}))
  }

  const handleChangeMonth = (e: React.MouseEvent<HTMLButtonElement>) => {
    const { name: direction } = e.target as HTMLButtonElement
    const newDates = changeDatesByMonth(direction, dateRange, cycleType)
    setDateRange(newDates)
  }

  return (
    <section>
      {user &&
        <h2>Welcome {user.displayName}</h2>
      }
      <p>{data.name}</p>
      <p>{data.amount}</p>
      <p>{data.date}</p>
      <button onClick={createData}>Create</button>
      <button onClick={loadData}>Load</button>
      <div>
        <Link to="/home/finances">Finances</Link>
        <Link to="/home/summaries">Summaries</Link>
        <Link to="/home/user">User</Link>
      </div>
      <div>
        <h3>Testing area</h3>
        <p>I will test date grabbers etc here</p>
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
      </div>
    </section>
  )
}
