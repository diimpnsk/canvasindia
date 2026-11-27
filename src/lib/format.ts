const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

/** 2999 -> "₹2,999" */
export function formatINR(amount: number): string {
  return inr.format(amount);
}
