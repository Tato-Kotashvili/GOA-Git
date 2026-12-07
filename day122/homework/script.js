// N1
console.log('           1  \n \n')

class Vehicle{
    constructor(brand,model,year){
        this.brand = brand
        this.model = model
        this.year = year
    }
    start(){
        return this.brand + ' დაიქოქა'
    }
    stop(){
        return this.brand + ' გაჩერდა'
    }
}
class Car extends Vehicle{
    constructor(brand,model,year,doors){
        super(brand,model,year)
        this.doors = doors
    }
    drive(){
        return 'Vroom vroom'
    }
}
class Motorcycle extends Vehicle{
    constructor(brand,model,year,engine){
        super(brand,model,year)
        this.engine = engine
    }
    wheelie(){
        return 'Wheeeeeelieee'
    }
}
let car1 = new Car('BMW', 'm6',2008,4)
console.log(car1.drive())
console.log(car1)
let motorcycle1 = new Motorcycle('Kawasaki','Ninja H2 R',2022,'4-stroke')
console.log(motorcycle1)
console.log(motorcycle1.wheelie())

console.log(car1.start())
console.log(motorcycle1.start())
console.log(car1.stop())
console.log(motorcycle1.stop())





// N2
console.log('\n \n              2  \n \n')

class Person{
    constructor(name,surname,age){
        this.name = name
        this.surname = surname
        this.age = age
    }
    introduce(){
        return `${this.name} ${this.surname} ${this.age}`
    }
}
class Student extends Person{
    constructor(name,surname,age,grade,subject){
        super(name,surname,age)
        this.grade = grade
        this.subject = subject
    }
    study(){
        return this.name + ' is studying ' + this.subject
    }
}
class Teacher extends Person{
    constructor(name,surname,age,salary,subject){
        super(name,surname,age)
        this.salary = salary
        this.subject = subject
    }
    teach(){
        return this.name + ' is teaching ' + this.subject
    }
}
let student = new Student('tato','kotashvili',15,10,'maths')
console.log(student)
console.log(student.introduce())
console.log(student.study())
let teacher = new Teacher('goga','chalauri',22,3000,'programming')
console.log(teacher)
console.log(teacher.introduce())
console.log(teacher.teach())








// N3
console.log('\n \n              3  \n \n')

class Character{
    constructor(name,health,level){
        this.name = name
        this.health = health
        this.level = level
    }
    introduce(){
        return `${this.name} lvl: ${this.level}`
    }
    showHealth(){
        return `health: ${this.health}`
    }
}
class Warrior extends Character{
    constructor(name,health,level,weapon){
        super(name,health,level)
        this.weapon = weapon
    }
    attack(){
        return `${this.name} attacks enemy using ${this.weapon}`
    }
}
class Mage extends Character{
    constructor(name,health,level,magicType){
        super(name,health,level)
        this.magic = magicType
    }
    castSpell(){
        return `${this.name} casts ${this.magic} onto enemy`
    }
}
class Archer extends Character{
    constructor(name,health,level,arrowCount){
        super(name,health,level)
        this.arrows = arrowCount
    }
    shoot(){
        return `${this.name} shoots an arrow`
    }
}
let warrior = new Warrior('knight', 150, 25, 'sword')
console.log(warrior)
console.log(warrior.attack())
console.log(warrior.showHealth())
console.log(warrior.introduce())
let mage = new Mage('wizard', 50, 45, 'fire')
console.log(mage)
console.log(mage.castSpell())
console.log(mage.showHealth())
console.log(mage.introduce())
let archer = new Archer('apollo', 75, 35, 'starfall')
console.log(archer)
console.log(archer.shoot())
console.log(archer.showHealth())
console.log(archer.introduce())






// N4
console.log('\n \n              4  \n \n')

class LibraryItem{
    constructor(title, author, year){
        this.title = title
        this.author = author
        this.year = year
    }
    showInfo(){
        return `${this.title} by ${this.author} written in ${this.year}`
    }
    getAge(){
        return `${2026 - this.year} years passed after being published`
    }
}
class Book extends LibraryItem{
    constructor(title, author, year, pages, genre){
        super(title, author, year)
        this.pages = pages
        this.genre = genre
    }
    read(){
        return `${this.title} is being read`
    }
}
class Magazine extends LibraryItem{
    constructor(title, author, year, issueNumber, month){
        super(title, author, year)
        this.num = issueNumber
        this.month = month
    }
    open(){
        return 'opened a message from ' + this.title 
    }
}
let book = new Book('crime and punishment', 'Fyodor Dostoevsky', 1866, 'romance')
console.log(book)
console.log(book.read())
console.log(book.getAge())
console.log(book.showInfo())
let magazine = new Magazine('the right way to get it wrong','david kaiser',2012,'vol. 306 issue 6', 'june')
console.log(magazine)
console.log(magazine.open())
console.log(magazine.getAge())
console.log(magazine.showInfo())







// N5
console.log('\n \n              5  \n \n')

class Product{
    constructor(name, price, brand){
        this.name = name
        this.price = price
        this.brand = brand
    }
    showInfo(){
        return `${this.name} - ${this.price} - ${this.brand}`
    }
    showPrice(){
        return `${this.name} - ${this.price}`
    }
}
class Phone extends Product{
    constructor(name, price, brand, storage, camera){
        super(name, price, brand)
        this.stor = storage
        this.cam = camera
    }
    takePhoto(){
        return 'Cheeeeese'
    }
}
class Laptop extends Product{
    constructor(name, price, brand, ram, processor){
        super(name, price, brand)
        this.ram = ram
        this.proc = processor
    }
    runProgram(){
        return 'tidin tidin'
    }
}
class Headphones extends Product{
    constructor(name, price, brand,wireless, battery){
        super(name, price, brand)
        this.wire = wireless
        this.bat = battery
    }
    playMusic(){
        return 'headphone runnin peak music :)'
    }
}
let phon = new Phone('phone', 2000, 'iphone', '256gb','48mp f/1.78')
console.log(phon)
console.log(phon.showInfo())
console.log(phon.showPrice())
console.log(phon.takePhoto())
let lap = new Laptop('laptop', 3300, 'MSI', '16gb','i7 240h')
console.log(lap)
console.log(lap.showInfo())
console.log(lap.showPrice())
console.log(lap.runProgram())
let headphon = new Headphones('headphones', 300, 'airpods',true,'3000mah')
console.log(headphon)
console.log(headphon.showInfo())
console.log(headphon.showPrice())
console.log(headphon.playMusic())