type User = { username: string; pin: number; balance: number };
let currentUser: User | null = null;

// ===== SIGNUP =====
(window as any).signup = function () {
  const username = (document.getElementById("signupUser") as HTMLInputElement).value.trim();
  const pin = Number((document.getElementById("signupPin") as HTMLInputElement).value.trim());
  if (!username || !pin) {
    alert("❌ Fill all fields");
    return;
  }
  currentUser = { username, pin, balance: 10000 };
  alert("✅ Signup Successful");
  document.getElementById("signupBox")!.classList.add("hidden");
  document.getElementById("loginBox")!.classList.remove("hidden");
};

// ===== LOGIN =====
(window as any).login = function () {
  const username = (document.getElementById("loginUser") as HTMLInputElement).value.trim();
  const pin = Number((document.getElementById("loginPin") as HTMLInputElement).value.trim());
  if (currentUser && username === currentUser.username && pin === currentUser.pin) {
    alert("✅ Login True");
    document.getElementById("loginBox")!.classList.add("hidden");
    document.getElementById("atmBox")!.classList.remove("hidden");
  } else {
    alert("❌ Login False");
  }
};

// ===== CHECK BALANCE =====
(window as any).checkBalance = function () {
  if (!currentUser) return;
  document.getElementById("output")!.innerText = `💰 Your Balance: ${currentUser.balance}`;
};

// ===== WITHDRAW =====
(window as any).withdraw = function () {
  if (!currentUser) return;
  const amount = Number(prompt("Enter amount to withdraw:"));
  if (isNaN(amount) || amount <= 0) { alert("❌ Invalid Amount"); return; }
  if (amount <= currentUser.balance) {
    currentUser.balance -= amount;
    document.getElementById("output")!.innerText = `✅ Withdraw: ${amount}\n💰 Remaining Balance: ${currentUser.balance}`;
  } else {
    document.getElementById("output")!.innerText = "❌ Insufficient Balance";
  }
};

// ===== DEPOSIT =====
(window as any).deposit = function () {
  if (!currentUser) return;
  const amount = Number(prompt("Enter amount to deposit:"));
  if (isNaN(amount) || amount <= 0) { alert("❌ Invalid Amount"); return; }
  currentUser.balance += amount;
  document.getElementById("output")!.innerText = `✅ Deposit: ${amount}\n💰 New Balance: ${currentUser.balance}`;
};

// ===== EXIT =====
(window as any).exitATM = function () {
  document.getElementById("atmBox")!.classList.add("hidden");
  document.getElementById("loginBox")!.classList.remove("hidden");
  document.getElementById("output")!.innerText = "";
};