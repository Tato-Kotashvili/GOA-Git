// N1
console.log('              1')
function analyzeNumbers(name, ...numbers){
    let sum = numbers.reduce((a,c) => a+c)
    let biggest = Math.max(...numbers)
    let smallest = Math.min(...numbers)
    let newNumbers = [...numbers, 7,8]
    console.log(name,sum,biggest,smallest)
    console.log(newNumbers)
}
analyzeNumbers('positives', 1,2,3,4,5,6)
analyzeNumbers('negatives', -1,-2,-3,-4,-5,-6)



// N2
console.log('              2')

function createCart(customer, ...products){
    let otherCart = ['apple','banana']
    let newCart = [...products, ...otherCart]
    return {
        customer,
        newCart
    }
}
console.log(createCart('tato', 'kiwi','pineapple','watermelon'))



// N3
console.log('              3')

const scores1 = [95, 88, 76, 92, 65, 100, 81];
let [score1, score2, ...otherscores] = scores1
let scoreList = [score1,score2,...otherscores,10]
let scoreSum = scoreList.reduce((a,c) => a+c)
console.log(score1)
console.log(score2)
console.log(...otherscores)
console.log(scoreList)
console.log(scoreSum)



// N4
console.log('              4')

const players = ["Goga", "Nika", "Luka", "Gio", "Saba", "Davit"];
let [captain, viceCaptain, ...otherPlayers] = players
let newPlayerList = [...players, 'Giorgi']
let [New_Captain, ...otherPlayers1] = newPlayerList
console.log(newPlayerList)


// N5
console.log('              5')

const user = {
    name: "Goga",
    age: 22,
    city: "Tbilisi",
    profession: "Developer",
    experience: 3,
    salary: 2500
};
let {name, age, ...otherInfo} = user
let newUser = {
    ...user,
    salary: 3500,
    isEmployed: true
}
console.log(newUser)



// N6
console.log('              6')

const phone = {
    brand: "Samsung",
    model: "S24",
    price: 2500,
    color: "Black",
    storage: 256,
    battery: 95
};
let {brand,model,...phoneInfo} = phone
let newPhone = {
    ...phone,
    price: 2200,
    color: 'White',
    isAvailable: true
}
console.log(newPhone)



// N7
console.log('              7')

const exam = {
    student: "Nika",
    subject: "JavaScript",
    scores: [90, 85, 95, 80, 100],
    teacher: "Goga",
    status: "Completed"
};
let {student, scores, ...examInfo} = exam
let [scor1,scor2] = scores
let newScores = [...scores, 100]
let updatedExam = {
    ...exam,
    scores: newScores,
    status: 'Excellent'
}
console.log(updatedExam)



// N8
console.log('              8')

const employee = {
    name1: "Giorgi",
    position: "Frontend Developer",
    salary1: 3000,
    age: 25,
    skills: ["HTML", "CSS", "JavaScript", "React"],
    city: "Tbilisi"
};
let {name1, skills, ...employeeInfo} = employee
let [skill1, skill2, ...otherSkills] = skills
let newSkillList = [...skills,'Node.js','MongoDB']
let newEmployee = {
    ...employee,
    salary1: 4000,
    isSenior: true
}
console.log(newEmployee)



// N9
console.log('              9')

const order = {
    orderId: 101,
    customer: "Goga",
    products: ["Laptop", "Mouse", "Keyboard", "Monitor"],
    prices: [2500, 50, 120, 700],
    city: "Tbilisi",
    status: "Pending"
};
let {orderId, products, prices, ...orderInfo} = order
let [product1,product2, ...otherProducts] = products
let newProducts = [...products, 'Headphones']
let [price1,price2,...otherPrices] = prices
let newPrices = [...prices, 200]
let newOrder = {
    ...order,
    status: 'Completed',
    prices: newPrices,
    products: newProducts
}
console.log(newOrder)
console.log('total:',newPrices.reduce((a,c) => a+c))



// N10
console.log('             10')

const character = {
    name2: "Shadow",
    level: 10,
    health: 100,
    energy: 80,
    weapons: ["Sword", "Bow", "Dagger"],
    skills2: ["Attack", "Defense", "Stealth"],
    country: "Georgia"
};
let {name2,level,weapons,skills2,...characterInfo} = character
let [mainWeapon, ...otherWeapons] = weapons
let [mainSkill1,mainSkill2,...otherSkills1] = skills2
let newWeapons = [...weapons, 'Magic Staff']
let newSkills = [...skills2, 'Healing']
console.log(newSkills)
let newCharacter = {
    ...character,
    health: 150,
    energy: 100,
}



// N11
console.log('             11')

class Student{
    constructor(firstName,lastName,age,grade){
        this.name = firstName
        this.lastName = lastName
        this.age = age
        this.grade = grade 
    }
}
let student1 = new Student('tato', 'kotashvili', 15, 10)
let student2 = new Student('nikoloz', 'shonia', 14, 9)
let student3 = new Student('nugzar', 'nugzarov', 17, 12)
console.log(student1)
console.log(student2)
console.log(student3)


// N12
console.log('             12')

class Car{
    constructor(brand, model, year, color){
        this.brand = brand
        this.model = model,
        this.year = year,
        this.color = color
    }
}
let car1 = new Car('BMW','E30', 2023, 'red')
let car2 = new Car('toyota','prius', 2011, 'black')
console.log(car1)
console.log(car2)



// N13
console.log('             13')

class University{
    constructor(name,city,studentCount,faculties,isPublic){
        this.name = name,
        this.city = city,
        this.studentCount = studentCount,
        this.faculties = faculties,
        this.isPublic = isPublic
    }
}
let uni1 = new University('tsu','tbilisi',2000,['economics','science','law'],true)
let uni2 = new University('javaxishvili','tbilisi',1000,['medicine','law','psychology'],false)
console.log(uni1)
console.log(uni2)



// N14
console.log('             14')

class Superhero{
    constructor(name,realName,age,power,city){
        this.name = name,
        this.realName = realName,
        this.age = age,
        this.power = power,
        this.city = city
    }
}
let hero1 = new Superhero('spiderman','Peter',19,'webs','new york')
let hero2 = new Superhero('batman','bruce',35,'intelligence','gotham')
let hero3 = new Superhero('hulk','robert',40,'strength','new york')
