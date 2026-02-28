
type TimeStamp = {
  nanoseconds: number
  seconds: number
}

export interface FinanceObject {
  name: string
  type: string
  frequency: string
  date: Date
  amount: number
  note: string
  uid: string
}

export interface Finance extends FinanceObject {
  actual: number
  difference: number
}
