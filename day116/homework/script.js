// N1
console.log('                1')

let student = ["Goga", "Chalauri", 19, "Tbilisi", 95]
let [name, surname, age, city, grade] = student
console.log('name:', name)
console.log('surname:', surname)
console.log('age:', age)
console.log('city:', city)
console.log('grade:', grade)

console.log(`${name} ${surname} is ${age} years old and has ${grade} points`)




// N2
console.log('                2')

let products = ["Laptop", 2500, "Electronics", 15, true]
let [product, , category, , inStock] = products
inStock ? console.log('product in stock') : console.log('product not in stock')



// N3
console.log('                3')

let exam = ["Nika", 85, "Mathematics", 90, "Physics", 78]
let [name1, mathScore, math, physicsScore, physics] = exam
let sumScore = mathScore + physicsScore
mathScore > physicsScore ? console.log('math score') : console.log('physics score')
console.log(sumScore)



// N4
console.log('                4')

let students = [
    ["Goga", 19, [90, 85, 95]],
    ["Nika", 20, [75, 88, 80]],
    ["Saba", 18, [100, 95, 90]]
];
let [[name2, age2,[first, second, third]], [name3, age3, [first2, second2, third2]], [name4, age4, [first3, second3, third3]]] = students
console.log('score sum for goga:',first + second + third);
[first, second, third].some(s => s == 100) || [first2, second2, third2].some(s => s == 100) || [first3, second3, third3].some(s => s == 100) ? console.log('has a 100') : console.log('doesnt have 100')




// N5
console.log('                5')

let company = [
    "TechVision",
    [
        "Development",
        ["Giorgi", "Nika", "Saba"],
        35000
    ],
    [
        "Marketing",
        ["Ana", "Mariam"],
        12000
    ]
];
let [name5, [devName, [fi, , thi], devBudget], [marName, [fir,sec], marbudget]] = company
console.log('sum of budgets:',devBudget + marbudget)
devBudget > marbudget ? console.log('development budget is more expensive') : console.log('marketing budget is more expensive')



// N6
console.log('                6')

let student1 = {
    name: "Goga",
    surname: "Chalauri",
    age: 19,
    city: "Tbilisi",
    score: 95
};
let {name : studentName, surname : sur, age : ag, city : cit, score : studentScore} = student1
console.log('Full name:', studentName, sur)
studentScore > 90 ? console.log('more than 90') : console.log('less than 90')




// N7
console.log('                7')

let product1 = {
    title: "Gaming Laptop",
    price: 2500,
    category: "Electronics",
    stock: 12,
    available: true
};
let {title : productName, price : productPrice, category : productCategory, stock : quantity, available : inStock1} = product1
console.log('product name and price:', productName, productPrice)
if(inStock1){
    console.log("Product is available")
}
else{
    console.log("Out of stock")
}



// N8
console.log('                8')

let employee = {
    firstName: "Nika",
    lastName: "Beridze",
    position: "Developer",
    salary: 3500,
    experience: 4
};
let {firstName : name6, lastName : surname2, position : jobTitle, salary : income, experience : exp} = employee
console.log('Full name and position:', name6, surname2, jobTitle)
if(exp > 3){
    console.log('experienced')
}
else{
    console.log('not experienced')
}




// N9
console.log('                9')

let car = {
    brand: "BMW",
    model: "M5",
    year: 2023,
    color: "Black",
    price: 85000,
    isElectric: false
};
let {brand : carBrand, model : carModel, year : productionYear, color : carColor, price : carPrice, isElectric : bool} = car
console.log('car:', carBrand, carModel, productionYear)
console.log(productionYear > 2020 ? 'new' : 'old')
console.log(bool ? 'electric' : 'not electric')



// N10
console.log('               10')

let compan = {
    name: "TechVision",
    employees: 45,
    income: 120000,
    expenses: 75000,
    founded: 2018,
    country: "Georgia",
    isActive: true
};
let {name : companyName, employees : employeeCount, income : totalIncome, expenses : totalExpenses, founded : foundationYear, country : nation, isActive : activity} = compan
console.log('profit:', totalIncome - totalExpenses)
console.log(totalIncome - totalExpenses > 500000 ? 'good profit' : 'bad profit')
console.log(foundationYear < 2020 ? 'old company' : 'new company')
console.log(activity ? 'active' : 'inactive')
console.log('income and expense:', totalIncome, totalExpenses)