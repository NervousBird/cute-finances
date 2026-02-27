import { useOutletContext } from "react-router"
import FinanceComponent from "./financecomponent"
import "./styles.css"


export default function Finances() {
  const { user } = useOutletContext()

  return (
    <section>
      <h2>Hi from finances</h2>
      <p>This is where all the finances will be displayed, that can be added, removed, or edited.</p>
      <section>
        <p>Table for incomes</p>

        <FinanceComponent />

        <p>Table for expenses</p>
        <p>Table for savings</p>
        <p>Table for transactions</p>
      </section>
    </section>
  )
}
