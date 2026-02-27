


export default function FinanceRow() {

  return (
    <section>
      <div className="income_component">
        <form onSubmit={() => {}}>
          {/* <div className="warning">!</div> */}
          <input
            className="name"
            name="name"
            value={"$"}
            onChange={() => {}}
            placeholder="name"
          />
          <input
            className="type"
            name="type"
            value={"$"}
            onChange={() => {}}
            placeholder="type"
          />
          <select
            className="frequency"
            id="frequency"
            name="frequency"
            value={"$"}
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
            value={"$"}
            onChange={() => {}}
            type="date"
            placeholder="starting date"
          />
          <input
            className="expected"
            name="expected"
            value={"$"}
            onChange={() => {}}
            placeholder="expected"
          />
          <span className="actual">$</span>
          <span className="difference">$</span>
          <input
            className="notes"
            name="notes"
            value={"$"}
            onChange={() => {}}
            placeholder="notes"
          />
          {/* <button type="submit">✔</button> */}
        </form>
      </div>
    </section>
  )
}
