// ============================================================
// CALCULATOR ENGINE — All 15 calculator computation functions
// ============================================================

// ========== FINANCIAL ==========

export function calculateLoanEMI({ principal, rate, tenure }) {
  const p = parseFloat(principal);
  const annualRate = parseFloat(rate);
  const n = parseInt(tenure);
  if (!p || !annualRate || !n) return null;

  const r = annualRate / 12 / 100;
  const emi = p * r * Math.pow(1 + r, n) / (Math.pow(1 + r, n) - 1);
  const totalPayment = emi * n;
  const totalInterest = totalPayment - p;

  return {
    results: [
      { label: 'Monthly EMI', value: `$${emi.toFixed(2)}`, highlight: true },
      { label: 'Total Interest', value: `$${totalInterest.toFixed(2)}` },
      { label: 'Total Payment', value: `$${totalPayment.toFixed(2)}` },
      { label: 'Principal', value: `$${p.toFixed(2)}` },
    ],
    chart: {
      principal: p,
      interest: totalInterest,
    },
  };
}

export function calculateMortgage({ homePrice, downPayment, rate, term }) {
  const price = parseFloat(homePrice);
  const down = parseFloat(downPayment) || 0;
  const annualRate = parseFloat(rate);
  const n = parseInt(term);
  if (!price || !annualRate || !n) return null;

  const loanAmount = price - down;
  const r = annualRate / 12 / 100;
  const monthly = loanAmount * r * Math.pow(1 + r, n) / (Math.pow(1 + r, n) - 1);
  const totalPayment = monthly * n;
  const totalInterest = totalPayment - loanAmount;

  return {
    results: [
      { label: 'Monthly Payment', value: `$${monthly.toFixed(2)}`, highlight: true },
      { label: 'Loan Amount', value: `$${loanAmount.toFixed(2)}` },
      { label: 'Total Interest', value: `$${totalInterest.toFixed(2)}` },
      { label: 'Total Payment', value: `$${totalPayment.toFixed(2)}` },
      { label: 'Down Payment', value: `$${down.toFixed(2)}` },
    ],
    chart: { principal: loanAmount, interest: totalInterest },
  };
}

export function calculateCompoundInterest({ principal, rate, frequency, years }) {
  const p = parseFloat(principal);
  const r = parseFloat(rate) / 100;
  const n = parseInt(frequency);
  const t = parseFloat(years);
  if (!p || !r || !n || !t) return null;

  const futureValue = p * Math.pow(1 + r / n, n * t);
  const interestEarned = futureValue - p;

  const yearlyData = [];
  for (let y = 1; y <= t; y++) {
    yearlyData.push({
      year: y,
      value: p * Math.pow(1 + r / n, n * y),
    });
  }

  return {
    results: [
      { label: 'Future Value', value: `$${futureValue.toFixed(2)}`, highlight: true },
      { label: 'Interest Earned', value: `$${interestEarned.toFixed(2)}` },
      { label: 'Initial Investment', value: `$${p.toFixed(2)}` },
      { label: 'Growth Multiple', value: `${(futureValue / p).toFixed(2)}x` },
    ],
    chart: { principal: p, interest: interestEarned },
  };
}

export function calculateInvestmentReturn({ initial, monthly, rate, years }) {
  const p = parseFloat(initial) || 0;
  const m = parseFloat(monthly) || 0;
  const r = parseFloat(rate) / 100 / 12;
  const t = parseInt(years);
  if (!r || !t) return null;
  const n = t * 12;

  const fvLump = p * Math.pow(1 + r, n);
  const fvAnnuity = m * (Math.pow(1 + r, n) - 1) / r;
  const futureValue = fvLump + fvAnnuity;
  const totalInvested = p + m * n;
  const totalReturns = futureValue - totalInvested;

  return {
    results: [
      { label: 'Future Value', value: `$${futureValue.toFixed(2)}`, highlight: true },
      { label: 'Total Invested', value: `$${totalInvested.toFixed(2)}` },
      { label: 'Total Returns', value: `$${totalReturns.toFixed(2)}` },
      { label: 'Return Multiple', value: `${(futureValue / totalInvested).toFixed(2)}x` },
    ],
    chart: { principal: totalInvested, interest: totalReturns },
  };
}

export function calculateSalaryTax({ salary, filingStatus }) {
  const s = parseFloat(salary);
  if (!s) return null;

  // Simplified US federal tax brackets 2024
  const brackets = {
    single: [
      { min: 0, max: 11600, rate: 0.10 },
      { min: 11600, max: 47150, rate: 0.12 },
      { min: 47150, max: 100525, rate: 0.22 },
      { min: 100525, max: 191950, rate: 0.24 },
      { min: 191950, max: 243725, rate: 0.32 },
      { min: 243725, max: 609350, rate: 0.35 },
      { min: 609350, max: Infinity, rate: 0.37 },
    ],
    married: [
      { min: 0, max: 23200, rate: 0.10 },
      { min: 23200, max: 94300, rate: 0.12 },
      { min: 94300, max: 201050, rate: 0.22 },
      { min: 201050, max: 383900, rate: 0.24 },
      { min: 383900, max: 487450, rate: 0.32 },
      { min: 487450, max: 731200, rate: 0.35 },
      { min: 731200, max: Infinity, rate: 0.37 },
    ],
    head: [
      { min: 0, max: 16550, rate: 0.10 },
      { min: 16550, max: 63100, rate: 0.12 },
      { min: 63100, max: 100500, rate: 0.22 },
      { min: 100500, max: 191950, rate: 0.24 },
      { min: 191950, max: 243700, rate: 0.32 },
      { min: 243700, max: 609350, rate: 0.35 },
      { min: 609350, max: Infinity, rate: 0.37 },
    ],
  };

  const b = brackets[filingStatus || 'single'];
  let tax = 0;
  let remaining = s;

  for (const bracket of b) {
    const taxable = Math.min(remaining, bracket.max - bracket.min);
    if (taxable <= 0) break;
    tax += taxable * bracket.rate;
    remaining -= taxable;
  }

  const effectiveRate = (tax / s) * 100;
  const takeHome = s - tax;
  const monthlyTakeHome = takeHome / 12;

  return {
    results: [
      { label: 'Estimated Tax', value: `$${tax.toFixed(2)}`, highlight: true },
      { label: 'Effective Tax Rate', value: `${effectiveRate.toFixed(2)}%` },
      { label: 'Take-Home Pay', value: `$${takeHome.toFixed(2)}` },
      { label: 'Monthly Take-Home', value: `$${monthlyTakeHome.toFixed(2)}` },
    ],
    chart: { principal: takeHome, interest: tax },
  };
}

const currencyRates = {
  USD: 1, EUR: 0.92, GBP: 0.79, JPY: 149.5, CAD: 1.36, AUD: 1.53,
  CHF: 0.88, CNY: 7.24, INR: 83.12, MXN: 17.15, BRL: 4.97,
  KRW: 1325, SGD: 1.34, HKD: 7.82, SEK: 10.42, NOK: 10.55,
  NZD: 1.63, ZAR: 18.63, AED: 3.67, SAR: 3.75, THB: 35.2,
};

export const currencyList = Object.keys(currencyRates).map(code => ({
  value: code,
  label: code,
}));

export function calculateCurrency({ amount, fromCurrency, toCurrency }) {
  const a = parseFloat(amount);
  if (!a || !fromCurrency || !toCurrency) return null;
  const fromRate = currencyRates[fromCurrency] || 1;
  const toRate = currencyRates[toCurrency] || 1;
  const converted = (a / fromRate) * toRate;
  const rate = toRate / fromRate;

  return {
    results: [
      { label: `${a} ${fromCurrency} =`, value: `${converted.toFixed(2)} ${toCurrency}`, highlight: true },
      { label: 'Exchange Rate', value: `1 ${fromCurrency} = ${rate.toFixed(4)} ${toCurrency}` },
      { label: 'Inverse Rate', value: `1 ${toCurrency} = ${(1 / rate).toFixed(4)} ${fromCurrency}` },
    ],
  };
}

// ========== HEALTH ==========

export function calculateBMI({ weight, height }) {
  const w = parseFloat(weight);
  const h = parseFloat(height);
  if (!w || !h) return null;

  const heightM = h / 100;
  const bmi = w / (heightM * heightM);

  let category, color;
  if (bmi < 18.5) { category = 'Underweight'; color = '#3b82f6'; }
  else if (bmi < 25) { category = 'Normal weight'; color = '#10b981'; }
  else if (bmi < 30) { category = 'Overweight'; color = '#f59e0b'; }
  else { category = 'Obese'; color = '#ef4444'; }

  const idealMin = 18.5 * heightM * heightM;
  const idealMax = 24.9 * heightM * heightM;

  return {
    results: [
      { label: 'Your BMI', value: bmi.toFixed(1), highlight: true },
      { label: 'Category', value: category, color },
      { label: 'Healthy BMI Range', value: '18.5 – 24.9' },
      { label: 'Healthy Weight Range', value: `${idealMin.toFixed(1)} – ${idealMax.toFixed(1)} kg` },
    ],
    meter: { value: bmi, min: 10, max: 45 },
  };
}

export function calculateCalorie({ age, gender, weight, height, activity }) {
  const a = parseInt(age);
  const w = parseFloat(weight);
  const h = parseFloat(height);
  if (!a || !w || !h) return null;

  // Mifflin-St Jeor
  let bmr;
  if (gender === 'male') {
    bmr = 10 * w + 6.25 * h - 5 * a + 5;
  } else {
    bmr = 10 * w + 6.25 * h - 5 * a - 161;
  }

  const factors = {
    sedentary: 1.2,
    light: 1.375,
    moderate: 1.55,
    active: 1.725,
    extra: 1.9,
  };

  const tdee = bmr * (factors[activity] || 1.55);
  const protein = w * 1.6;
  const fat = (tdee * 0.25) / 9;
  const carbs = (tdee - protein * 4 - fat * 9) / 4;

  return {
    results: [
      { label: 'Daily Calories (Maintain)', value: `${Math.round(tdee)} cal`, highlight: true },
      { label: 'To Lose Weight (-500)', value: `${Math.round(tdee - 500)} cal` },
      { label: 'To Gain Weight (+500)', value: `${Math.round(tdee + 500)} cal` },
      { label: 'BMR (Base Metabolic Rate)', value: `${Math.round(bmr)} cal` },
      { label: 'Protein', value: `${Math.round(protein)}g` },
      { label: 'Carbs', value: `${Math.round(carbs)}g` },
      { label: 'Fat', value: `${Math.round(fat)}g` },
    ],
  };
}

export function calculateAge({ dob }) {
  if (!dob) return null;
  const birthDate = new Date(dob);
  const today = new Date();

  if (birthDate >= today) return null;

  let years = today.getFullYear() - birthDate.getFullYear();
  let months = today.getMonth() - birthDate.getMonth();
  let days = today.getDate() - birthDate.getDate();

  if (days < 0) {
    months--;
    const prevMonth = new Date(today.getFullYear(), today.getMonth(), 0);
    days += prevMonth.getDate();
  }
  if (months < 0) {
    years--;
    months += 12;
  }

  const totalDays = Math.floor((today - birthDate) / (1000 * 60 * 60 * 24));
  const totalWeeks = Math.floor(totalDays / 7);
  const totalMonths = years * 12 + months;

  // Next birthday
  let nextBirthday = new Date(today.getFullYear(), birthDate.getMonth(), birthDate.getDate());
  if (nextBirthday <= today) {
    nextBirthday.setFullYear(nextBirthday.getFullYear() + 1);
  }
  const daysUntilBirthday = Math.ceil((nextBirthday - today) / (1000 * 60 * 60 * 24));

  return {
    results: [
      { label: 'Your Age', value: `${years} years, ${months} months, ${days} days`, highlight: true },
      { label: 'Total Days Lived', value: totalDays.toLocaleString() },
      { label: 'Total Weeks', value: totalWeeks.toLocaleString() },
      { label: 'Total Months', value: totalMonths.toLocaleString() },
      { label: 'Next Birthday In', value: `${daysUntilBirthday} days 🎂` },
    ],
  };
}

// ========== BUSINESS ==========

export function calculateROI({ investment, returnAmount, years }) {
  const inv = parseFloat(investment);
  const ret = parseFloat(returnAmount);
  const y = parseFloat(years);
  if (!inv || ret === undefined) return null;

  const netProfit = ret - inv;
  const roi = (netProfit / inv) * 100;
  let annualized = null;
  if (y > 0) {
    annualized = (Math.pow(ret / inv, 1 / y) - 1) * 100;
  }

  return {
    results: [
      { label: 'ROI', value: `${roi.toFixed(2)}%`, highlight: true },
      { label: 'Net Profit/Loss', value: `$${netProfit.toFixed(2)}`, color: netProfit >= 0 ? '#10b981' : '#ef4444' },
      ...(annualized !== null ? [{ label: 'Annualized ROI', value: `${annualized.toFixed(2)}%` }] : []),
      { label: 'Return Multiple', value: `${(ret / inv).toFixed(2)}x` },
    ],
    chart: netProfit >= 0 ? { principal: inv, interest: netProfit } : null,
  };
}

export function calculateProfitMargin({ revenue, cogs, expenses }) {
  const r = parseFloat(revenue);
  const c = parseFloat(cogs) || 0;
  const e = parseFloat(expenses) || 0;
  if (!r) return null;

  const grossProfit = r - c;
  const grossMargin = (grossProfit / r) * 100;
  const netProfit = grossProfit - e;
  const netMargin = (netProfit / r) * 100;
  const markup = (grossProfit / c) * 100;

  return {
    results: [
      { label: 'Gross Profit', value: `$${grossProfit.toFixed(2)}`, highlight: true },
      { label: 'Gross Margin', value: `${grossMargin.toFixed(2)}%` },
      { label: 'Net Profit', value: `$${netProfit.toFixed(2)}`, color: netProfit >= 0 ? '#10b981' : '#ef4444' },
      { label: 'Net Margin', value: `${netMargin.toFixed(2)}%` },
      ...(c > 0 ? [{ label: 'Markup', value: `${markup.toFixed(2)}%` }] : []),
    ],
    chart: { principal: c + e, interest: netProfit > 0 ? netProfit : 0 },
  };
}

export function calculateBreakEven({ fixedCosts, pricePerUnit, variableCost }) {
  const fc = parseFloat(fixedCosts);
  const p = parseFloat(pricePerUnit);
  const vc = parseFloat(variableCost);
  if (!fc || !p || p <= vc) return null;

  const contributionMargin = p - vc;
  const breakEvenUnits = Math.ceil(fc / contributionMargin);
  const breakEvenRevenue = breakEvenUnits * p;
  const marginRatio = (contributionMargin / p) * 100;

  return {
    results: [
      { label: 'Break-Even Units', value: breakEvenUnits.toLocaleString(), highlight: true },
      { label: 'Break-Even Revenue', value: `$${breakEvenRevenue.toLocaleString()}` },
      { label: 'Contribution Margin/Unit', value: `$${contributionMargin.toFixed(2)}` },
      { label: 'Contribution Margin Ratio', value: `${marginRatio.toFixed(2)}%` },
    ],
  };
}

// ========== UTILITIES ==========

const unitConversions = {
  length: {
    meter: 1, kilometer: 0.001, centimeter: 100, millimeter: 1000,
    mile: 0.000621371, yard: 1.09361, foot: 3.28084, inch: 39.3701,
  },
  weight: {
    kilogram: 1, gram: 1000, milligram: 1000000, pound: 2.20462,
    ounce: 35.274, ton: 0.001, stone: 0.157473,
  },
  temperature: null, // handled separately
};

export function getUnitsForCategory(cat) {
  if (cat === 'temperature') {
    return ['celsius', 'fahrenheit', 'kelvin'].map(u => ({
      value: u, label: u.charAt(0).toUpperCase() + u.slice(1),
    }));
  }
  const units = unitConversions[cat];
  if (!units) return [];
  return Object.keys(units).map(u => ({
    value: u, label: u.charAt(0).toUpperCase() + u.slice(1),
  }));
}

export function calculateUnitConversion({ unitCategory, value, fromUnit, toUnit }) {
  const v = parseFloat(value);
  if (isNaN(v) || !fromUnit || !toUnit) return null;

  let result;
  if (unitCategory === 'temperature') {
    // Convert to Celsius first, then to target
    let celsius;
    if (fromUnit === 'celsius') celsius = v;
    else if (fromUnit === 'fahrenheit') celsius = (v - 32) * 5 / 9;
    else celsius = v - 273.15;

    if (toUnit === 'celsius') result = celsius;
    else if (toUnit === 'fahrenheit') result = celsius * 9 / 5 + 32;
    else result = celsius + 273.15;
  } else {
    const units = unitConversions[unitCategory];
    if (!units || !units[fromUnit] || !units[toUnit]) return null;
    const baseValue = v / units[fromUnit];
    result = baseValue * units[toUnit];
  }

  return {
    results: [
      { label: `${v} ${fromUnit}`, value: `${result.toFixed(6).replace(/\.?0+$/, '')} ${toUnit}`, highlight: true },
      { label: 'Formula Applied', value: `Converted via base unit` },
    ],
  };
}

export function calculatePercentage({ calcType, value1, value2 }) {
  const v1 = parseFloat(value1);
  const v2 = parseFloat(value2);
  if (isNaN(v1) || isNaN(v2)) return null;

  let answer, explanation;

  switch (calcType) {
    case 'of':
      answer = (v1 / 100) * v2;
      explanation = `${v1}% of ${v2} = ${answer.toFixed(4)}`;
      return {
        results: [
          { label: 'Result', value: answer.toFixed(4).replace(/\.?0+$/, ''), highlight: true },
          { label: 'Calculation', value: explanation },
        ],
      };
    case 'is':
      answer = (v1 / v2) * 100;
      explanation = `${v1} is ${answer.toFixed(4)}% of ${v2}`;
      return {
        results: [
          { label: 'Percentage', value: `${answer.toFixed(4).replace(/\.?0+$/, '')}%`, highlight: true },
          { label: 'Calculation', value: explanation },
        ],
      };
    case 'change':
      answer = ((v2 - v1) / Math.abs(v1)) * 100;
      const direction = answer >= 0 ? 'increase' : 'decrease';
      return {
        results: [
          { label: 'Percentage Change', value: `${answer.toFixed(2)}%`, highlight: true, color: answer >= 0 ? '#10b981' : '#ef4444' },
          { label: 'Direction', value: `${Math.abs(answer).toFixed(2)}% ${direction}` },
          { label: 'Difference', value: (v2 - v1).toFixed(2) },
        ],
      };
    default:
      return null;
  }
}

export function calculateDiscount({ originalPrice, discount, secondDiscount }) {
  const op = parseFloat(originalPrice);
  const d1 = parseFloat(discount);
  if (!op || isNaN(d1)) return null;

  const firstDiscountAmount = op * d1 / 100;
  let afterFirst = op - firstDiscountAmount;
  let totalSavings = firstDiscountAmount;
  let secondDiscountAmount = 0;

  const d2 = parseFloat(secondDiscount) || 0;
  if (d2 > 0) {
    secondDiscountAmount = afterFirst * d2 / 100;
    afterFirst -= secondDiscountAmount;
    totalSavings += secondDiscountAmount;
  }

  const effectiveDiscount = (totalSavings / op) * 100;

  return {
    results: [
      { label: 'Final Price', value: `$${afterFirst.toFixed(2)}`, highlight: true },
      { label: 'You Save', value: `$${totalSavings.toFixed(2)}`, color: '#10b981' },
      { label: 'First Discount', value: `$${firstDiscountAmount.toFixed(2)} (${d1}%)` },
      ...(d2 > 0 ? [{ label: 'Second Discount', value: `$${secondDiscountAmount.toFixed(2)} (${d2}%)` }] : []),
      { label: 'Effective Discount', value: `${effectiveDiscount.toFixed(2)}%` },
    ],
  };
}

// ========== CALCULATOR FUNCTION REGISTRY ==========

export const calculatorFunctions = {
  'loan-emi': calculateLoanEMI,
  'mortgage': calculateMortgage,
  'compound-interest': calculateCompoundInterest,
  'investment-return': calculateInvestmentReturn,
  'salary-tax': calculateSalaryTax,
  'currency-converter': calculateCurrency,
  'bmi': calculateBMI,
  'calorie': calculateCalorie,
  'age-calculator': calculateAge,
  'roi': calculateROI,
  'profit-margin': calculateProfitMargin,
  'break-even': calculateBreakEven,
  'unit-converter': calculateUnitConversion,
  'percentage': calculatePercentage,
  'discount': calculateDiscount,
};
