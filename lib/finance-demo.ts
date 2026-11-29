/* Sample data shared by the workbook demo and the example dashboard plugin. */
export const MONTHLY_AMOUNTS = [
  { revenue: 92400, expenses: 61700 },
  { revenue: 103200, expenses: 68400 },
  { revenue: 112800, expenses: 73900 },
];
export const TOTAL = MONTHLY_AMOUNTS.reduce(
  (sum, row) => ({ revenue: sum.revenue + row.revenue, expenses: sum.expenses + row.expenses }),
  { revenue: 0, expenses: 0 },
);
