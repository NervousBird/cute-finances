interface DateRange {
  startDate: string
  endDate: string
  [date: string]: string
}

// Check if date is between two other dates
export function isDateBetween(dateToCheck: string, dateRange: DateRange): boolean {
  const result =
    new Date(dateToCheck) >= new Date(dateRange.startDate) &&
    new Date(dateToCheck) <= new Date(dateRange.endDate)
  return result
}

// Return dates as the actual month
export function getMonthAsWord(dateRange: DateRange): string[] {
  const dateMonths = {
    startDate: new Date(dateRange.startDate).toLocaleString('default', {
      month: 'long',
    }),
    endDate: new Date(dateRange.endDate).toLocaleString('default', {
      month: 'long',
    }),
  }

  //  NOTE: could also make a set to remove duplicate and then just a map function on the front end to remove checking
  return [...new Set(Object.values(dateMonths))]
}

// Used for navigating by dates, returns date as string based on monthly (first to last of month) or custom (any day in the month)
export function changeDatesByMonth(
  direction: string, // going forward a month or back a month
  dateRange: DateRange, // the current displayed months
  type: string, // always first and last day of month, or specific dates within the month
): DateRange {
  let newDates = { startDate: '', endDate: '' }

  Object.keys(dateRange).forEach((date: string) => {
    let [ year, month, day ] = dateRange[date].split('-')

    if (direction === 'back') {
      if (month === '01') {
        month = '12'
        year = (Number(year) - 1).toString()
      } else {
        month = padDate(Number(month) - 1)
      }
    } else {
      if (month === '12') {
        month = '01'
        year = (Number(year) + 1).toString()
      } else {
        month = padDate(Number(month) + 1)
      }
    }

    if (type === 'monthly') {
      day =
        date === 'startDate'
          ? '01'
          : padDate(new Date(Number(year), Number(month), 0).getDate())
      newDates = { ...newDates, [date]: `${year}-${month}-${day}` }
    }

    if (type === 'specific') {
      if (month === '02') {
        day =
          Number(day) > 29
            ? padDate(new Date(Number(year), Number(month), 0).getDate())
            : day
        newDates = { ...newDates, [date]: `${year}-${month}-${day}` }
      } else {
        day =
          day === '31'
            ? padDate(new Date(Number(year), Number(month), 0).getDate())
            : day
        newDates = { ...newDates, [date]: `${year}-${month}-${day}` }
      }
    }
  })

  return newDates
}

// Get array of dates to add for recurring entry
export function getDatesToAdd(
  dateRange: DateRange,
  frequency: string,
): string[] {
  let datesArray
  console.log(dateRange, frequency)

  switch (frequency) {
    case 'daily':
      datesArray = getDatesByDay(dateRange, 1)
      return datesArray
    case 'weekly':
      datesArray = getDatesByDay(dateRange, 7)
      return datesArray
    case 'fortnightly':
      datesArray = getDatesByDay(dateRange, 14)
      return datesArray
    case 'monthly':
      datesArray = getDatesByMonth(dateRange, 1)
      return datesArray
    case 'fortmonthly':
      datesArray = getDatesByMonth(dateRange, 2)
      return datesArray
    case 'quarterly':
      datesArray = getDatesByMonth(dateRange, 4)
      return datesArray
    case 'bi-annually':
      datesArray = getDatesByMonth(dateRange, 6)
      return datesArray
    case 'annually':
      datesArray = getDatesByMonth(dateRange, 12)
      return datesArray
    default:
      return []
  }
}

// Return array of dates between the start date by the number of days
function getDatesByDay(dateRange: DateRange, days: number): string[] {
  const datesArray = [dateRange.startDate]
  const [year, month, day] = dateRange.startDate.split('-')

  const endDate = new Date(dateRange.endDate)
  let currentDate = new Date(dateRange.startDate)
  let currentMonth = Number(month)
  let currentDay = Number(day)
  let currentYear = Number(year)

  while (currentDate < endDate) {
    const finalDay = new Date(Number(currentYear), Number(currentMonth), 0).getDate()
    const nextMonth = currentMonth + 1
    let nextDay = currentDay + days

    if (nextDay > finalDay) {
      nextDay = nextDay - finalDay
      currentMonth = nextMonth
      const newMonth = padDate(currentMonth)

      if (Number(newMonth) > 12) {
        break
      }

      datesArray.push(`${year}-${newMonth}-${padDate(nextDay)}`)
    } else {
      datesArray.push(`${year}-${padDate(currentMonth)}-${padDate(nextDay)}`)
    }
    currentDate = new Date(datesArray[datesArray.length - 1])
    currentDay = nextDay
  }

  const finalDate = new Date(
    datesArray[datesArray.length - 1].split('-').reverse().join('-'),
  )
  if (finalDate > endDate) {
    datesArray.pop()
  }

  return datesArray
}

// Return array of dates between the start date by the number of months
function getDatesByMonth(dateRange: DateRange, months: number): string[] {
  const datesArray = [dateRange.startDate]
  const [year, month, day] = dateRange.startDate.split('-')

  const endDate = new Date(dateRange.endDate)
  const currentDay = Number(day)

  let currentDate = new Date(dateRange.startDate)
  let currentMonth = Number(month)

  while (currentDate < endDate) {
    const nextMonth = currentMonth + months

    if (Number(currentMonth) > 12) {
      break
    }

    const finalDay = new Date(Number(year), nextMonth, 0).getDate()

    if (currentDay > finalDay) {
      datesArray.push(`${year}-${padDate(currentMonth)}-${padDate(finalDay)}`)
    } else {
      datesArray.push(`${year}-${padDate(currentMonth)}-${padDate(currentDay)}`)
    }

    currentDate = new Date(Number(year), currentMonth, Number(day))
    currentMonth = nextMonth
  }

  return datesArray
}

// Get singular date based off next day or month
export function getNextDate(startDate: string, frequency: string): string {
  let nextDate
  switch (frequency) {
    case 'daily':
      nextDate = getDateByDays(startDate, 0)
      return nextDate
    case 'weekly':
      nextDate = getDateByDays(startDate, 6)
      return nextDate
    case 'fortnightly':
      nextDate = getDateByDays(startDate, 13)
      return nextDate
    case 'monthly':
      startDate = getDateByMonths(startDate, 1)
      return startDate
    case 'fortmonthly':
      startDate = getDateByMonths(startDate, 2)
      return startDate
    case 'quarterly':
      startDate = getDateByMonths(startDate, 4)
      return startDate
    case 'bi-annually':
      startDate = getDateByMonths(startDate, 6)
      return startDate
    case 'annually':
      startDate = getDateByMonths(startDate, 12)
      return startDate
    default:
      return 'Error getting next date.'
  }
}

// Return a single date x amount of days
function getDateByDays(startDate: string, days: number): string {
  const [year, month, day] = startDate.split('-')

  const nextDay = Number(day) + days
  const finalDay = new Date(Number(year), Number(month), 0).getDate()

  if (nextDay > finalDay) {
    const remainder = nextDay - finalDay
    const updatedMonth = Number(month) + 1 > 12 ? 1 : Number(month) + 1
    const updatedYear = updatedMonth === 1 ? year + 1 : year

    const date = `${updatedYear}-${padDate(updatedMonth)}-${padDate(remainder)}`
    return date
  } else {
    const date = `${year}-${month}-${padDate(nextDay)}`
    return date
  }
}

// Return a single date by x amount of months
function getDateByMonths(startDate: string, months: number): string {
  const [year, month, day] = startDate.split('-')

  let nextMonth = Number(month) + months
  let nextYear = Number(year)

  if (nextMonth > 12) {
    nextMonth = Number(month) + months - 12
    nextYear = Number(year) + 1
  }

  const thisFinalDay = new Date(Number(year), Number(month), 0).getDate()
  const nextFinalDay = new Date(Number(year), Number(nextMonth), 0).getDate()

  if (Number(day) > nextFinalDay) {
    const date = `${nextYear}-${padDate(nextMonth)}-${padDate(nextFinalDay - 1)}`
    return date
  }

  if (day === '01') {
    const date = `${nextYear}-${nextMonth}-${padDate(thisFinalDay)}`
    return date
  }

  const date = `${nextYear}-${padDate(nextMonth)}-${padDate(Number(day) - 1)}`
  return date
}

export function padDate(date: number): string {
  return date.toString().padStart(2, '0')
}
