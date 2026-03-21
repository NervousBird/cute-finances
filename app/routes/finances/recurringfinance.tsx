import { useState } from "react"
import { useOutletContext } from "react-router"
import { getDatesToAdd } from "~/utils/datecalculations"
import { addFinance } from "firebase/firebaseCalls"
import type { FinanceObject } from "~/types/finances"

type Props = {
  incomes: FinanceObject[]
  expenses: FinanceObject[]
  savings: FinanceObject[]
}

type OutletContext = {
  user: any
  handleDataLoading: () => {}
  updateDate: () => {}
}

const defaultForm = {
  category: "Income",
  name: "",
  type: "",
  frequency: "weekly",
  startDate: "",
  endDate: "",
  amount: 0,
  notes: "",
}

const frequencyArray = [
  'daily','weekly','fortnightly','monthly','fortmonthly','quarterly','bi-annually','annually',
]

function ReccuringForm({ incomes, expenses, savings }: Props) {
  const { user, handleDataLoading, updateDate }: OutletContext = useOutletContext()
  const [formData, setFormData] = useState(defaultForm)
  const [formWarning, setFormWarning] = useState({ state: false, message: '' })
  const [hidden, setHidden] = useState(true)

  function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault()

    if(formData.category === "") {
      hideWarning()
      return setFormWarning({ state: true, message: "Category must have a valid input!" })
    }
    if(formData.type === "") {
      hideWarning()
      return setFormWarning({ state: true, message: "Type must have a valid input!" })
    }
    if(formData.frequency === "") {
      hideWarning()
      return setFormWarning({ state: true, message: "Frequency must have a valid input!" })
    }
    if(formData.startDate === "") {
      hideWarning()
      return setFormWarning({ state: true, message: "Start Date must have a valid input!" })
    }
    if(formData.endDate === "") {
      hideWarning()
      return setFormWarning({ state: true, message: "End Date must have a valid input!" })
    }

    const datesArray = getDatesToAdd({ startDate: formData.startDate, endDate: formData.endDate }, formData.frequency)
    let filteredDates = [] as string[]

    if(datesArray.length > 0) {
      if(formData.category === "Income") {
        const filteredIncomes = incomes.filter(income => {
          income.type === formData.type ? true : false
        }).map(income => income.date)

        filteredDates = datesArray.filter(date => !filteredIncomes?.includes(date))
      }

      if(formData.category === "Expense") {
        const filteredExpenses = expenses.filter(expense => {
          expense.type === formData.type ? true : false
        }).map(expense => expense.date)

        filteredDates = datesArray.filter(date => !filteredExpenses?.includes(date))
      }

      if(formData.category === "Saving") {
        const filteredSavings = savings.filter(saving => {
          saving.name === formData.name ? true : false
        }).map(saving => saving.date)

        filteredDates = datesArray.filter(date => !filteredSavings?.includes(date))
      }
    }

    // Create non existing database entries, datesArray contains the DATES they should be posted
    if(filteredDates.length !== 0) {
      const dataArray = filteredDates.map(date => ({
          name: formData.name,
          type: formData.type,
          frequency: formData.frequency,
          date: date,
          amount: formData.amount,
          notes: "",
        })
      ) as FinanceObject[]
      console.log(dataArray)
      addToDatabase(dataArray)
    }

    setFormData(defaultForm)
    setFormWarning((prev) => ({...prev, state: false }))
  }

  async function handleAddFinance(finance: FinanceObject, type: string) {
    console.log(finance.date)
    const data = {
      uid: "",
      name: finance.name,
      type: finance.type,
      frequency: finance.frequency,
      date: finance.date,
      amount: finance.amount,
      notes: finance.notes,
    }
    const results = await addFinance(user.uid, type, data)
    // if(results) {
    //   const tempFinance = {...data, uid: results, actual: 0, difference: 0}
    //   const tempArray = [...sortedFinances]
    //   tempArray.push(tempFinance)
    //   setSortedFinances(tempArray)
    // }
    console.log(type)
    updateDate(type)
  }

  async function addToDatabase(data: FinanceObject[]) {
    console.log(data)
    switch(formData.category) {
      case "Income":
        try {
          // await addBulkFinance(user.uid, "incomes", data)
          data.forEach((finance) => {
            handleAddFinance(finance, "incomes")
          })
        } catch (error) {
          console.error("Error adding income:", error)
        }
        break
      case "Expense":
          try {
            // await addBulkFinance(user.uid, "expenses", data)
            data.forEach((finance) => {
              handleAddFinance(finance, "expenses")
            })
            handleDataLoading()
        } catch (error) {
          console.error("Error adding expense:", error)
        }
      case "Saving":
        try {
          // await addBulkFinance(user.uid, "savings", data)
          data.forEach((finance) => {
            handleAddFinance(finance, "savings")
          })
          handleDataLoading()
        } catch (error) {
          console.error("Error adding saving:", error)
        }
        break
      default:
        console.log("error")
        break
    }
  }

  function handleChange(event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    const { name, value } = event.target
    setFormData((prev) => ({...prev, [name]: value}))
  }

  function handleHidden(event: React.MouseEvent<HTMLButtonElement>) {
    event.preventDefault()
    setHidden(!hidden)
  }

  function hideWarning() {
    setTimeout(() => {
      setFormWarning((prev) => ({...prev, state: false }))
    }, 5000)
  }

  return (
    <div className="recurringForm-container">
      {incomes && expenses && savings &&
        <form onSubmit={handleSubmit} className="recurringForm-form">
          <button className="recurring-button" onClick={handleHidden} type="button">
            <h3>Add Yearly Finance</h3>
            {hidden  && <i className="bi bi-caret-up-fill" />}
            {!hidden  && <i className="bi bi-caret-down-fill" />}
          </button>
          <section className={`recurringForm ${hidden === true ? "hidden" : ""}`}>
            <span>
              <label htmlFor="category">Category</label>
              <select
                className="category recurring-input"
                id="category"
                name="category"
                value={formData.category}
                onChange={handleChange}>
                <option value="Income">Income</option>
                <option value="Expense">Expense</option>
                <option value="Saving">Saving</option>
              </select>
            </span>
            <span>
              <label htmlFor="name">Name</label>
              <input
                className="name recurring-input"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
              />
            </span>
            <span>
              <label htmlFor="type">Type</label>
              <input
                className="type recurring-input"
                id="type"
                name="type"
                value={formData.type}
                onChange={handleChange}
                disabled={formData.category === "Saving"}
              />
            </span>
            <span>
              <label htmlFor="frequency">Frequency</label>
              <select
                className="frequency recurring-input"
                id="frequency"
                name="frequency"
                value={formData.frequency}
                onChange={handleChange}>
                  {frequencyArray.map((item, idx) => <option key={idx} value={item}>{item}</option>)}
                </select>
            </span>
            <span>
              <label htmlFor="startDate">Start Date</label>
              <input
                className="start-date recurring-input"
                id="startDate"
                name="startDate"
                value={formData.startDate}
                onChange={handleChange}
                type="date"
              />
            </span>
            <span>
              <label htmlFor="endDate">End Date</label>
              <input
                className="end-date recurring-input"
                id="endDate"
                name="endDate"
                value={formData.endDate}
                onChange={handleChange}
                type="date"
              />
            </span>
            <span>
              <label htmlFor="expected">Expected</label>
              <input
                className="expected recurring-input"
                id="amount"
                name="amount"
                value={formData.amount}
                onChange={handleChange}
              />
            </span>
            <span className="recurring-button-container">
              <div></div>
              <button type="submit">Add</button>
            </span>
          </section>
        </form>
      }
      <div className="warning-popup-container">
        <div className={formWarning.state ? "warning-container" : "warning-container hidden"}><p>{formWarning.message}</p></div>
      </div>
    </div>
  )
}

export default ReccuringForm
