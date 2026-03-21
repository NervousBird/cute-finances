import { useState, useEffect } from "react"
import { getNextDate, isDateBetween } from "../../utils/datecalculations"
import { addUserSavingGoal, getUserSavingGoals, updateUserSavingGoal, deleteUserSavingGoal } from "firebase/firebaseCalls"
import type { DateRange, Finance, SavingGoal, SavingGoalObject } from "~/types/finances"
import "./styles.css"

type Props = {
  user: any
  dateRange: DateRange
  savings: Finance[]
}

type SavingStatistics = {
  type: string
  name: string
  amount: number
  target: number
  endDate: string
  reachedDate: string
  inTime: boolean
}

const frequencyArray = [
  'daily','weekly','fortnightly','monthly','fortmonthly','quarterly','bi-annually','annually',
]

export default function SavingGoals({ user, dateRange, savings }: Props) {
  //  TODO: load ALL the user saving goal items here, and then manage them (that way I can check if they already exist easily)
  const [formWarning, setFormWarning] = useState({ state: false, message: '' })
  const [goalType, setGoalType] = useState("")
  const [goalId, setGoalId] = useState<string>()

  const [formData, setFormData] = useState({ type: "", amount: 0, target: 0, frequency: "weekly", adding: 0, startDate: "", endDate: "" })
  const [savingTypes, setSavingsTypes] = useState<string[]>()
  const [savingStatistics, setSavingStatistics] = useState<SavingStatistics>({
    type: "",
    name: "",
    amount: 0,
    target: 0,
    endDate: "",
    reachedDate: "",
    inTime: false,
  })

  async function createNewGoal(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    const savingsInfo = await getUserSavingGoals(user.uid) // Get saving info or null
    const savingsTypes = savingsInfo.map(saving => saving.type)

    if(savingsTypes.includes(formData.type)) {
      const id = savingsInfo.filter(saving => saving.type === formData.type)[0].id
      const data = {
        type: formData.type,
        amount: Number(formData.amount),
        target: Number(formData.target),
        frequency: formData.frequency,
        adding: Number(formData.adding),
        startDate: formData.startDate,
        endDate: formData.endDate,
      }
      updateUserSavingGoal(user.uid, id, data)
    } else {
      const data = {
        type: formData.type,
        amount: Number(formData.amount),
        target: Number(formData.target),
        frequency: formData.frequency,
        adding: Number(formData.adding),
        startDate: formData.startDate,
        endDate: formData.endDate,
      }
      addUserSavingGoal(user.uid, data)
    }

    setFormData({ type: "", amount: 0, target: 0, frequency: "weekly", adding: 0, startDate: "", endDate: "" })
  }

  function checkWhenGoalReached(amount: number, startDate: string, frequency: string, adding: number, target: number) {
    let date = startDate
    let current = amount

    if(adding > 0) {
      for(current; current < target; current += adding) {
        const prevDate = date
        date = getNextDate(prevDate, frequency)
      }
      return date
    }
    return ""
  }

  async function calculateSavingStatistics(savingType: string) {
    const goals = await getUserSavingGoals(user.uid)
    const goalCheck = goals.filter(goal => goal.type === savingType)
    let goalData = {} as SavingGoal

    if(goalCheck.length > 0) {
      goalData = goalCheck[0]
      console.log("goalData: ", goalData)
    } else {
      goalData = {...formData, id: ""}
    }

    const { id, type, amount, adding, target, startDate, endDate, frequency } = goalData
    const savingItems = savings.filter(saving => saving.type === type) as Finance[]
    const currentAmount = savingItems.filter(saving => isDateBetween(saving.date, { startDate: startDate, endDate: dateRange.endDate })).reduce((accum, item) => (accum + item.actual), 0)
    let reachedDate = "never"
    let inTime = false

    setGoalId(id)

    if(goalData.endDate !== null) {
      savingItems.filter(saving => isDateBetween(saving.date, { startDate: startDate, endDate: endDate}))
    } else {
      savingItems.filter(saving => Number(new Date(saving.date)) >= Number(new Date(startDate)))
    }

    if(savingItems.length > 0) {
      reachedDate = checkWhenGoalReached(Number(amount), startDate, frequency, Number(adding), Number(target))
    }

    if(Number(new Date(reachedDate)) < Number(new Date(endDate))) {
      inTime = true
    }

    setSavingStatistics({ type: type, name: type, amount: currentAmount, target: target, endDate: endDate, reachedDate: reachedDate, inTime: inTime })
  }

  function deleteSavingGoal() {
    if(goalId) {
      deleteUserSavingGoal(user.uid, goalId)
    } else {
      setFormWarning({ state: true, message: "No goal exists to delete." })
      setTimeout(() => {
        setFormWarning((prev) => ({...prev, state: false}))
      }, 5000)
    }
    calculateSavingStatistics(goalType)
  }

  function handleChange(event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    const { name, value } = event.target
    setFormData((prev) => ({...prev, [name]: value}))
  }

  async function handleChangeGoalType(event: React.ChangeEvent<HTMLSelectElement>) {
    const { value } = event.target
    setGoalType(value)
    calculateSavingStatistics(value)
  }

  useEffect(() => {
    //  NOTE: also load the "saving-goals" database items
    if(savings) {
      const savingTypes = new Set(savings.map(saving => saving.type))
      const newArray = Array.from(savingTypes)
      setSavingsTypes(newArray)
    }
    calculateSavingStatistics(goalType)
  }, [savings, dateRange])

  return (
    <section className="summaries-savings-container">
      <h3>Savings Goals</h3>
      <form onSubmit={createNewGoal} className="add-goal-container">
        <h4>New Goal</h4>
        <label htmlFor="saving-goal-name">Name/Type</label>
        <input id="saving-goal-name" name="type" value={formData.type} onChange={handleChange} />
        <label htmlFor="saving-goal-current">Current Amount</label>
        <input id="saving-goal-current" name="amount" value={formData.amount} onChange={handleChange} type="number" />
        <label htmlFor="saving-goal-target">Target:</label>
        <input id="saving-goal-target" name="target" value={formData.target} onChange={handleChange} type="number" />
        <label htmlFor="saving-goal-frequency">Frequency</label>
        <select id="saving-goal-frequency" name="frequency" value={formData.frequency} onChange={handleChange}>
          {frequencyArray.map((item, idx) => <option key={idx} value={item}>{item}</option>)}
        </select>
        <label htmlFor="saving-goal-adding">Amount to Add</label>
        <input id="saving-goal-adding" name="adding" value={formData.adding} onChange={handleChange} type="number" />
        <label htmlFor="saving-goal-startingdate">Starting Date</label>
        <input id="saving-goal-startingdate" name="startDate" value={formData.startDate} onChange={handleChange} type="date" />
        <label htmlFor="saving-goal-endingdate">Ending Date</label>
        <input id="saving-goal-endingdate" name="endDate" value={formData.endDate} onChange={handleChange} type="date" />
        <button type="submit">Create</button>
      </form>
      {/* <div className="warning"></div> */}

      <div className="saving-target-stats-container">
        <div className="saving-target-selector">
          <label htmlFor="saving-goal-type-selector">Saving:</label>
          <select id="saving-goal-type-selector" name="type" value={goalType} onChange={handleChangeGoalType}>
            {/* TODO: need to make this include potential extra saving types that only exist on the database and not in finances */}
            {savingTypes && savingTypes.map((type,idx) =>
              <option key={idx} value={type}>{type}</option>
            )}
          </select>
        </div>
        <label>Current:</label>
        <p>{savingStatistics.amount}</p>
        <label>Target:</label>
        <p>{savingStatistics.target}</p>
        <label>Target Date:</label>
        <p>{(new Date(savingStatistics.endDate)).toDateString()}</p>
        <label>Reached By:</label>
        <p>{(new Date(savingStatistics.reachedDate)).toDateString()}</p>
        <label>Met in Time?</label>
        {savingStatistics.inTime && <p>Yes</p>}
        {!savingStatistics.inTime && <p>No</p>}
        <button className="delete-saving-goal" onClick={deleteSavingGoal}>Delete</button>
      </div>
      <div className="goal-warning-popup-container">
        <div className={formWarning.state ? "goal-warning-container" : "goal-warning-container hidden"}><p>{formWarning.message}</p></div>
      </div>
    </section>
  )
}
