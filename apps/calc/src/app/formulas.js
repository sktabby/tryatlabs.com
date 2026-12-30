// Every calculation on the site, as plain functions without any page code.

export function emi(principal, yearlyRate, months) {
  const r = yearlyRate / 1200;
  if (r === 0) return principal / months;
  const f = (1 + r) ** months;
  return (principal * r * f) / (f - 1);
}

/** Loan balance after each year: [{ year, principal, interest, balance }] */
export function loanSchedule(principal, yearlyRate, months) {
  const pay = emi(principal, yearlyRate, months);
  const r = yearlyRate / 1200;
  const rows = [];
  let balance = principal;
  let year = { principal: 0, interest: 0 };
  for (let m = 1; m <= months; m++) {
    const interest = balance * r;
    const part = pay - interest;
    balance = Math.max(0, balance - part);
    year.principal += part;
    year.interest += interest;
    if (m % 12 === 0 || m === months) {
      rows.push({ year: Math.ceil(m / 12), ...year, balance: m === months ? 0 : balance });
      year = { principal: 0, interest: 0 };
    }
  }
  return rows;
}

/** Largest loan that a monthly payment can repay. */
export function loanFromEmi(payment, yearlyRate, months) {
  const r = yearlyRate / 1200;
  if (r === 0) return payment * months;
  return (payment * (1 - (1 + r) ** -months)) / r;
}

/** Monthly investment made at the start of each month; it can go up once a year. */
export function sip(monthly, yearlyRate, years, stepUp = 0) {
  const r = yearlyRate / 1200;
  const rows = [];
  let invested = 0;
  let value = 0;
  let amount = monthly;
  for (let y = 1; y <= years; y++) {
    for (let m = 0; m < 12; m++) {
      invested += amount;
      value = (value + amount) * (1 + r);
    }
    rows.push({ year: y, invested, value });
    amount *= 1 + stepUp / 100;
  }
  return { invested, value, rows };
}

export const compound = (principal, yearlyRate, years, timesPerYear = 1) =>
  principal * (1 + yearlyRate / 100 / timesPerYear) ** (timesPerYear * years);

/** Bank recurring deposit with interest compounded every quarter. */
export function rd(monthly, yearlyRate, months) {
  let value = 0;
  for (let left = months; left >= 1; left--) value += monthly * (1 + yearlyRate / 400) ** (left / 3);
  return { invested: monthly * months, value };
}

/** PPF with one deposit at the start of each year. */
export function ppf(yearly, rate, years) {
  const rows = [];
  let balance = 0;
  for (let y = 1; y <= years; y++) {
    const interest = (balance + yearly) * (rate / 100);
    balance += yearly + interest;
    rows.push({ year: y, interest, balance });
  }
  return { invested: yearly * years, value: balance, rows };
}

export function gst(amount, rate, mode) {
  const net = mode === "remove" ? amount / (1 + rate / 100) : amount;
  const tax = (net * rate) / 100;
  return { net, tax, total: net + tax };
}

const parts = (iso) => iso.split("-").map(Number);
const utc = (y, m, d) => Date.UTC(y, m - 1, d);
const daysInMonth = (y, m) => new Date(Date.UTC(y, m, 0)).getUTCDate();

/** Completed years, months and days between two YYYY-MM-DD dates. */
export function age(birth, on) {
  const [by, bm, bd] = parts(birth);
  const [oy, om, od] = parts(on);
  let months = (oy - by) * 12 + om - bm;
  if (od < Math.min(bd, daysInMonth(oy, om))) months -= 1;
  // The last monthly birthday, moved to the month's end where the day does not exist.
  const total = by * 12 + (bm - 1) + months;
  const ay = Math.floor(total / 12);
  const am = (total % 12) + 1;
  const anchor = utc(ay, am, Math.min(bd, daysInMonth(ay, am)));
  const birthdayIn = (y) => utc(y, bm, Math.min(bd, daysInMonth(y, bm)));
  const now = utc(oy, om, od);
  const next = birthdayIn(oy) >= now ? birthdayIn(oy) : birthdayIn(oy + 1);
  return {
    years: Math.floor(months / 12),
    months: months % 12,
    days: Math.round((now - anchor) / 864e5),
    totalDays: Math.round((now - utc(by, bm, bd)) / 864e5),
    nextIn: Math.round((next - now) / 864e5),
  };
}
