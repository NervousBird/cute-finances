import { Outlet, Link, redirect, useNavigate } from "react-router"
import { useEffect, useState, useMemo } from "react"
import { onAuthStateChanged } from "firebase/auth"
import { isAuth } from "../../services/auth"
import { fbAuth } from "firebase/firebaseConfig"
import useAuth from "../../context/useauth"
import { padDate, changeDatesByMonth, isDateBetween, getMonthAsWord } from "../../utils/datecalculations"
import { getUserFinances, addFinance, getUserFinance } from "firebase/firebaseCalls"
import type { FinanceObject, Finance } from "~/types/finances"
import type { User } from "~/types/user"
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
  const [dateRange, setDateRange] = useState({ startDate: setDate[0], endDate: setDate[1] })
  const [cycleType, setCycleType] = useState('monthly')
  const [month, setMonth] = useState(getMonthAsWord(dateRange))

  const [incomes, setIncomes] = useState<FinanceObject[]>()
  const [expenses, setExpenses] = useState<FinanceObject[]>()
  const [savings, setSavings] = useState<FinanceObject[]>()
  const [transactions, setTransactions] = useState<FinanceObject[]>()

  useEffect(() => {
    async function loadData() {
      if(user) {
        const incomes = await getUserFinances(user.uid, "incomes") as FinanceObject[]
        const expenses = await getUserFinances(user.uid, "expenses") as FinanceObject[]
        const savings = await getUserFinances(user.uid, "savings") as FinanceObject[]
        const transactions = await getUserFinances(user.uid, "transactions") as FinanceObject[]

        if(incomes && expenses && savings && transactions) {
          setIncomes(incomes)
          setExpenses(expenses)
          setSavings(savings)
          setTransactions(transactions)
        }
      }
    }
    loadData()
    setMonth(getMonthAsWord(dateRange))
  }, [user, dateRange])

  function handleDataLoading(type: string, finance: Finance) {
    switch(type) {
      case "incomes":
        console.log("handle data loading", type)
        // fix this to load only the needed data?
        loadFinanceItem(finance, "incomes")
        // loadFinanceItems()
        loadTransaction()
        break
      case "expenses":
        console.log("handle data loading", type)
        loadFinanceItem(finance, "expenses")
        // loadExpense()
        loadTransaction()
        break
      case "savings":
        console.log("handle data loading", type)
        loadFinanceItem(finance, "savings")
        // loadSaving()
        loadTransaction()
        break
      case "transactions":
        loadIncomes()
        loadExpense()
        loadSaving()
        loadTransaction()
        break
    }
  }

  // Try this to trigger a reload??
  function updateDate(type: string) {
    switch(type) {
      case "incomes":
        loadIncomes()
        break
      case "expenses":
        loadExpense()
        break
      case "savings":
        loadSaving()
        break
    }
  }

  async function loadFinanceItem(finance: FinanceObject, type: string) {
    let financeItem: Finance
    let newFinances: FinanceObject[]

    switch(type) {
      case "incomes":
        financeItem = await getUserFinance(user.uid, "incomes", finance.uid) as Finance
        if(incomes) {
          newFinances = incomes.map((item) => {
            if(item.uid === finance.uid) {
              return financeItem 
            } else {
              return item
            }
          })
          setIncomes((prev) => newFinances)
          break
        }
      case "expenses":
        financeItem = await getUserFinance(user.uid, "expenses", finance.uid) as Finance
        if(expenses) {
          newFinances = expenses.map((item) => {
            if(item.uid === finance.uid) {
              return financeItem 
            } else {
              return item
            }
          })
          setExpenses((prev) => newFinances)
          break
        }
      case "savings":
        financeItem = await getUserFinance(user.uid, "savings", finance.uid) as Finance
        setSavings((prev) => prev.map((item) => {
          if(item.uid === finance.uid) {
            return financeItem 
          } else {
            return item
          }
        }))
        // setSavings((prev) => newFinances)
        break
      default:
        console.log("Type error on loading finance")
        break
    }
  }

  async function loadIncomes() {
    const incomes = await getUserFinances(user.uid, "incomes") as FinanceObject[]
    if(incomes) {
      setIncomes(incomes)
    }
  }

  async function loadExpense() {
    const expenses = await getUserFinances(user.uid, "expenses") as FinanceObject[]
    if(expenses) {
      setExpenses(expenses)
    }
  }

  async function loadSaving() {
    const savings = await getUserFinances(user.uid, "savings") as FinanceObject[]
    if(savings) {
      setSavings(savings)
    }
  }

  async function loadTransaction() {
    const transactions = await getUserFinances(user.uid, "transactions") as FinanceObject[]
    if(transactions) {
      setTransactions(transactions)
    }
  }

  const incomesData = useMemo((): FinanceObject[] => {
    if(incomes) {
      console.log("Memo Incomes Loaded")
      return incomes
    }
    return [] as FinanceObject[]
  }, [incomes])

  const expensesData = useMemo((): FinanceObject[] => {
    if(expenses) {
      console.log("Memo Expenses Loaded")
      return expenses
    }
    return [] as FinanceObject[]
  }, [expenses])

  const savingsData = useMemo((): FinanceObject[] => {
    if(savings) {
      console.log("Memo Savings Loaded")
      return savings
    }
    return [] as FinanceObject[]
  }, [savings])

  const transactionsData = useMemo((): FinanceObject[] => {
    if(transactions) {
      return transactions
    }
    return [] as FinanceObject[]
  }, [transactions])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setDateRange((prev) => ({...prev, [name]: value}))
  }

  const handleChangeMonth = (e: React.MouseEvent<HTMLButtonElement>) => {
    const { name: direction } = e.target as HTMLButtonElement
    console.log(direction)
    const newDates = changeDatesByMonth(direction, dateRange, cycleType)
    setDateRange(newDates)
  }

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
      <Nav/>
      <section className="month-selector-container">
        <h2>{month}</h2>
        <div className="dates">
          <button onClick={handleChangeMonth} name="back"><i className="bi bi-caret-left-fill" /></button>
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
          <button onClick={handleChangeMonth} name="forward"><i className="bi bi-caret-right-fill" /></button>
        </div>
      </section>
      <Outlet context={{user, dateRange, incomesData, expensesData, savingsData, transactionsData, handleDataLoading, updateDate}} />
    </main>
  )
}
