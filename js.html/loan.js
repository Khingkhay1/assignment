const amountInput = document.getElementById('amount');
const interestInput = document.getElementById('interest');
const yearsInput = document.getElementById('years');
const paymentOutput = document.getElementById('payment');

function calculateLoan() {
  const principal = parseFloat(amountInput.value);
  const interestRate = parseFloat(interestInput.value) / 100 / 12; // Monthly rate
  const numberOfPayments = parseFloat(yearsInput.value) * 12;

  if (isNaN(principal) || isNaN(interestRate) || isNaN(numberOfPayments) || numberOfPayments <= 0) {
    paymentOutput.textContent = "₦0.00";
    return;
  }

  // Monthly payment formula
  const monthlyPayment = (principal * interestRate) /
    (1 - Math.pow(1 + interestRate, -numberOfPayments));

  paymentOutput.textContent = `₦${monthlyPayment.toFixed(2)}`;
}

amountInput.addEventListener('input', calculateLoan);
interestInput.addEventListener('input', calculateLoan);
yearsInput.addEventListener('input', calculateLoan);
calculateLoan(); // Initial calculation on page load
