
export type DateRange = {
  startDate: string
  endDate: string
}

export interface FinanceObject {
  name: string
  type: string
  frequency: string
  date: string
  amount: number
  notes: string
  uid: string
}

export interface Finance extends FinanceObject {
  actual: number
  difference: number
}

export interface SavingGoal extends SavingGoalObject {
  id: string
}

export interface SavingGoalObject {
  type: string
  amount: number
  adding: number
  target: number
  frequency: string
  startDate: string
  endDate: string
}
