document.getElementById("cashout-btn").addEventListener("click", function () {
  const cashoutNumber = getValueFromInput("cashout-number");
  if (cashoutNumber.length != 11) {
    alert("Invalid Number");
    return;
  }

  const cashoutAmount = getValueFromInput("cashout-amount");

  const currentBalance = getBalance();

  const newBalance = currentBalance - Number(cashoutAmount);
  if (newBalance < 0) {
    alert("Invalid Amount");
    return;
  }
  const pin = getValueFromInput("cashout-pin");
  if (pin === "1234") {
    alert("Cash Out Successful");
    console.log("New Balance: ", balance);
    setBalance(newBalance);
    const history = document.getElementById("history-container")
        const newHistory = document.createElement('div')
        newHistory.innerHTML = `
        <div class="transaction-card p-5 bg-base-100">
            Cash Out TK${cashoutAmount} Successful  to ${cashoutNumber} at ${new Date()}
        </div>
        `
        history.append(newHistory);
  } else {
    alert("Invalid Pin");
    return;
  }
});

// document.getElementById("cashout-btn").addEventListener('click', function(){
//     // 1. get the agent number & validate
//     const cashoutNumberInput = document.getElementById('cashout-number');
//     const cashoutNumber = cashoutNumberInput.value;
//     console.log(cashoutNumber);
//     if(cashoutNumber.length != 11){
//         alert("Invalid Agent Number");
//         return;
//     }
//     // 2. get the amount
//     const cashoutAmountInput = document.getElementById('cashout-amount');
//     const cashoutAmount = cashoutAmountInput.value;
//     console.log(cashoutAmount);
//     // 3. get the Current Balance
//     const balanceElement = document.getElementById("balance");
//     const balance = balanceElement.innerText;
//     console.log(balance);
//     // 4. Calculate new Balance
//     const newBalance = Number(balance) - Number(cashoutAmount);
//     if(newBalance < 0){
//         alert("Invalid Amount");
//         return;
//     }
//     // 5. Get the pin and verify
//     const cashoutPinInput = document.getElementById("cashout-pin");
//     const pin = cashoutPinInput.value;

//     if(pin == '1234'){
//         // 5-1. true:: show an alert > set balance
//         alert("Cashout Successful")
//         console.log("New Balance:", newBalance);
//         balanceElement.innerText = newBalance;
//     }
//     else{
//         alert("Invalid Pin");
//         return;
//     }
//     // 5-2. false:: show an error alert > return
// })
