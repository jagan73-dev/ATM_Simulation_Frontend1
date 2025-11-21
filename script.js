console.log("Script loaded!");
let balance = JSON.parse(localStorage.getItem("balance")) || 1000;
let history = JSON.parse(localStorage.getItem("history")) || [];

function login() {
    let pin = document.getElementById("pin").value;

    if (pin === "1234") {
        document.getElementById("loginBox").style.display = "none";
        document.getElementById("menuBox").style.display = "block";
    } else {
        document.getElementById("errorMsg").innerText = "Incorrect PIN!";
    }
}

function checkBalance() {
    alert("Your balance is: ₹" + balance);
}

function showWithdraw() {
    hideAll();
    document.getElementById("withdrawBox").style.display = "block";
}

function showDeposit() {
    hideAll();
    document.getElementById("depositBox").style.display = "block";
}

function showHistory() {
    hideAll();
    document.getElementById("historyBox").style.display = "block";

    let list = document.getElementById("historyList");
    list.innerHTML = "";

    history.forEach(item => {
        let li = document.createElement("li");
        li.textContent = item;
        list.appendChild(li);
    });
}

function withdraw() {
    let amt = Number(document.getElementById("withdrawAmount").value);

    if (amt <= 0 || amt > balance) {
        alert("Invalid amount!");
        return;
    }

    balance -= amt;
    history.push("Withdraw: ₹" + amt);

    save();
    alert("Withdraw Successful!");
}

function deposit() {
    let amt = Number(document.getElementById("depositAmount").value);

    if (amt <= 0) {
        alert("Invalid amount!");
        return;
    }

    balance += amt;
    history.push("Deposit: ₹" + amt);

    save();
    alert("Deposit Successful!");
}

function save() {
    localStorage.setItem("balance", JSON.stringify(balance));
    localStorage.setItem("history", JSON.stringify(history));
}

function hideAll() {
    document.getElementById("withdrawBox").style.display = "none";
    document.getElementById("depositBox").style.display = "none";
    document.getElementById("historyBox").style.display = "none";
}
