import { useState } from "react"
import FinanceRow from './financerow'

type Props = {
  type: string, // handle the type [incomes, expenses, savings] maybe transactions?
  finance: string[],
}

export default function FinanceComponent() {
  const [hidden, setHidden] = useState(true)

  // sort finance items

  return (
    <section className="income-component">
      <div className="topbar">
        <button className="title" onClick={() => {}}>
          <h3>Incomes</h3>
          {hidden && <i className="bi bi-caret-up-fill" />}
          {!hidden  && <i className="bi bi-caret-down-fill" />}
        </button>
        <div className="search">
          <label htmlFor="search">Search:</label>
          <input id="search" type="text" name="search" value={""} onChange={() => {}} />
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

      {/* {filteredIncomes && filteredIncomes.map(income => */}
      {/*     <div key={income.id} className={hidden === true ? "income-row hidden" : "income-row"}> */}
      {/*       <IncomeRow incomes={income} transactions={transactions} handleActualDifference={handleActualDifference} /> */}
      {/*       <button onClick={() => handleRemoveIncome(income)}>X</button> */}
      {/*     </div> */}
      {/* )} */}

      <FinanceRow />

      <button onClick={() => {}}>+</button>
    </section>
  )
}
