function splitBill(amount, people) {
  if (!Number.isFinite(amount) || amount < 0) {
    throw new Error("Enter a valid bill amount.");
  }
  if (!Number.isInteger(people) || people < 1) {
    throw new Error("Enter a whole number of people, at least 1.");
  }
  const cents = Math.round(amount * 100);
  return {
    share: Math.floor(cents / people),
    extra: cents % people
  };
}

if (typeof module !== "undefined") module.exports = splitBill;
