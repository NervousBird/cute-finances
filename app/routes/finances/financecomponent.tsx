import { useOutletContext } from "react-router"
import { useState, useEffect } from "react"
import FinanceRow from './financerow'
import type { FinanceObject } from "../../types/finances"

type Props = {
  type: string, // handle the type [incomes, expenses, savings] maybe transactions?
  finances: FinanceObject[] | undefined,
}

export default function FinanceComponent({ type, finances }: Props) {
  const [hidden, setHidden] = useState(true)
  const { user } = useOutletContext()
  const [sortedFinances, setSortedFinances] = useState(finances)

  console.log("finances: ", finances)
  console.log("user: ", user)

  function handleHidden() {
    setHidden(!hidden)
  }

  function handleAddFinance() {
    // check type to find out what to add
    // add new item to db, and also make sure that is being rendered and found with the sortedFinances state
  }

  // sort finance items
  useEffect(() => {
    setSortedFinances(finances)
  }, [finances])


  return (
    <section className="income-component">
      {user && user.displayName}
      <div className="topbar">
        <button className="title" onClick={handleHidden}>
          <h3>{type}</h3>
          {hidden && <i className="bi bi-caret-up-fill" />}
          {!hidden  && <i className="bi bi-caret-down-fill" />}
        </button>
        <div className="search">
          <label htmlFor={`${type}-search`}>Search:</label>
          <input id={`${type}-search`} type="text" name="search" value={""} onChange={() => {}} />
        </div>
      </div>

      <span className='table-header'>
        <button name="name" className="name" onClick={() => {}}>Name</button>
        <button name="type" className="type" onClick={() => {}}>type</button>
        <button name="frequency" className="frequency" onClick={() => {}}>Frequency</button>
        <button name="date" className="date" onClick={() => {}}>Date</button>
        <button name="expected" className="expected" onClick={() => {}}>Expected</button>
        <button name="actual" className="actual" onClick={() => {}}>Actual</button>
        <button name="difference" className="difference" onClick={() => {}}>Difference</button>
        <button name="notes" className="notes" onClick={() => {}}>Notes</button>
      </span>

      {sortedFinances && sortedFinances.map(finance =>
          <div key={finance.uid} className={hidden === true ? "finance-row hidden" : "finance-row"}>
            {/* NOTE: I was using a function prop to handle something in my previous version, figure out if that is needed anymore */}
            <FinanceRow finance={finance} />
            {/* <button onClick={() => {}}>X</button> */}
          </div>
      )}

      <button onClick={() => {}}>+</button>
    </section>
  )
}
