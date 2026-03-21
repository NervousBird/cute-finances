import { useOutletContext } from "react-router"
import { useState, useEffect, useRef } from "react"
import FinanceRow from './financerow'
import { addFinance, removeFinance } from "firebase/firebaseCalls"
import type { FinanceObject, Finance } from "../../types/finances"

type OutletContext = {
  user: {
    displayName: string
    email: string
    uid: string
  }
}

type Props = {
  type: string,
  dates: { startDate: string, endDate: string }
  finances: Finance[],
  transactions: FinanceObject[]
}

export default function FinanceComponent({ type, finances, dates, transactions }: Props) {
  const { user }: OutletContext = useOutletContext()
  const [hidden, setHidden] = useState(false)
  const [sortedFinances, setSortedFinances] = useState<Finance[]>(finances)
  const [filterToggle, setFilterToggle] = useState(true)
  const defaultList = useRef(finances.map(finance => {
    return {...finance, actual: 0, difference: 0}
  }))

  function handleHidden() {
    setHidden(!hidden)
  }

  async function handleAddFinance() {
    const data = {
      uid: "",
      name: "",
      type: "",
      frequency: "weekly",
      date: dates.startDate,
      amount: 0,
      notes: "",
    }
    const results = await addFinance(user.uid, type.toLowerCase(), data)
    if(results) {
      const tempFinance = {...data, uid: results, actual: 0, difference: 0}
      const tempArray = [...sortedFinances]
      tempArray.push(tempFinance)
      setSortedFinances(tempArray)
    }
  }

  async function handleDelete(finance: FinanceObject): Promise<void> {
    const results = await removeFinance(user.uid, type.toLowerCase(), finance.uid)
    if(results) {
      const tempArray = [...sortedFinances].filter(finance => finance.uid !== results)
      setSortedFinances(tempArray)
    }
  }

  function handleActualDifference(financeData: Finance): void {
    setSortedFinances((prev) => (
      prev.map(item => {
        if(item.uid === financeData.uid) {
          return financeData
        }
        return item
      })
    ))
  }

  function handleSortFinances(event: React.MouseEvent<HTMLButtonElement>): void {
    const { name } = event.target as HTMLButtonElement
    setFilterToggle(!filterToggle)
    updateSort(name)
  }

  const updateSort = (filter: string): void => {
    switch(filter) {
      case "name":
        filterToggle
          ? setSortedFinances((prev) => [...prev.sort((a, b) => {return a.name.localeCompare(b.name)})])
          : setSortedFinances((prev) => [...prev.sort((a, b) => {return b.name.localeCompare(a.name)})])
        break
      case "type":
        filterToggle
          ? setSortedFinances((prev) => [...prev.sort((a, b) => {return a.type.localeCompare(b.type)})])
          : setSortedFinances((prev) => [...prev.sort((a, b) => {return b.type.localeCompare(a.type)})])
        break
      case "frequency":
        filterToggle
          ? setSortedFinances((prev) => [...prev.sort((a, b) => {return a.frequency.localeCompare(b.frequency)})])
          : setSortedFinances((prev) => [...prev.sort((a, b) => {return b.frequency.localeCompare(a.frequency)})])
        break
      case "date":
        filterToggle
          ? setSortedFinances((prev) => [...prev.sort((a, b) => {return (Number(new Date(a.date)) - Number(new Date(b.date)))})])
          : setSortedFinances((prev) => [...prev.sort((a, b) => {return (Number(new Date(b.date)) - Number(new Date(a.date)))})])
        break
      case "expected":
        filterToggle
          ? setSortedFinances((prev) => [...prev.sort((a, b) => {return b.amount - a.amount})])
          : setSortedFinances((prev) => [...prev.sort((a, b) => {return a.amount - b.amount})])
        break
      case "actual":
        filterToggle
          ? setSortedFinances((prev) => [...prev.sort((a, b) => {return b.actual - a.actual})])
          : setSortedFinances((prev) => [...prev.sort((a, b) => {return a.actual - b.actual})])
        break
      case "difference":
        filterToggle
          ? setSortedFinances((prev) => [...prev.sort((a, b) => {return b.difference - a.difference})])
          : setSortedFinances((prev) => [...prev.sort((a, b) => {return a.difference - b.difference})])
        break
      case "notes":
        filterToggle
          ? setSortedFinances((prev) => [...prev.sort((a, b) => {return a.notes.localeCompare(b.notes)})])
          : setSortedFinances((prev) => [...prev.sort((a, b) => {return b.notes.localeCompare(a.notes)})])
        break
      default:
        setSortedFinances([...defaultList.current])
        break
    }
  }

  useEffect(() => {
    if(finances) {
      setSortedFinances(finances)
    }
  }, [finances, dates])

  return (
    <section className="finance-component">
      <div className="topbar">
        <span>.</span>
        <button className={`title ${type.toLowerCase()}`} onClick={handleHidden}>
          <h3>{type}</h3>
          {hidden && <i className="bi bi-caret-up-fill" />}
          {!hidden  && <i className="bi bi-caret-down-fill" />}
        </button>
        <span>.</span>
      </div>

      <div className={`finance-rows-container ${type.toLowerCase()}`}>
        <span className='table-header'>
          <button name="name" className="name-header" onClick={handleSortFinances}>Names</button>
          <button name="type" className="type-header" onClick={handleSortFinances}>Types</button>
          <button name="frequency" className="frequency-header" onClick={handleSortFinances}>Frequency</button>
          <button name="date" className="date-header" onClick={handleSortFinances}>Dates</button>
          <button name="expected" className="expected-header" onClick={handleSortFinances}>Expected</button>
          <button name="actual" className="actual-header" onClick={handleSortFinances}>Actual</button>
          <button name="difference" className="difference-header" onClick={handleSortFinances}>Differences</button>
          <button name="notes" className="notes-header" onClick={handleSortFinances}>Notes</button>
          <span className="close"></span>
        </span>

        {sortedFinances && sortedFinances.map((finance, idx) =>
          <div key={finance.uid} className={hidden === true ? "finance-row hidden" : "finance-row"}>
            <FinanceRow
              finance={finance}
              transactions={transactions}
              type={type}
              handleDelete={handleDelete}
              handleActualDifference={handleActualDifference}
            />
          </div>
        )}
      </div>

      <button onClick={handleAddFinance}>+</button>
    </section>
  )
}
