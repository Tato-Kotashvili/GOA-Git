// N1
console.log('              1 \n \n')

class BankAcc{
    #balance = 1000
    constructor(name,number, balance){
        this.name = name
        this.number = number
        this.#balance = balance
    }
    get balance(){
        return this.#balance == 0 ? 'broke' : 'balance: ' + this.#balance
    }
    set balance(newBalance){
        this.#balance < 0 ? console.log('invalid balance') : this.#balance = newBalance
    }
    deposit(amount){
        this.#balance += amount
    }
    withdraw(amount){
        this.#balance - amount >= 0 ? this.#balance -= amount : console.log('not enough')
    }
    showAccountInfo(){
        return `name: ${this.name}\nnumber: ${this.number}\nbalance: ${this.#balance}`
    }
}
let tota = new BankAcc('tato', '1234', 1000)
console.log(tota.balance)
tota.balance = 1500
console.log(tota.balance)
tota.deposit(500)
console.log(tota.balance)
tota.withdraw(1500)
console.log(tota.balance)
console.log(tota.showAccountInfo())