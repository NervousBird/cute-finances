import { useOutletContext } from "react-router"
import { useState, useEffect } from "react"
import { updateFinance } from "firebase/firebaseCalls"
import type { Finance, FinanceObject } from "../../types/finances"
import { getNextDate, isDateBetween } from "../../utils/datecalculations"

type Props = {
  type: string
  dates: { startDate: string, endDate: string }
  transaction: FinanceObject
  incomes: FinanceObject[]
  expenses: FinanceObject[]
  savings: FinanceObject[]
  handleDelete: (finance: FinanceObject) => void
}

export default function TransactionRow({ transaction, incomes, expenses, savings, dates, type, handleDelete }: Props) {
  const { user, handleDataLoading } = useOutletContext()
  const [warning, setWarning] = useState(false)
  const [transactionData, setTransactionData] = useState(transaction)
  const [typeChoices, setTypeChoices] = useState<string[] | null>(null)

  function handleChange(event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    const { name, value } = event.target
    if(name === "amount") {
      setTransactionData((prev) => ({ ...prev, [name]: Number(value) }))
    } else {
      setTransactionData((prev) => ({ ...prev, [name]: value }))
    }
    setWarning(true)
  }

  async function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    const results = await updateFinance(user.uid, type.toLowerCase(), transaction.uid, transactionData)
    // setFinanceData((prev) => ({...prev, amount: Number(financeData.amount.toFixed(2))}))
    setWarning(false)
    handleDataLoading(type)
  }

  useEffect(() => {
    if(incomes && expenses && savings) {
      const incomeTypes = [...new Set(['empty',
        ...incomes.filter(income => isDateBetween(income.date, dates)).map(data => data.type),
      ])].filter(type => type !== '')
      const expenseTypes = [...new Set(['empty',
        ...expenses.filter(expense => isDateBetween(expense.date, dates)).map(data => data.type),
      ])].filter(type => type !== '')
      const savingTypes = [...new Set(['empty',
        ...savings.filter(saving => isDateBetween(saving.date, dates)).map(data => data.type),
      ])].filter(type => type !== '')

      const types = [...incomeTypes, ...expenseTypes, ...savingTypes]
      setTypeChoices(types)
    }
  }, [incomes])

  return (
    <form onSubmit={handleSubmit} className="transaction-row-form">
      {warning && <div className="warning">!</div>}
      <input
        className="name row-input"
        name="name"
        value={transactionData.name}
        onChange={handleChange}
        placeholder="name"
      />
      <select
        className="type row-input"
        name="type"
        value={transactionData.type}
        onChange={handleChange}
      >
      {typeChoices && typeChoices.map((type,idx) =>
        <option key={idx} value={type}>{type}</option>
      )}
      </select>
      <input
        className="date row-input"
        name="date"
        value={transactionData.date}
        onChange={handleChange}
        type="date"
        placeholder="starting date"
      />
      <input
        className="amount row-input"
        name="amount"
        value={`${transactionData.amount}`}
        type="number"
        step="0.01"
        onChange={handleChange}
        placeholder="amount"
      />
      <input
        className="notes row-input"
        name="notes"
        value={transactionData.notes}
        onChange={handleChange}
        placeholder="notes"
      />
      {warning && <button className="submit-button" type="submit"><i className="bi bi-check"></i></button>}
      <button className="delete-button" onClick={() => handleDelete(transaction)}><i className="bi bi-x"></i></button>
    </form>
  )
}
