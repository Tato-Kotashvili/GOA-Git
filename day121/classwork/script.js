// N1
console.log('            1')
console.log('\n')
class Car{
    constructor(brand, model, year, color){
        this.brand = brand
        this.model = model
        this.year = year
        this.color = color
    }
    getInfo(){
        return `${this.brand} ${this.model} ${this.year} ${this.color}`
    }
    changeColor(newColor){
        this.color = newColor
    }
    getAge(){
        return 2026 - this.year
    }
    startEngine(){
        console.log('Vroom vroom')
    }
}
let car = new Car('toyota', 'camry', 2012, 'silver')
car.changeColor('black')
console.log(car.getInfo())
console.log(car.getAge())
car.startEngine()