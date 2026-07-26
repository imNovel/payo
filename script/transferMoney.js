document.getElementById('transfer-btn').addEventListener('click', function(){
    const userAccountNumber = getValueFromInput('user-account-number');
    if(userAccountNumber.length != 11){
        alert("Invalid Number");
        return;
    }

    const transferAmount = getValueFromInput('transfer-amount');
    

    const newBalance = getBalance() - Number(transferAmount);
    if(newBalance < 0){
        alert("Invalid Amount");
        return;
    }
    const pin = getValueFromInput("transfer-money-pin");
    if(pin == '1234'){
        alert("Transfer Money Successful");
        setBalance(newBalance);
    }
    else{
        alert("Invalid PIN");
        return;
    }
})