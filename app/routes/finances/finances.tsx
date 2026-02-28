import { useState, useEffect } from "react"
import { useOutletContext } from "react-router"
import FinanceComponent from "./financecomponent"
import type { FinanceObject } from "../../types/finances"
import "./styles.css"

//  NOTE: perhaps have a loading function or something that will appear instead of the below function WHILE waiting for the user and incomes etc??

export default function Finances() {
  const { user, incomes } = useOutletContext()

  const [incomeArray, setIncomeArray] = useState<FinanceObject[]>()

  useEffect(() => {
    setIncomeArray(incomes)
  }, [incomes])

  // useContext here for all the items, then can be passed down as states for re-rendering?
  // remember to filter the finances through the dates

  return (
    <section>
      <h2>Hi from finances</h2>
      <p>This is where all the finances will be displayed, that can be added, removed, or edited.</p>
      <section>
        <p>Table for incomes</p>

        <FinanceComponent type={"Incomes"} finances={incomeArray} />

        <FinanceComponent type={"Expenses"} finances={incomeArray} />

        <p>Table for expenses</p>
        <p>Table for savings</p>
        <p>Table for transactions</p>
      </section>
    </section>
  )
}
