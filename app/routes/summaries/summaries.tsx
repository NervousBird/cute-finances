import { useMemo } from "react"
import { useOutletContext } from "react-router"
import { calculateActualValue } from "../../utils/financecalculations"
import type { DateRange, Finance, FinanceObject } from "~/types/finances"
import PieGraphs from "./piegraphs"
import "./styles.css"
import SavingGoals from "./savinggoals"

type OutletContext = {
  user: any
  dateRange: DateRange
  incomesData: Finance[]
  expensesData: Finance[]
  savingsData: Finance[]
  transactionsData: Finance[]
}

export default function Summaries() {
  const { user, dateRange, incomesData, expensesData, savingsData, transactionsData }: OutletContext = useOutletContext()

  const incomes = useMemo((): Finance[] => {
    if(incomesData && transactionsData) {
      const tempData = incomesData
      const tempArray: Finance[] = []

      tempData.forEach((finance: FinanceObject) => {
        const financeType = {
          uid: finance.uid,
          name: finance.name,
          type: finance.type,
          frequency: finance.frequency,
          date: finance.date,
          amount: finance.amount,
          actual: calculateActualValue(finance, transactionsData),
          difference: calculateActualValue(finance, transactionsData) - finance.amount,
          notes: finance.notes,
        }
        tempArray.push(financeType)
      })
      return tempArray
    }
    return [] as Finance[]
  }, [incomesData, transactionsData])

  const expenses = useMemo((): Finance[] => {
    if(expensesData) {
      const tempData = expensesData
      const tempArray: Finance[] = []

      tempData.forEach((finance: FinanceObject) => {
        const financeType = {
          uid: finance.uid,
          name: finance.name,
          type: finance.type,
          frequency: finance.frequency,
          date: finance.date,
          amount: finance.amount,
          actual: calculateActualValue(finance, transactionsData),
          difference: finance.amount - calculateActualValue(finance, transactionsData),
          notes: finance.notes,
        }
        tempArray.push(financeType)
      })
      return tempArray
    }
    return [] as Finance[]
  }, [expensesData])

  const savings = useMemo((): Finance[] => {
    if(savingsData) {
      const tempData = savingsData
      const tempArray: Finance[] = []

      tempData.forEach((finance: FinanceObject) => {
        const financeType = {
          uid: finance.uid,
          name: finance.name,
          type: finance.type,
          frequency: finance.frequency,
          date: finance.date,
          amount: finance.amount,
          actual: calculateActualValue(finance, transactionsData),
          difference: calculateActualValue(finance, transactionsData) - finance.amount,
          notes: finance.notes,
        }
        tempArray.push(financeType)
      })
      return tempArray
    }
    return [] as Finance[]
  }, [savingsData])

  const transactions = useMemo((): Finance[] => {
    if(transactionsData) {
      return transactionsData
    }
    return [] as Finance[]
  }, [transactionsData])

  /*  TODO:
  *  - calculate all actual values (can do this by copying the finance object useMemo items)
  *  - organise items by { type, total, amountofitems, savings/expense }
  *  - calculate percentage and then create the array for the pie chart { percentage, accum, color, name }
  *  - Set current amounts for bank accounts and savings**
  */

  return (
    <section>
      <h2>This is the Summaries Area</h2>

      <SavingGoals user={user} dateRange={dateRange} savings={savings} />

      <p>Will need a table, listing totals for; expecteds, actuals, differences.</p>
      <section className="summaries-importantnotes-container">
        <h3>Important Notes</h3>
      </section>

      <PieGraphs user={user} dateRange={dateRange} incomes={incomes} expenses={expenses} savings={savings} transactions={transactions} />
      <p>Maybe some other things I can't think of right now.</p>
    </section>
  )
}
