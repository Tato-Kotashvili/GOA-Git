// N1
console.log('               1')
function calculateScores(studentName, subject, ...scores){
    let sum = scores.reduce((acc, curr) => acc + curr)
    let avg = sum / scores.length
    return avg >= 90 ? 'Excellent' : avg >= 70 ? 'Good' : 'Needs improvement'
}
console.log(calculateScores('tato', 'math', (100,95,96,90)))
console.log(calculateScores('levan', 'IT', (85,90,95,20)))
console.log(calculateScores('andro', 'literature', (70,81,76,80)))


// N2
console.log('               2')

const students = ["Goga", "Nika", "Ana", "Luka", "Mariam", "Gio"];
let [student1,student2, ...otherStudents] = students
console.log(student1)
console.log(student2)
console.log(otherStudents)

let newOthers = [...otherStudents, 'Saba']
console.log(newOthers)


// N3
console.log('               3')

const employee = {
    name: "Goga",
    age: 22,
    position: "Developer",
    salary: 3000,
    city: "Tbilisi",
    experience: 3
};
let {name, position, ...otherInfo} = employee
console.log(name, position)
console.log(otherInfo)

let updatedEmployee = {
    ...otherInfo,
    department : 'IT'
}
console.log(updatedEmployee)