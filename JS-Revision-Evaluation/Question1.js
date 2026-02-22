//closure for private state
function createBankAccount(){
    let balance = 0; //private variable
    const transactionHistory = []; //private variable

    return {
        deposit(amount){
            if(amount <= 0){
                console.log("Deposit amount must be positive.");
                return;
            }
            balance += amount;
            transactionHistory.push({type: 'deposit', amount, date: new Date()});
            console.log(`Deposited: $${amount}. Current balance: $${balance}`);
        },
        withdraw(amount){
            if(amount <= 0){
                console.log("Withdrawal amount must be positive.");
                return;
            }
            if(amount > balance){
                console.log("Insufficient funds.");
                return;
            }
            balance -= amount;
            transactionHistory.push({type: 'withdrawal', amount, date: new Date()});
            console.log(`Withdrew: $${amount}. Current balance: $${balance}`);
        },
        getBalance(){
            return balance;
        },
        getTransactionHistory(){
            return transactionHistory;
        }
    };
}
const myAccount = createBankAccount();
myAccount.deposit(100);
myAccount.withdraw(30);
console.log(`Current Balance: $${myAccount.getBalance()}`);
console.log("Transaction History:", myAccount.getTransactionHistory());
