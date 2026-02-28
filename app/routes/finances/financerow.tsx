import { useState, useEffect } from "react"
import type { FinanceObject } from "../../types/finances"

type Props = {
  finance: FinanceObject
}

export default function FinanceRow({ finance }: Props) {

  // convert prop into new type for the actual and difference values
  //

  return (
    <section>
      <div className="income_component">
        <form onSubmit={() => {}}>
          {/* <div className="warning">!</div> */}
          <input
            className="name"
            name="name"
            value={finance.name}
            onChange={() => {}}
            placeholder="name"
          />
          <input
            className="type"
            name="type"
            value={finance.type}
            onChange={() => {}}
            placeholder="type"
          />
          <select
            className="frequency"
            id="frequency"
            name="frequency"
            value={finance.frequency}
            onChange={() => {}}
          >
            <option value="daily">daily</option>
            <option value="weekly">weekly</option>
            <option value="fornightly">fortnightly</option>
            <option value="monthly">monthly</option>
            <option value="bi-monthly">fortmonthly</option>
            <option value="bi-yearly">bi-yearly</option>
            <option value="yearly">yearly</option>
          </select>
          <input
            className="date"
            name="date"
            value={"2026-02-28"}
            onChange={() => {}}
            type="date"
            placeholder="starting date"
          />
          <input
            className="expected"
            name="expected"
            value={finance.amount}
            onChange={() => {}}
            placeholder="expected"
          />
          <span className="actual">$</span>
          <span className="difference">$</span>
          <input
            className="note"
            name="note"
            value={finance.note}
            onChange={() => {}}
            placeholder="note"
          />
          {/* <button type="submit">✔</button> */}
        </form>
      </div>
    </section>
  )
}
