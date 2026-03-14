import type { FinanceObject } from "~/types/finances"
import { isDateBetween, getNextDate } from "./datecalculations"

export function calculateActualValue(finance: FinanceObject, transactions: FinanceObject[]): number {
  const dates = {
    startDate: finance.date,
    endDate: getNextDate(finance.date, finance.frequency),
  }
  const transactionsArray = transactions.filter((transaction) => transaction.type === finance.type)
    .filter((transaction) => isDateBetween(transaction.date, dates))
    .map((transaction) => transaction.amount)
  if(transactionsArray.length > 0) {
    const result = transactionsArray.reduce((a, b) => a + b)
    return result
  }
  return finance.amount
}
