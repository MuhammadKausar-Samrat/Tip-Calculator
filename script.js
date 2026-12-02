const btnCalculate = document.getElementById("calculate");
const billInput = document.getElementById("bill");
const tipInput = document.getElementById("tip");
const totalSpan = document.getElementById("total");

const calculateTotal = () => {
  const billValue = billInput.value;
  const tipValue = tipInput.value;
  const totalBillValue = billValue * (1 + tipValue / 100);
  totalSpan.innerText = totalBillValue.toFixed(2);
};

btnCalculate.addEventListener("click", calculateTotal)