"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const readlineSync = __importStar(require("readline-sync"));
// user ko null se start karo
let user = null;
// ===== SIGNUP =====
function signup() {
    console.log("===== SIGNUP =====");
    const username = readlineSync.question("Create Username: ").trim();
    const pinInput = readlineSync.question("Create PIN: ").trim();
    const pin = Number(pinInput);
    if (!username || isNaN(pin)) {
        console.log("❌ Invalid Input\n");
        signup(); // dobara signup
        return;
    }
    user = {
        username,
        pin,
        balance: 10000,
    };
    console.log("✅ Account Created Successfully\n");
}
// ===== LOGIN =====
function login() {
    console.log("===== LOGIN =====");
    const username = readlineSync.question("Enter Username: ").trim();
    const pin = Number(readlineSync.question("Enter PIN: ").trim());
    if (user !== null &&
        username === user.username &&
        pin === user.pin) {
        console.log("✅ Login True\n");
        return true;
    }
    else {
        console.log("❌ Login False\n");
        return false;
    }
}
// ===== ATM MENU =====
function atmMenu() {
    console.log("===== ATM MENU =====");
    console.log("1. Check Balance");
    console.log("2. Withdraw Cash");
    console.log("3. Deposit Cash");
    console.log("4. Exit");
    const choice = Number(readlineSync.question("Select Option: "));
    switch (choice) {
        case 1:
            console.log(`💰 Your Balance: ${user?.balance}\n`);
            atmMenu();
            break;
        case 2:
            const withdrawAmount = Number(readlineSync.question("Enter Withdraw Amount: "));
            if (user && withdrawAmount <= user.balance) {
                user.balance -= withdrawAmount;
                console.log(`✅ Withdraw Successful: ${withdrawAmount}`);
                console.log(`💰 Remaining Balance: ${user.balance}\n`);
            }
            else {
                console.log("❌ Insufficient Balance\n");
            }
            atmMenu();
            break;
        case 3:
            const depositAmount = Number(readlineSync.question("Enter Deposit Amount: "));
            if (user) {
                user.balance += depositAmount;
                console.log(`✅ Deposit Successful: ${depositAmount}`);
                console.log(`💰 New Balance: ${user.balance}\n`);
            }
            atmMenu();
            break;
        case 4:
            console.log("👋 Thank you for using ATM");
            break;
        default:
            console.log("❌ Invalid Option\n");
            atmMenu();
    }
}
// ===== MAIN =====
signup(); // pehle signup
if (login()) {
    atmMenu();
}
else {
    console.log("🚫 Access Denied");
}
