import { useState, useEffect } from "react"
import { isDateBetween } from "~/utils/datecalculations"
import type { DateRange, Finance } from "~/types/finances"


type Props = {
  user: any
  dateRange: DateRange
  incomes: Finance[]
  expenses: Finance[]
  savings: Finance[]
  transactions: Finance[]
}

type Stats = {
  incomes: Finance
  expenses: Finance
  savings: Finance
  transactions: Finance
}

type Totals = {
  incomes: number
  expenses: number
  savings: number
}

export default function FinanceNotes({ user, dateRange, incomes, expenses, savings, transactions }: Props) {
  const [highestFinances, setHighestFinances] = useState<Stats>()
  const [highestMonthlyFinances, setHighestMonthlyFinances] = useState<Stats>()
  const [totals, setTotals] = useState<Totals>()

  function findHighestFinance(finance: Finance[]) {
    if(finance.length > 0) {
      const result = finance.sort((a, b) => a.actual - b.actual)[0]
      console.log(finance, result)
      return result
    }
    return {} as Finance
  }

  function loadTotals() {
    const totalIncomes = incomes.reduce((accum, item) => (Number(accum) + Number(item.actual)), 0)
    const totalExpenses = expenses.reduce((accum, item) => (Number(accum) + Number(item.actual)), 0)
    const totalSavings = savings.reduce((accum, item) => (Number(accum) + Number(item.actual)), 0)
    setTotals({
      incomes: totalIncomes,
      expenses: totalExpenses,
      savings: totalSavings,
    })
  }

  useEffect(() => {
    if(incomes && expenses && savings && transactions) {
      const monthlyIncomes = incomes.filter(finance => isDateBetween(finance.date, dateRange))
      const monthlyExpenses = expenses.filter(finance => isDateBetween(finance.date, dateRange))
      const monthlySavings = savings.filter(finance => isDateBetween(finance.date, dateRange))
      const monthlyTransactions = transactions.filter(finance => isDateBetween(finance.date, dateRange))
      setHighestMonthlyFinances({
        incomes: findHighestFinance(monthlyIncomes),
        expenses: findHighestFinance(monthlyExpenses),
        savings: findHighestFinance(monthlySavings),
        transactions: findHighestFinance(monthlyTransactions),
      })
      setHighestFinances({
        incomes: findHighestFinance(incomes),
        expenses: findHighestFinance(expenses),
        savings: findHighestFinance(savings),
        transactions: findHighestFinance(transactions),
      })
      loadTotals()
    }
  }, [dateRange, incomes, expenses, savings, transactions])

  return (
    <section className="summaries-important-notes-container">
      <section className="notes-container">
        <h3>Highest Finance Items</h3>
        <div className="highest-finance-container">
          <h4>Lifetime</h4>
          {highestFinances &&
            <div className="finance-stat-item">
              <h5>{highestFinances.incomes.name}:</h5>
              <p>{highestFinances.incomes.actual}</p>
            </div>
          }
          {highestFinances &&
            <div className="finance-stat-item">
              <h5>{highestFinances.expenses.name}:</h5>
              <p>{highestFinances.expenses.actual}</p>
            </div>
          }
          {highestFinances &&
            <div className="finance-stat-item">
              <h5>{highestFinances.savings.name}:</h5>
              <p>{highestFinances.savings.actual}</p>
            </div>
          }
          {highestFinances &&
            <div className="finance-stat-item">
              <h5>{highestFinances.transactions.name}:</h5>
              <p>{highestFinances.transactions.amount}</p>
            </div>
          }
        </div>
        <div className="highest-finance-container">
          <h4>Monthly</h4>
          {highestMonthlyFinances &&
            <div className="finance-stat-item">
              <h5>{highestMonthlyFinances.incomes.name}:</h5>
              <p>{highestMonthlyFinances.incomes.actual}</p>
            </div>
          }
          {highestMonthlyFinances &&
            <div className="finance-stat-item">
              <h5>{highestMonthlyFinances.expenses.name}:</h5>
              <p>{highestMonthlyFinances.expenses.actual}</p>
            </div>
          }
          {highestMonthlyFinances &&
            <div className="finance-stat-item">
              <h5>{highestMonthlyFinances.savings.name}:</h5>
              <p>{highestMonthlyFinances.savings.actual}</p>
            </div>
          }
          {highestMonthlyFinances &&
            <div className="finance-stat-item">
              <h5>{highestMonthlyFinances.transactions.name}:</h5>
              <p>{highestMonthlyFinances.transactions.amount}</p>
            </div>
          }
        </div>
        <div className="highest-finance-container">
          <h4>Income vs Costs</h4>
          {totals &&
            <div className="finance-stat-item">
              <h5>Incomes:</h5>
              <p>{totals.incomes}</p>
            </div>
          }
          {totals &&
            <div className="finance-stat-item">
              <h5>Expenses:</h5>
              <p>{totals.expenses}</p>
            </div>
          }
          {totals &&
            <div className="finance-stat-item">
              <h5>Savings:</h5>
              <p>{totals.savings}</p>
            </div>
          }
          {totals &&
            <div className="finance-stat-item">
              <h5>Total:</h5>
              <p>{(totals.incomes - totals.expenses - totals.savings)}</p>
            </div>
          }
        </div>
      </section>
    </section>
  )
}
