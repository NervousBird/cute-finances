import { useOutletContext } from "react-router"
import { useState, useEffect } from "react"
import { updateFinance } from "firebase/firebaseCalls"
import type { Finance, FinanceObject } from "../../types/finances"
import { getNextDate, isDateBetween } from "../../utils/datecalculations"
import { calculateActualValue } from "~/utils/financecalculations"

type Props = {
  finance: Finance
  type: string
  transactions: FinanceObject[]
  handleDelete: (finance: Finance) => void
  handleActualDifference: (finance: Finance) => void
}

export default function FinanceRow({ finance, transactions, type, handleDelete, handleActualDifference }: Props) {
  const { user, handleDataLoading } = useOutletContext()
  const [warning, setWarning] = useState(false)
  const [financeData, setFinanceData] = useState(finance) // maybe make a new type for "string" so I can make the amount look correct?

  function handleChange(event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    const { name, value } = event.target
    if(name === "amount") {
      setFinanceData((prev) => ({ ...prev, [name]: Number(value) }))
    } else {
      setFinanceData((prev) => ({ ...prev, [name]: value }))
    }
    updateActual()
    setWarning(true)
  }

  async function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    await updateFinance(user.uid, type.toLowerCase(), finance.uid, financeData)
    setWarning(false)
    handleActualDifference(financeData)
    handleDataLoading(type, finance)
  }

  async function updateActual() {
    if(transactions) {
      const actual = calculateActualValue(finance, transactions)
      if(type === "Expenses") {
        const difference = finance.amount - actual
        console.log("minus", difference)
        setFinanceData((prev) => ({...prev, actual: actual, difference: difference}))
      } else {
        const difference = actual - finance.amount
        console.log("add", difference)
        setFinanceData((prev) => ({...prev, actual: actual, difference: difference}))
      }
    }
  }

  useEffect(() => {
    updateActual()
  }, [finance, transactions])

  return (
    <form onSubmit={handleSubmit} className="finance-row-form">
      {warning && <div className="warning"><i className="bi bi-exclamation-circle-fill"></i></div>}
      <input
        className="name row-input"
        name="name"
        value={financeData.name}
        onChange={handleChange}
        placeholder="name"
      />
      <input
        className="type row-input"
        name="type"
        value={financeData.type}
        onChange={handleChange}
        placeholder="type"
      />
      <select
        className="frequency row-input"
        id="frequency"
        name="frequency"
        value={financeData.frequency}
        onChange={handleChange}
      >
        <option value="daily">daily</option>
        <option value="weekly">weekly</option>
        <option value="fornightly">fortnightly</option>
        <option value="monthly">monthly</option>
        <option value="bi-monthly">fortmonthly</option>
        <option value="bi-yearly">bi-yearly</option>
        <option value="yearly">yearly</option>
      </select>financerow
      <input
        className="date row-input"
        name="date"
        value={financeData.date}
        onChange={handleChange}
        type="date"
        placeholder="starting date"
      />
      <input
        className="amount row-input"
        name="amount"
        value={`${financeData.amount}`}
        type="number"
        step="0.01"
        onChange={handleChange}
        placeholder="amount"
      />
      {/* <span className="actual row-input">{financeData.actual.toFixed(2)}</span> */}
      {/* <span className="difference row-input">{financeData.difference.toFixed(2)}</span> */}
      <span className="actual row-input">{financeData.actual}</span>
      <span className="difference row-input">{financeData.difference}</span>
      <input
        className="notes row-input"
        name="notes"
        value={financeData.notes}
        onChange={handleChange}
        placeholder="notes"
      />
      {warning && <button className="submit-button" type="submit"><i className="bi bi-check"></i></button> }
      <button className="delete-button" onClick={() => handleDelete(finance)}><i className="bi bi-x"></i></button>
    </form>
  )
}
