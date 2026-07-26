 // machine id --> input value
function getValueFromInput(id){
    const input = document.getElementById(id);
    const value = input.value;
    console.log(id, value);
    return value;
}

// machine --> balance

function getBalance(){
    const balanceElement = document.getElementById('balance');
    const balance = balanceElement.innerText;
    console.log("Current Balance", Number(balance));
    return Number(balance);
}

// machine value -> set Balance
function setBalance(value){
    const balanceElement = document.getElementById('balance');
    balanceElement.innerText = value;
}

// machine id > hide all > show id

function showOnly(id){
    const addmoney = document.getElementById("add-money");
    const cashout = document.getElementById("cashout");
    // const transfermoney = document.getElementById("transfer-money");
    const getbonus = document.getElementById("get-bonus");
    const history = document.getElementById("history");
    // console.log(`add Money - ${addmoney} , cashout - ${cashout}`)

    // hide everyone
    addmoney.classList.add("hidden");
    cashout.classList.add("hidden");
    // transfermoney.classList.add("hidden");
    getbonus.classList.add("hidden");
    history.classList.add("hidden");

    // show id element
    const selected = document.getElementById(id);
    selected.classList.remove("hidden")
}

