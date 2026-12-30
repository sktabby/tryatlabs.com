// One entry per calculator. The page, menu, sitemap and guide are built from this list.
// Field kinds: money, percent, number, select, date. Result kinds: money, percent, number, text.
// `example` builds its sentence from the calculator's own result, so the text cannot disagree with the tool.
import { age, compound, emi, gst, loanFromEmi, loanSchedule, ppf, rd, sip } from "./formulas.js";

const yearsField = (value, max = 40, label = "Time") => ({ key: "years", label, kind: "number", unit: "years", value, min: 1, max, step: 1, whole: true });
const rateField = (value, max = 30, label = "Interest rate (per year)") => ({ key: "rate", label, kind: "percent", value, min: 0, max, step: 0.1 });
const growthResult = (label, r) => ({
  main: { label, kind: "money", value: r.value },
  rows: [
    { label: "You put in", kind: "money", value: r.invested },
    { label: "Growth", kind: "money", value: r.value - r.invested },
  ],
});

export const CALCULATORS = [
  {
    slug: "emi-calculator",
    group: "Loans",
    name: "EMI Calculator",
    short: "Monthly payment for a home, car or personal loan.",
    seoTitle: "EMI Calculator — Home, Car and Personal Loan EMI",
    seoDescription: "Work out your monthly loan EMI, total interest and the balance after every year. Free, with no phone number or sign-up.",
    fields: [
      { key: "amount", label: "Loan amount", kind: "money", value: 1000000, min: 1000, max: 100000000, slide: [50000, 10000000, 50000] },
      rateField(8.5),
      yearsField(20, 40, "Loan time"),
    ],
    compute({ amount, rate, years }) {
      const pay = emi(amount, rate, years * 12);
      const total = pay * years * 12;
      return {
        main: { label: "Monthly EMI", kind: "money", value: pay },
        rows: [
          { label: "Total interest", kind: "money", value: total - amount },
          { label: "Total you repay", kind: "money", value: total },
        ],
        table: {
          title: "Year by year",
          head: ["Year", "Loan repaid", "Interest", "Still owed"],
          rows: loanSchedule(amount, rate, years * 12).map((r) => [r.year, r.principal, r.interest, r.balance]),
        },
      };
    },
    intro: "An EMI is the fixed amount you pay each month until a loan is finished. At first most of it is interest. The part that repays the loan grows every month.",
    formula: "EMI = P × r × (1 + r)ⁿ ÷ ((1 + r)ⁿ − 1), where P is the loan, r is the yearly rate ÷ 12 ÷ 100 and n is the number of months.",
    example: (m, r) => `Borrowing ${m(1000000)} at 8.5% for 20 years costs ${m(r.main.value)} a month. You repay ${m(r.rows[1].value)} in total, so the interest of ${m(r.rows[0].value)} is more than the loan itself.`,
    tips: [
      "Compare the total interest, not only the EMI. A longer loan has a smaller EMI but costs much more.",
      "An early part-payment saves the most, because interest is highest in the first years.",
      "Ask for the APR or annual cost. Processing fees and insurance are not included in the EMI.",
    ],
    faq: [
      { q: "Why is my bank’s EMI slightly different?", a: "Banks round the EMI, may count days instead of months, and may add interest for the days before your first EMI. The difference should be small." },
      { q: "What happens if my rate is floating?", a: "The EMI or the loan time changes when the rate changes. Try the calculator with a rate 1 or 2 points higher to see whether you could still pay." },
    ],
  },
  {
    slug: "loan-eligibility-calculator",
    group: "Loans",
    name: "Loan Eligibility Calculator",
    short: "How large a loan your income can support.",
    seoTitle: "Loan Eligibility Calculator — How Much Can I Borrow?",
    seoDescription: "Estimate the largest loan your monthly income can support after your current EMIs. Free, private and without a credit check.",
    fields: [
      { key: "income", label: "Monthly take-home income", kind: "money", value: 60000, min: 1000, max: 100000000, slide: [10000, 500000, 5000] },
      { key: "current", label: "EMIs you already pay", kind: "money", value: 5000, min: 0, max: 100000000, slide: [0, 200000, 1000] },
      { key: "share", label: "Share of income for all EMIs", kind: "percent", value: 45, min: 10, max: 70, step: 1 },
      rateField(9),
      yearsField(20, 40, "Loan time"),
    ],
    compute({ income, current, share, rate, years }) {
      const room = Math.max(0, (income * share) / 100 - current);
      return {
        main: { label: "Estimated loan", kind: "money", value: loanFromEmi(room, rate, years * 12) },
        rows: [
          { label: "New EMI you can add", kind: "money", value: room },
          { label: "Left after all EMIs", kind: "money", value: income - current - room },
        ],
        note: room === 0 ? "Your current EMIs already use the full share of income you chose." : "",
      };
    },
    intro: "Lenders usually let only part of your income go to EMIs, so there is enough left for living costs. This estimate turns that share into a loan amount.",
    formula: "New EMI = income × share − current EMIs. The loan is the amount which that EMI repays in the chosen time at the chosen rate.",
    example: (m, r) => `With ${m(60000)} a month, ${m(5000)} in current EMIs and a 45% limit, there is room for a new EMI of ${m(r.rows[0].value)}. At 9% for 20 years that repays about ${m(r.main.value)}.`,
    tips: [
      "Lenders often use a limit of around 40% to 50%, but each one has its own rules.",
      "The largest loan you can get is not always one you can live with. Try 30% as a safer plan.",
      "Closing a small loan first can raise this figure a lot.",
    ],
    faq: [
      { q: "Will a bank give me this amount?", a: "Not necessarily. The bank also checks your credit score, age, job and the property or car. Use this for planning, not as an offer." },
      { q: "Do you share my income with lenders?", a: "No. The sum is done in your browser. Your figures are not sent to us or to any lender." },
    ],
  },
  {
    slug: "sip-calculator",
    group: "Saving and investing",
    name: "SIP Calculator",
    short: "What a monthly investment could grow to.",
    seoTitle: "SIP Calculator with Yearly Step-Up",
    seoDescription: "See what a monthly SIP could grow to, with an optional yearly increase and a year-by-year table. Free and without sign-up.",
    fields: [
      { key: "amount", label: "Monthly investment", kind: "money", value: 5000, min: 100, max: 10000000, slide: [500, 100000, 500] },
      rateField(12, 30, "Expected return (per year)"),
      yearsField(10),
      { key: "step", label: "Increase every year by", kind: "percent", value: 0, min: 0, max: 50, step: 1 },
    ],
    compute({ amount, rate, years, step }) {
      const r = sip(amount, rate, years, step);
      return {
        ...growthResult("Estimated value", r),
        table: { title: "Year by year", head: ["Year", "You put in", "Estimated value"], rows: r.rows.map((x) => [x.year, x.invested, x.value]) },
      };
    },
    intro: "A SIP invests the same amount every month. Over a long time the growth on earlier growth can become larger than the money you put in.",
    formula: "Each month: value = (value + investment) × (1 + r), where r is the yearly return ÷ 12 ÷ 100. The investment is made at the start of the month.",
    example: (m, r) => `${m(5000)} a month for 10 years at 12% is ${m(r.rows[0].value)} invested, with an estimated value of ${m(r.main.value)}. Real returns go up and down and could be lower.`,
    tips: [
      "12% is only the starting figure on this page, not a promise. Try 8% as well before you make a plan.",
      "A yearly increase of 5% to 10%, in line with a pay rise, makes a large difference over 15 years or more.",
      "Remember inflation. At 6% a year, prices about double in 12 years.",
    ],
    faq: [
      { q: "Is a SIP return guaranteed?", a: "No. Mutual funds depend on the market and you can lose money, especially over a few years. This calculator uses one steady rate, which never happens in real life." },
      { q: "Are tax and fund costs included?", a: "No. Use a return after costs for a fairer picture, and check the current tax rules before you sell." },
    ],
  },
  {
    slug: "lumpsum-calculator",
    group: "Saving and investing",
    name: "Lumpsum Calculator",
    short: "Growth of one investment left alone for years.",
    seoTitle: "Lumpsum Calculator — Growth of a One-Time Investment",
    seoDescription: "Estimate what a one-time investment could be worth after some years, with a year-by-year table. Free and without sign-up.",
    fields: [
      { key: "amount", label: "Amount invested once", kind: "money", value: 100000, min: 100, max: 1000000000, slide: [5000, 5000000, 5000] },
      rateField(12, 30, "Expected return (per year)"),
      yearsField(10),
    ],
    compute({ amount, rate, years }) {
      return {
        ...growthResult("Estimated value", { invested: amount, value: compound(amount, rate, years) }),
        table: { title: "Year by year", head: ["Year", "Estimated value"], rows: Array.from({ length: years }, (_, i) => [i + 1, compound(amount, rate, i + 1)]) },
      };
    },
    intro: "Use this for money you invest once and leave alone, such as a bonus. Growth is added every year and then grows too.",
    formula: "Value = P × (1 + rate ÷ 100)ʸ, where P is the amount and y is the number of years.",
    example: (m, r) => `${m(100000)} at 12% for 10 years would become ${m(r.main.value)}. The last year alone adds more than the first two years together.`,
    tips: [
      "The rule of 72: divide 72 by the rate to see roughly how many years it takes to double. At 12% that is about 6 years.",
      "Keep money for emergencies and for the next few years out of the share market.",
      "Time matters more than small differences in the rate. Compare 10 and 20 years here.",
    ],
    faq: [
      { q: "Should I invest all at once or monthly?", a: "Investing at once gives the money more time, but a fall just after you start hurts more. Spreading it lowers that risk. It depends on how you would feel about a fall." },
      { q: "Can I use this for an FD?", a: "Use the FD Calculator, because banks usually add interest every quarter instead of every year." },
    ],
  },
  {
    slug: "fd-calculator",
    group: "Saving and investing",
    name: "FD Calculator",
    short: "Fixed deposit value on the day it ends.",
    seoTitle: "FD Calculator — Fixed Deposit Maturity and Interest",
    seoDescription: "Find the maturity amount and interest of a fixed deposit with quarterly, monthly, half-yearly or yearly compounding. Free.",
    fields: [
      { key: "amount", label: "Deposit", kind: "money", value: 100000, min: 100, max: 1000000000, slide: [5000, 5000000, 5000] },
      rateField(7, 20),
      { key: "months", label: "Time", kind: "number", unit: "months", value: 60, min: 1, max: 240, step: 1, whole: true },
      { key: "freq", label: "Interest is added", kind: "select", value: "4", options: [["4", "Every quarter (most banks)"], ["12", "Every month"], ["2", "Every half-year"], ["1", "Every year"]] },
    ],
    compute({ amount, rate, months, freq }) {
      const n = Number(freq);
      const r = growthResult("Amount at the end", { invested: amount, value: compound(amount, rate, months / 12, n) });
      r.rows.push({ label: "Real yearly yield", kind: "percent", value: (compound(1, rate, 1, n) - 1) * 100 });
      return r;
    },
    intro: "A fixed deposit pays an agreed rate for an agreed time. If interest stays in the deposit, it earns interest too.",
    formula: "Amount = P × (1 + rate ÷ (100 × k))^(k × years), where k is how many times a year interest is added.",
    example: (m, r) => `${m(100000)} at 7% for 60 months with quarterly interest becomes ${m(r.main.value)}, which is ${m(r.rows[1].value)} in interest.`,
    tips: [
      "Closing a deposit early usually means a lower rate and a small penalty.",
      "Several smaller deposits let you break only one of them in an emergency.",
      "Check the deposit insurance limit for one bank before placing a large amount.",
    ],
    faq: [
      { q: "Is tax taken from FD interest?", a: "In India, FD interest is taxable and banks deduct TDS above a yearly limit. This page shows the amount before tax." },
      { q: "Why is the yearly yield higher than the rate?", a: "Interest added during the year earns interest itself. At 7% added every quarter, the real yield is about 7.19%." },
    ],
  },
  {
    slug: "rd-calculator",
    group: "Saving and investing",
    name: "RD Calculator",
    short: "Recurring deposit value from monthly savings.",
    seoTitle: "RD Calculator — Recurring Deposit Maturity Amount",
    seoDescription: "Find what a monthly recurring deposit will pay at the end, with quarterly compounding as used by most Indian banks. Free.",
    fields: [
      { key: "amount", label: "Deposit every month", kind: "money", value: 5000, min: 100, max: 10000000, slide: [500, 100000, 500] },
      rateField(6.7, 20),
      { key: "months", label: "Time", kind: "number", unit: "months", value: 60, min: 6, max: 120, step: 1, whole: true },
    ],
    compute: ({ amount, rate, months }) => growthResult("Amount at the end", rd(amount, rate, months)),
    intro: "In a recurring deposit you save the same amount every month at a fixed rate. It suits a goal with a date, such as school fees.",
    formula: "Each deposit grows separately: P × (1 + rate ÷ 400)^(months left ÷ 3). The results are added together.",
    example: (m, r) => `Saving ${m(5000)} a month for 60 months at 6.7% gives ${m(r.main.value)}. You put in ${m(r.rows[0].value)} and earn ${m(r.rows[1].value)}.`,
    tips: [
      "The first deposit earns interest for the whole time and the last for only one month. That is why an RD earns less than an FD of the same total.",
      "Set up an automatic transfer. Late deposits can bring a small penalty.",
      "If you already have the full amount, compare it with an FD.",
    ],
    faq: [
      { q: "Is an RD safer than a SIP?", a: "An RD pays a rate that is fixed when you open it. A SIP in a mutual fund can earn more or lose money." },
      { q: "Is RD interest taxed?", a: "In India it is taxed like FD interest. The amount here is before tax." },
    ],
  },
  {
    slug: "ppf-calculator",
    group: "Saving and investing",
    name: "PPF Calculator",
    short: "Public Provident Fund balance after 15 years or more.",
    seoTitle: "PPF Calculator — 15-Year Maturity at 7.1%",
    seoDescription: "Estimate your PPF balance after 15, 20 or 25 years with a year-by-year table. Uses 7.1%, and you can change the rate. Free.",
    fields: [
      { key: "amount", label: "Deposit every year", kind: "money", value: 150000, min: 500, max: 150000, slide: [500, 150000, 500] },
      rateField(7.1, 12),
      { key: "years", label: "Time", kind: "select", value: "15", options: [["15", "15 years"], ["20", "20 years"], ["25", "25 years"], ["30", "30 years"]] },
    ],
    inr: true,
    compute({ amount, rate, years }) {
      const r = ppf(amount, rate, Number(years));
      return {
        ...growthResult("Balance at the end", r),
        table: { title: "Year by year", head: ["Year", "Interest", "Balance"], rows: r.rows.map((x) => [x.year, x.interest, x.balance]) },
      };
    },
    intro: "PPF is a long-term savings scheme of the Indian government. You can deposit ₹500 to ₹1.5 lakh in a financial year. An account runs for 15 years and can be extended in blocks of 5.",
    formula: "Each year: balance = (balance + deposit) × (1 + rate ÷ 100). This assumes one deposit at the start of April every year.",
    example: (m, r) => `Depositing ${m(150000)} every year at 7.1% gives ${m(r.main.value)} after 15 years, from ${m(r.rows[0].value)} of your own money.`,
    tips: [
      "Interest is based on the lowest balance between the 5th and the end of each month. Deposit by the 5th to earn for that month.",
      "The government reviews the rate every quarter. It was 7.1% for October to December 2026, so check the latest rate.",
      "Monthly deposits earn a little less than one deposit in early April.",
    ],
    faq: [
      { q: "Can I take money out before 15 years?", a: "Partly. Rules allow a limited withdrawal after some years and loans in the early years. Ask your bank or post office for the current conditions." },
      { q: "Is PPF interest taxed?", a: "PPF interest and the final amount are tax-free under current Indian rules. Whether the deposit reduces your tax depends on the tax regime you choose." },
    ],
  },
  {
    slug: "gst-calculator",
    group: "Tax and shopping",
    name: "GST Calculator",
    short: "Add GST to a price or take it out.",
    seoTitle: "GST Calculator — Add or Remove GST at 5%, 18%, 40%",
    seoDescription: "Add GST to a price or find the GST inside a total. Shows CGST, SGST and IGST for 5%, 18%, 40% or any rate. Free.",
    fields: [
      { key: "mode", label: "I want to", kind: "select", value: "add", options: [["add", "Add GST to a price"], ["remove", "Find the GST inside a total"]] },
      { key: "amount", label: "Amount", kind: "money", value: 1000, min: 0, max: 1000000000 },
      { key: "slab", label: "GST rate", kind: "select", value: "18", options: [["3", "3% (gold and silver)"], ["5", "5%"], ["18", "18%"], ["40", "40%"], ["other", "Another rate"]] },
      { key: "other", label: "Your rate", kind: "percent", value: 12, min: 0, max: 100, step: 0.25, when: (v) => v.slab === "other" },
    ],
    inr: true,
    compute({ mode, amount, slab, other }) {
      const r = gst(amount, slab === "other" ? other : Number(slab), mode);
      return {
        exact: true,
        main: mode === "add" ? { label: "Price with GST", kind: "money", value: r.total } : { label: "Price before GST", kind: "money", value: r.net },
        rows: [
          { label: "GST (IGST)", kind: "money", value: r.tax },
          { label: "or CGST", kind: "money", value: r.tax / 2 },
          { label: "and SGST", kind: "money", value: r.tax / 2 },
          mode === "add" ? { label: "Price before GST", kind: "money", value: r.net } : { label: "Price with GST", kind: "money", value: r.total },
        ],
      };
    },
    intro: "Use Add when you make a bill and Find when a price already includes GST. Since 22 September 2025, most goods and services in India are taxed at 5% or 18%, with 40% for some luxury and harmful goods.",
    formula: "Add: GST = price × rate ÷ 100. Find: price before GST = total ÷ (1 + rate ÷ 100).",
    example: (m, r) => `A price of ${m(1000)} at 18% becomes ${m(r.main.value)}. The GST is ${m(r.rows[0].value)}: either IGST, or ${m(r.rows[1].value)} CGST plus ${m(r.rows[2].value)} SGST.`,
    tips: [
      "Do not take 18% off the total to remove GST. 18% of ₹1,180 is ₹212.40, but the GST inside it is ₹180.",
      "A sale within one state has CGST and SGST. A sale to another state has IGST.",
      "Rates depend on the product’s HSN or SAC code. Check the CBIC website if you are not sure.",
    ],
    faq: [
      { q: "What happened to the 12% and 28% rates?", a: "Most items moved to 5%, 18% or 40% when the rates changed on 22 September 2025. For an older bill, choose Another rate and type 12 or 28." },
      { q: "Can I use it for VAT in another country?", a: "The sum is the same. Choose Another rate and read the GST line as VAT." },
    ],
  },
  {
    slug: "discount-calculator",
    group: "Tax and shopping",
    name: "Discount Calculator",
    short: "The final price after one or two discounts.",
    seoTitle: "Discount Calculator — Final Price After % Off",
    seoDescription: "Find the sale price and how much you save after one or two discounts, such as 50% plus an extra 20%. Free and instant.",
    fields: [
      { key: "amount", label: "Original price", kind: "money", value: 2000, min: 0, max: 1000000000 },
      { key: "off", label: "Discount", kind: "percent", value: 50, min: 0, max: 100, step: 1 },
      { key: "extra", label: "Extra discount", kind: "percent", value: 20, min: 0, max: 100, step: 1 },
    ],
    compute({ amount, off, extra }) {
      const pay = amount * (1 - off / 100) * (1 - extra / 100);
      return {
        exact: true,
        main: { label: "You pay", kind: "money", value: pay },
        rows: [
          { label: "You save", kind: "money", value: amount - pay },
          { label: "Real total discount", kind: "percent", value: amount ? (1 - pay / amount) * 100 : 0 },
        ],
      };
    },
    intro: "“50% + 20% off” is not 70% off. The second discount applies to the lower price, so the real saving is smaller than it sounds.",
    formula: "Final price = price × (1 − first ÷ 100) × (1 − extra ÷ 100).",
    example: (m, r) => `${m(2000)} with 50% off is ${m(1000)}. An extra 20% off that leaves ${m(r.main.value)}, so the real discount is ${r.rows[1].value.toFixed(0)}%.`,
    tips: [
      "Set the extra discount to 0 when there is only one.",
      "Compare the final price with other shops. Some raise the original price before a sale.",
      "Add delivery charges before deciding which offer is cheaper.",
    ],
    faq: [
      { q: "Does the order of the discounts matter?", a: "No. 50% then 20% gives the same price as 20% then 50%. A fixed coupon, such as ₹200 off, does depend on the order." },
      { q: "How much is “buy 2, get 1 free”?", a: "You pay for two of three, which is 33.3% off each one, if you need all three." },
    ],
  },
  {
    slug: "percentage-calculator",
    group: "Everyday",
    name: "Percentage Calculator",
    short: "Percent of a number, marks and percent change.",
    seoTitle: "Percentage Calculator — Marks, Percent Of and Change",
    seoDescription: "Find a percentage of a number, turn marks into a percentage, or work out a percentage increase or decrease. Free and instant.",
    fields: [
      { key: "mode", label: "I want to find", kind: "select", value: "is", options: [["is", "Marks: A is what percent of B"], ["of", "A percent of B"], ["change", "Change from A to B"]] },
      { key: "a", label: "A", kind: "number", value: 432, min: -1e12, max: 1e12, step: "any" },
      { key: "b", label: "B", kind: "number", value: 500, min: -1e12, max: 1e12, step: "any" },
    ],
    compute({ mode, a, b }) {
      if (mode === "of") return { main: { label: `${a}% of ${b}`, kind: "number", value: (a * b) / 100 }, rows: [] };
      if (mode === "is") return b === 0 ? { error: "B cannot be 0." } : { main: { label: `${a} out of ${b}`, kind: "percent", value: (a / b) * 100 }, rows: [] };
      if (a === 0) return { error: "A cannot be 0, because a change from zero has no percentage." };
      return {
        main: { label: b >= a ? "Increase" : "Decrease", kind: "percent", value: (Math.abs(b - a) / Math.abs(a)) * 100 },
        rows: [{ label: "Difference", kind: "number", value: b - a }],
      };
    },
    intro: "Percent means “out of 100”. This page covers the three questions people ask most: marks, a part of an amount, and a rise or fall.",
    formula: "Marks: A ÷ B × 100. Percent of: A × B ÷ 100. Change: (B − A) ÷ A × 100.",
    example: (m, r) => `If you score 432 out of 500, your percentage is ${r.main.value.toFixed(1)}%. For 15% of 2,400, choose “A percent of B” and the answer is 360.`,
    tips: [
      "A 50% fall needs a 100% rise to get back to the start, because the second percentage is of a smaller number.",
      "Going from 10% to 12% is a rise of 2 percentage points, but an increase of 20%.",
      "A quick way: 10% is the number with the decimal point moved one place left. Half of that is 5%.",
    ],
    faq: [
      { q: "How do I find the percentage for several subjects?", a: "Add your marks for all subjects and enter them as A. Add the maximum marks and enter them as B." },
      { q: "How do I change CGPA to a percentage?", a: "Use your board’s or university’s own rule. Many use CGPA × 9.5, but not all, so check your marksheet." },
    ],
  },
  {
    slug: "salary-hike-calculator",
    group: "Everyday",
    name: "Salary Hike Calculator",
    short: "New salary after a raise, and whether it beats inflation.",
    seoTitle: "Salary Hike Calculator — New Salary and Real Raise",
    seoDescription: "Find your new salary after a percentage raise, the extra money per month, and the real raise after inflation. Free and private.",
    fields: [
      { key: "amount", label: "Current yearly salary (CTC)", kind: "money", value: 600000, min: 1, max: 1000000000, slide: [100000, 5000000, 10000] },
      { key: "hike", label: "Hike", kind: "percent", value: 10, min: 0, max: 300, step: 0.5 },
      { key: "inflation", label: "Inflation (price rise)", kind: "percent", value: 5, min: 0, max: 50, step: 0.5 },
    ],
    compute({ amount, hike, inflation }) {
      const now = amount * (1 + hike / 100);
      return {
        main: { label: "New yearly salary", kind: "money", value: now },
        rows: [
          { label: "New monthly salary", kind: "money", value: now / 12 },
          { label: "Extra per month", kind: "money", value: (now - amount) / 12 },
          { label: "Real raise after inflation", kind: "percent", value: ((1 + hike / 100) / (1 + inflation / 100) - 1) * 100 },
        ],
      };
    },
    intro: "See what a raise means each month and how much of it is left after prices go up.",
    formula: "New salary = salary × (1 + hike ÷ 100). Real raise = (1 + hike) ÷ (1 + inflation) − 1.",
    example: (m, r) => `A 10% hike on ${m(600000)} gives ${m(r.main.value)} a year, which is ${m(r.rows[1].value)} more per month. With prices up 5%, the real raise is ${r.rows[2].value.toFixed(2)}%.`,
    tips: [
      "These figures are before tax and deductions. The rise in your bank account will be smaller.",
      "Compare fixed pay with fixed pay. A new offer may include a bonus you will not always get.",
      "To find a hike from two salaries, use Change in the Percentage Calculator.",
    ],
    faq: [
      { q: "What is a good hike?", a: "It should at least beat inflation, or you can buy less than before. Beyond that it depends on your field, city and results." },
      { q: "Is CTC the same as take-home salary?", a: "No. CTC includes items such as the employer’s provident fund share and sometimes gratuity or insurance. Take-home is what reaches your bank." },
    ],
  },
  {
    slug: "age-calculator",
    group: "Everyday",
    name: "Age Calculator",
    short: "Exact age in years, months and days on any date.",
    seoTitle: "Age Calculator — Years, Months and Days on Any Date",
    seoDescription: "Find your exact age today or on the cut-off date of an exam or job form, in years, months and days. Free and private.",
    fields: [
      { key: "birth", label: "Date of birth", kind: "date", value: "2000-01-15" },
      { key: "on", label: "Age on this date", kind: "date", value: "today" },
    ],
    compute({ birth, on }) {
      if (on < birth) return { error: "The second date must be after the date of birth." };
      const r = age(birth, on);
      return {
        main: { label: "Age", kind: "text", value: `${r.years} years, ${r.months} months, ${r.days} days` },
        rows: [
          { label: "Total days", kind: "number", value: r.totalDays },
          { label: "Days to the next birthday", kind: "number", value: r.nextIn },
        ],
      };
    },
    intro: "Many exam and job forms ask for your age on a cut-off date, not today. Enter that date to see if you are within the limit.",
    formula: "Completed years and months are counted from the date of birth. The days after the last completed month are what is left.",
    exampleInput: { birth: "2000-01-15", on: "2027-01-01" },
    example: (m, r) => `Someone born on 15 January 2000 is ${r.main.value} old on 1 January 2027. The 27th birthday is still ${r.rows[1].value} days away.`,
    tips: [
      "Use the date of birth on your school certificate or ID, because that is what will be checked.",
      "Read the form carefully. “As on 1 January” and “before 1 January” are different rules.",
      "Age limits often have relaxations for some groups. Check the official notice.",
    ],
    faq: [
      { q: "What about people born on 29 February?", a: "In a year without that day, this calculator counts 28 February as the birthday. Some offices use 1 March, so check if one day matters." },
      { q: "Why can another site show one day more or less?", a: "Months have different lengths, so sites count the leftover days in different ways. Years and months should match." },
    ],
  },
];

export const today = () => {
  const d = new Date();
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
};

/** Text from the form -> numbers for compute(), or the first problem found. */
export function readInputs(calc, raw) {
  const values = {};
  for (const f of calc.fields) {
    if (f.when && !f.when(raw)) continue;
    const v = raw[f.key];
    if (f.kind === "select") values[f.key] = v;
    else if (f.kind === "date") {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(v)) return { error: `Enter a full date for “${f.label}”.` };
      values[f.key] = v;
    } else {
      const n = Number(v);
      if (String(v).trim() === "" || !Number.isFinite(n)) return { error: `Enter a number for “${f.label}”.` };
      if (n < f.min || n > f.max) return { error: `“${f.label}” must be from ${f.min.toLocaleString("en-IN")} to ${f.max.toLocaleString("en-IN")}.` };
      if (f.whole && !Number.isInteger(n)) return { error: `“${f.label}” must be a whole number.` };
      values[f.key] = n;
    }
  }
  return { values };
}

export const defaults = (calc) => Object.fromEntries(calc.fields.map((f) => [f.key, f.value === "today" ? today() : String(f.value)]));
