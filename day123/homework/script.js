// N1
console.log('             1 \n \n')

class Product{
    #stock = 10
    constructor(name, price,category,stock){
        this.name = name
        this.price = price
        this.category = category
        this.#stock = stock
    }
    get stock(){
        return this.#stock
    }
    set stock(newStock){
        if(newStock < 0){
            console.log('invalid amount')
        }
        else{
            this.#stock = newStock
        }
    }
    sell(quantity){
        this.#stock -= quantity
    }
    restock(quantity){
        this.#stock += quantity
    }
    showInfo(){
        return `-- product name: ${this.name}\n-- price: ${this.price}lari\n-- category: ${this.category}\n-- stock: ${this.#stock}`
    }
}
class DiscountProduct extends Product{
    #discount
    constructor(name, price,category,stock,discount){
        super(name, price,category,stock)
        this.#discount = discount
    }
    getFinalPrice(){
        this.price = this.price - this.price * this.#discount / 100
    }
    showInfo(){
        return `-- product name: ${this.name}\n-- price: ${this.price}lari\n-- category: ${this.category}\n-- discount: ${this.#discount}%`
    }
}
let product1 = new Product('adidas',150,'shoes',20)
console.log('stock:',product1.stock)
product1.stock = 15
console.log('stock:',product1.stock)
product1.sell(7)
console.log('stock:',product1.stock)
product1.restock(20)
console.log('stock:',product1.stock)
console.log(product1.showInfo())
let product2 = new DiscountProduct('adidas',150,'shoes',25,10)
console.log('without discount:',product2.price)
product2.getFinalPrice()
console.log('with discount:',product2.price)
console.log(product2.showInfo())







// N2
console.log('\n \n             2 \n \n')

class Person{
    #age
    constructor(name, age, city){
        this.name = name
        this.#age = age
        this.city = city
    }
    get age(){
        return this.#age
    }
    set age(newAge){
        if(newAge < 0){
            console.log('invalid age')
        }
        else{
            this.#age = newAge
        }
    }
    introduce(){
        return `--name: ${this.name}\n--age: ${this.#age}\n--city: ${this.city}`
    }
}
class Student extends Person{
    #grade = 0
    constructor(name, age, city,university,course,grade){
        super(name, age, city)
        this.university = university
        this.course = course
        this.#grade = grade
    }
    get grade(){
        return 'grade: ' + this.#grade
    }
    set grade(setGrade){
        setGrade >= 0 && setGrade <= 100 ? this.#grade = setGrade : console.log('invalid grade')
    }
    addGrade(points){
        this.#grade += points
    }
    showStudentInfo(){
        return `--name: ${this.name}\n--age: ${this.age}\n--city: ${this.city}\n--uni: ${this.university}\n--course: ${this.course}`
    }
}
let student1 = new Student('goga',22,'tbilisi','tsu','computer science', 87)
student1.addGrade(10)
console.log(student1.grade)
student1.grade = 91
console.log(student1.grade)
console.log(student1.showStudentInfo())
console.log('age:',student1.age)
student1.age = 19
console.log('age:',student1.age)
console.log(student1.introduce())









// N3
console.log('\n \n             3 \n \n')

class BankAccount{
    #balance = 1000
    constructor(owner, accountNumber, balance){
        this.owner = owner
        this.accountNumber = accountNumber
        this.#balance = balance
    }
    get balance(){
        return 'balance: ' + this.#balance
    }
    set balance(newBalance){
        newBalance >= 0 ? this.#balance = newBalance : console.log('invalid balance')
    }
    deposit(amount){
        this.#balance += amount
    }
    withdraw(amount){
        this.#balance >= amount ? this.#balance -= amount : console.log('not enough money')
    }
    showAccountInfo(){
        return `--owner: ${this.owner}\n--accountnumber: ${this.accountNumber}\n--balance: ${this.#balance}lari`
    }
}
class PremiumAccount extends BankAccount{
    #bonusBalance = 0
    constructor(owner, accountNumber, balance,bonusBalance,cashBackPercent){
        super(owner, accountNumber, balance)
        this.#bonusBalance = bonusBalance
        this.cash = cashBackPercent
    }
    get bonusBalance(){
        return 'bonus balance: ' + this.#bonusBalance
    }
    set bonusBalance(set){
        set >= 0 ? this.#bonusBalance = set : console.log('invalid balance')
    }
    withdraw(amount){
        this.balance >= amount ? this.balance -= amount * (100 - this.cashBackPercent) / 100  : console.log('not enough money')
    }
    useBonus(){
        this.balance += this.#bonusBalance
    }
    showAccountInfo(){
        return `--owner: ${this.owner}\n--accountnumber: ${this.accountNumber}\n--balance: ${this.balance}lari\n--bonus: ${this.#bonusBalance}lari`
    }
}

let acc1 = new BankAccount('tota', '1234', 1000)
console.log(acc1.showAccountInfo())
acc1.deposit(200)
console.log(acc1.balance)
acc1.withdraw(700)
console.log(acc1.balance)
acc1.balance = 6767
console.log(acc1.balance)
console.log('\n')
let acc2 = new PremiumAccount('levan', '00000000', 5000,1000,10)
console.log(acc2.balance)
acc2.useBonus
console.log(acc2.balance)
