import { useState, useEffect } from "react"
import { isDateBetween } from "../../utils/datecalculations"
import type { DateRange, Finance } from "~/types/finances"
import "./styles.css"

type Props = {
  user: any
  dateRange: DateRange
  incomes: Finance[]
  expenses: Finance[]
  savings: Finance[]
  transactions: Finance[]
}

type PieGraphItem = {
  name: string
  percentage: number
  accum: number
  color: string
}

type PieGraphTemp = {
  type: string
  total: number
  amount: number
}

export default function PieGraphs({ user, dateRange, incomes, expenses, savings, transactions }: Props) {
  const [pieGraph, setPieGraph] = useState<PieGraphItem[]>()
  const [pieGraphMonthly, setPieGraphMonthly] = useState<PieGraphItem[]>()

  //  NOTE: this needs to be fixed so it doesn't loop (if the amount of items is equal+1 to the length of colors the first and last item will be the same color)
  const colors = [
    document.documentElement.style.getPropertyValue("--color-color1"),
    document.documentElement.style.getPropertyValue("--color-color2"),
    document.documentElement.style.getPropertyValue("--color-color3"),
    document.documentElement.style.getPropertyValue("--color-color4"),
    document.documentElement.style.getPropertyValue("--color-color1-light"),
    document.documentElement.style.getPropertyValue("--color-color2-light"),
    document.documentElement.style.getPropertyValue("--color-color3-light"),
    document.documentElement.style.getPropertyValue("--color-color4-light"),
  ]

  function setGraphArray(types: Set<string>, monthly: boolean): PieGraphTemp[] {
    const graphArray: PieGraphTemp[] = []

    types.forEach(type => {
      let tempExpenses = expenses.filter(item => item.type === type)
      let tempSavings = savings.filter(item => item.type === type)

      if(monthly) {
        tempExpenses = tempExpenses.filter(item => isDateBetween(item.date, dateRange))
        tempSavings = tempSavings.filter(item => isDateBetween(item.date, dateRange))
      }

      if(tempExpenses.length > 0) {
        const total = tempExpenses.reduce((accum, item) => (accum + item.actual), 0)
        graphArray.push({ type: type, total: total, amount: tempExpenses.length })
      }
      if(tempSavings.length > 0) {
        const total = tempSavings.reduce((accum, item) => (accum + item.actual), 0)
        graphArray.push({ type: type, total: total, amount: tempSavings.length })
      }
    })

    return graphArray
  }

  function createPieGraphObject(graphArray: PieGraphTemp[], totalAmount: number) {
    const pieGraphSet: PieGraphItem[] = []
    let accum = 0
    let color = 0

    graphArray.forEach((item) => {
      const percentage = Math.ceil((item.total / totalAmount) * 100)
      pieGraphSet.push({ percentage: percentage, accum: accum, color: colors[color], name: item.type })
      accum += percentage
      color++
      if(color === colors.length) {
        color = 0
      }
    })

    return pieGraphSet
  }

  function getSpendingPercentages() {
    //  NOTE: set up both yearly and monthly totals, and allow a toggle button to check (or just display both...)
    const expensesTotal = { amount: expenses.reduce((accum: number, item: Finance) => (accum + item.actual), 0), count: expenses.length }
    const savingsTotal = { amount: savings.reduce((accum: number, item: Finance) => (accum + item.actual), 0), count: savings.length }

    const expensesMonthlyTotal = { amount: expenses.filter(item => isDateBetween(item.date, dateRange)).reduce((accum: number, item: Finance) => (accum + item.actual), 0), count: expenses.length }
    const savingsMonthlyTotal = { amount: savings.filter(item => isDateBetween(item.date, dateRange)).reduce((accum: number, item: Finance) => (accum + item.actual), 0), count: savings.length }

    const totalAmount = expensesTotal.amount + savingsTotal.amount
    const totalMonthlyAmount = expensesMonthlyTotal.amount + savingsMonthlyTotal.amount

    const types = new Set([...expenses.map(item => item.type), ...savings.map(item => item.type)])
    const graphArray: PieGraphTemp[] = setGraphArray(types, false)
    const graphMonthArray: PieGraphTemp[] = setGraphArray(types, true)

    const pieGraphSet = createPieGraphObject(graphArray, totalAmount)
    const pieGraphMonthlySet = createPieGraphObject(graphMonthArray, totalMonthlyAmount)

    setPieGraph(pieGraphSet)
    setPieGraphMonthly(pieGraphMonthlySet)
  }

  useEffect(() => {
    getSpendingPercentages()
  }, [expenses, savings, dateRange])

  return (
    <section className="summaries-piechart-element">
      <h3>Spending Totals</h3>
      <div className="summaries-piechart-container">
        <figure className="piechart-container">
          <h4 className="piechart-title">Yearly</h4>
          <ul className="piechart">
            {pieGraph && pieGraph.map((item, index) => (
              <li key={index} data-percentage={item.percentage} data-accumulator={item.accum} data-color={item.color}>
                <strong>{item.name}</strong>
              </li>
            ))}
          </ul>
        </figure>
        {pieGraphMonthly && pieGraphMonthly.length > 0 && <figure className="piechart-container">
          <h4>Monthly</h4>
          <ul className="piechart">
            {pieGraphMonthly.map((item, index) => (
              <li key={index} data-percentage={item.percentage} data-accumulator={item.accum} data-color={item.color}>
                <strong>{item.name}</strong>
              </li>
            ))}
          </ul>
        </figure>}
        {pieGraphMonthly && !pieGraphMonthly.length &&
          <div className="piechart-missing">
            <h4>No spending this month...</h4>
          </div>
        }
      </div>
    </section>
  )
}
