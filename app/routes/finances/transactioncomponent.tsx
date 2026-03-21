import { useOutletContext } from "react-router"
import { useState, useEffect, useRef } from "react"
import TransactionRow from './transactionrow'
import { addFinance, removeFinance } from "firebase/firebaseCalls"
import type { FinanceObject } from "../../types/finances"

type OutletContext = {
  user: {
    displayName: string
    email: string
    uid: string
  }
}

type Props = {
  type: string,
  dates: { startDate: string, endDate: string}
  incomes: FinanceObject[],
  expenses: FinanceObject[],
  savings: FinanceObject[],
  transactions: FinanceObject[]
}

export default function TransactionComponent({ type, incomes, expenses, savings, dates, transactions }: Props) {
  const { user }: OutletContext = useOutletContext()
  const [hidden, setHidden] = useState(false)
  const [sortedTransactions, setSortedTransactions] = useState<FinanceObject[]>(transactions)
  const [filterToggle, setFilterToggle] = useState(true)
  const defaultList = useRef(transactions.map(transaction => {
    return {...transaction}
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
      date: new Date().toISOString().slice(0,10),
      amount: 0.00,
      notes: "",
    }
    const results = await addFinance(user.uid, type.toLowerCase(), data)
    if(results) {
      const tempTransaction = {...data, uid: results, actual: 0, difference: 0}
      const tempArray = [...sortedTransactions]
      tempArray.push(tempTransaction)
      setSortedTransactions(tempArray)
    }
  }

  async function handleDelete(transaction: FinanceObject): Promise<void> {
    const results = await removeFinance(user.uid, type.toLowerCase(), transaction.uid)
    if(results) {
      const tempArray = [...sortedTransactions].filter(transaction => transaction.uid !== results)
      setSortedTransactions(tempArray)
    }
  }

  function handleSortTransactions(event: React.MouseEvent<HTMLButtonElement>): void {
    const { name } = event.target as HTMLButtonElement
    setFilterToggle(!filterToggle)
    updateSort(name)
  }

  const updateSort = (filter: string): void => {
    switch(filter) {
      case "name":
        filterToggle
          ? setSortedTransactions((prev) => [...prev.sort((a, b) => {return a.name.localeCompare(b.name)})])
          : setSortedTransactions((prev) => [...prev.sort((a, b) => {return b.name.localeCompare(a.name)})])
        break
      case "type":
        filterToggle
          ? setSortedTransactions((prev) => [...prev.sort((a, b) => {return a.type.localeCompare(b.type)})])
          : setSortedTransactions((prev) => [...prev.sort((a, b) => {return b.type.localeCompare(a.type)})])
        break
      case "frequency":
        filterToggle
          ? setSortedTransactions((prev) => [...prev.sort((a, b) => {return a.frequency.localeCompare(b.frequency)})])
          : setSortedTransactions((prev) => [...prev.sort((a, b) => {return b.frequency.localeCompare(a.frequency)})])
        break
      case "date":
        filterToggle
          ? setSortedTransactions((prev) => [...prev.sort((a, b) => {return (Number(new Date(a.date)) - Number(new Date(b.date)))})])
          : setSortedTransactions((prev) => [...prev.sort((a, b) => {return (Number(new Date(b.date)) - Number(new Date(a.date)))})])
        break
      case "expected":
        filterToggle
          ? setSortedTransactions((prev) => [...prev.sort((a, b) => {return b.amount - a.amount})])
          : setSortedTransactions((prev) => [...prev.sort((a, b) => {return a.amount - b.amount})])
        break
      case "notes":
        filterToggle
          ? setSortedTransactions((prev) => [...prev.sort((a, b) => {return a.notes.localeCompare(b.notes)})])
          : setSortedTransactions((prev) => [...prev.sort((a, b) => {return b.notes.localeCompare(a.notes)})])
        break
      default:
        setSortedTransactions([...defaultList.current])
        break
    }
  }

  useEffect(() => {
    if(transactions) {
      setSortedTransactions(transactions)
    }
  }, [transactions, dates])

  return (
    <section className="finance-component">
      <div className="topbar">
        <span>.</span>
        <button className="title transactions" onClick={handleHidden}>
          <h3>{type}</h3>
          {hidden && <i className="bi bi-caret-up-fill" />}
          {!hidden  && <i className="bi bi-caret-down-fill" />}
        </button>
        <span>.</span>
      </div>

      <div className="finance-rows-container transactions">
        <span className='table-header-transaction'>
          <button name="name" className="name-header" onClick={handleSortTransactions}>Names</button>
          <button name="type" className="type-header" onClick={handleSortTransactions}>Types</button>
          <button name="date" className="date-header" onClick={handleSortTransactions}>Dates</button>
          <button name="expected" className="expected-header" onClick={handleSortTransactions}>Expected</button>
          <button name="notes" className="notes-header" onClick={handleSortTransactions}>Notes</button>
          <span className="close"></span>
        </span>

        {sortedTransactions && sortedTransactions.map((transaction) =>
          <div key={transaction.uid} className={hidden === true ? "finance-row hidden" : "finance-row"}>
            <TransactionRow
              transaction={transaction}
              incomes={incomes}
              expenses={expenses}
              savings={savings}
              dates={dates}
              type={type}
              handleDelete={handleDelete}
          />
          </div>
        )}
      </div>

      <button onClick={handleAddFinance}>+</button>
    </section>
  )
}
