document.getElementById("cashout-btn").addEventListener('click', function(){
    // 1. get the agent number & validate
    const cashoutNumberInput = document.getElementById('cashout-number');
    const cashoutNumber = cashoutNumberInput.value;
    console.log(cashoutNumber);
    if(cashoutNumber.length != 11){
        alert("Provide valid Number");
        return;
    }

    // 2. get the amount
    const cashoutAmountInput = document.getElementById('cashout-amount');
    const cashoutAmount = cashoutAmountInput.value;
    console.log(cashoutAmount);
    
    // 3. get the Current Balance
    const balanceElement = document.getElementById("balance");
    const balance = balanceElement.innerText;
    
    // 4. Calculate new Balance
    const newBalance = Number(balance) - Number(cashoutAmount);
    console.log(newBalance);
    if(newBalance < 0){
        alert("Insufficient Balance");
        return;
    }
  
    // 5. Get the pin and verify
    const pinElement = document.getElementById('cashout-pin');
    const pin = pinElement.value;
    // 5-1. true:: show an alert > set balance
    if(pin === '1234'){
        alert("Cashout Successful");

        console.log("New Balance: ",balance)
        balanceElement.innerText = newBalance;
    }
    else{
        // 5-2. false:: show an error alert > return
        alert("Invalid PIN");
        return;
    }
})

