import { useMemo } from "react"
import { useOutletContext } from "react-router"
import { isDateBetween } from "../../utils/datecalculations"
import { calculateActualValue } from "../../utils/financecalculations"
import FinanceComponent from "./financecomponent"
import TransactionComponent from "./transactioncomponent"
import ReccuringForm from "./recurringfinance"
import type { FinanceObject, Finance } from "../../types/finances"
import type { DateRange } from "../../types/finances"
import "./styles.css"

type OutletContext = {
  user: {
    displayName: string
    email: string
    uid: string
  }
  dateRange: DateRange
  incomesData: Finance[]
  expensesData: Finance[]
  savingsData: Finance[]
  transactionsData: Finance[]
}

export default function Finances() {
  const { dateRange, incomesData, expensesData, savingsData, transactionsData }: OutletContext = useOutletContext()

  const incomes = useMemo((): Finance[] => {
    if(incomesData && transactionsData) {
      const tempData = incomesData.filter((income: FinanceObject) => isDateBetween(income.date, dateRange))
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
  }, [incomesData, transactionsData, dateRange])

  const expenses = useMemo((): Finance[] => {
    if(expensesData) {
      const tempData = expensesData.filter((expense: FinanceObject) => isDateBetween(expense.date, dateRange))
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
  }, [expensesData, dateRange])

  const savings= useMemo((): Finance[] => {
    if(savingsData) {
      const tempData = savingsData.filter((saving: FinanceObject) => isDateBetween(saving.date, dateRange))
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
  }, [savingsData, dateRange])

  const transactions = useMemo((): Finance[] => {
    if(transactionsData) {
      return transactionsData.filter((transaction: FinanceObject) => isDateBetween(transaction.date, dateRange))
    }
    return [] as Finance[]
  }, [transactionsData, dateRange])

  return (
    <section>
      <ReccuringForm incomes={incomes} expenses={expenses} savings={savings} />
      <section>
        {!incomes && <h2>Loading Incomes ...</h2>}
        {incomes && transactions &&
          <FinanceComponent
            type={"Incomes"}
            dates={dateRange}
            finances={incomes}
            transactions={transactions}
          />}
        {!expenses && <h2>Loading Expenses...</h2>}
        {expenses && transactions &&
          <FinanceComponent
            type={"Expenses"}
            dates={dateRange}
            finances={expenses}
            transactions={transactions}
          />}
        {!savings && <h2>Loading Savings...</h2>}
        {savings && transactions &&
          <FinanceComponent
            type={"Savings"}
            dates={dateRange}
            finances={savings}
            transactions={transactions}
          />}
        {!transactions && <h2>Loading Transactions...</h2>}
        {transactionsData && transactions &&
          <TransactionComponent
            type={"Transactions"}
            dates={dateRange}
            incomes={incomes}
            expenses={expenses}
            savings={savings}
            transactions={transactions}
          />}
      </section>
    </section>
  )
}
