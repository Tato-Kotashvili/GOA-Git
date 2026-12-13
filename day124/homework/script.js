// N1
console.log('              1 \n \n')

class Airplane{
    #fuel = 900
    #ticketPrice
    constructor(brand,model,productionYear,fuel,ticketPrice){
        this.brand = brand
        this.model = model
        this.productionYear = productionYear
        this.#fuel = fuel
        this.#ticketPrice = ticketPrice
    }
    get fuel(){
        return 'fuel: ' + this.#fuel
    }
    set fuel(newFuel){
        if(newFuel >= 0 && newFuel <= 1000){
            this.#fuel = newFuel
        }
        else{
            console.log('invalid fuel')
        }
    }
    get ticketPrice(){
        return 'ticket price: ' + this.#ticketPrice
    }
    set ticketPrice(newPrice){
        if(newPrice > 0){
            this.#ticketPrice = newPrice
        }
        else{
            console.log('invalid price')
        }
    }
    fly(kilometers){
        if(kilometers <= 0){
            return 'invalid distance'
        }
        let neededFuel = (kilometers / 100) * 40
        if(neededFuel > this.#fuel){
            return 'not enough fuel'
        }
        else{
            this.#fuel -= neededFuel
        }
    }
    refuel(amount){
        if(amount > 0){
            this.#fuel + amount <= 1000 ? this.#fuel += amount : console.log('too much fuel')
        }
        else{
            console.log('invalid amount')
        }
    }
    calculateFlightCost(passengers){
        let flightCost = passengers * this.#ticketPrice
        if(2026 - this.productionYear > 10){
            flightCost -= flightCost * 0.1
        }
        return 'flight cost: ' + flightCost
    }
    showInfo(){
        return `brand: ${this.brand}\nmodel: ${this.model}\nproduction year: ${this.productionYear}\nfuel: ${this.#fuel}\nticket price: ${this.#ticketPrice}$`
    }
}
class CargoAirplane extends Airplane{
    #currentCargo = 0
    constructor(brand,model,productionYear,fuel,ticketPrice,currentCargo,cargoCapacity){
        super(brand,model,productionYear,fuel,ticketPrice)
        this.#currentCargo = currentCargo
        this.cargoCapacity = cargoCapacity
    }
    get currentCargo(){
        return 'current cargo: ' + this.#currentCargo
    }
    set currentCargo(newCargo){
        if(newCargo > this.cargoCapacity){
            console.log('invalid cargo')
        }
        else{
            this.#currentCargo = newCargo
        }
    }
    loadCargo(weight){
        if(this.#currentCargo + weight <= this.cargoCapacity){
            this.#currentCargo += weight
        }
        else{
            console.log('too much weight being loaded')
        }
    }
    unloadCargo(weight){
        if(this.#currentCargo + weight >= 0){
            this.#currentCargo -= weight
        }
        else{
            console.log('too much weight being unloaded')
        }
    }
    calculateCargoIncome(pricePerKg){
        return 'cargo income: ' + this.#currentCargo * pricePerKg
    }
}
let plane = new CargoAirplane('Boeing','747-8F',2012,750,300,2300,2500)
console.log(plane.currentCargo)
plane.loadCargo(200)
console.log(plane.currentCargo)
plane.unloadCargo(2000)
console.log(plane.currentCargo)
console.log(plane.calculateCargoIncome(10))
console.log(plane.calculateFlightCost(100))
console.log(plane.fuel)
plane.fly(1500)
console.log(plane.fuel)
plane.refuel(800)
console.log(plane.fuel)
console.log(plane.showInfo())







// N2
console.log('\n              2 \n \n')

class HotelRoom{
    #pricePerNight
    #isBooked = false
    constructor(roomNumber,roomType,floor,pricePerNight,isBooked){
        this.roomNumber = roomNumber
        this.roomType = roomType
        this.floor = floor
        this.#pricePerNight = pricePerNight
        this.isBooked = isBooked
    }
    get pricePerNight(){
        return 'price per night: ' + this.#pricePerNight
    }
    set pricePerNight(newPrice){
        if(newPrice > 0){
            this.#pricePerNight = newPrice
        }
        else{
            console.log('invalid price')
        }
    }
    get isBooked(){
        return 'is booked: ' + this.#isBooked
    }
    set isBooked(bool){
        if(typeof bool == 'boolean'){
            this.#isBooked = bool
        }
        else{
            console.log('invalid value')
        }
    }
    bookRoom(nights){
        if(nights <= 0){
            return 'invalid night count'
        }
        if (this.#isBooked){
            return 'already booked'
        }
        this.#isBooked = true
        return 'price for stay: ' + nights * this.#pricePerNight + '$'
    }
    cancelBooking(){
        if(!this.#isBooked){
            return 'room is not booked'
        }
        this.#isBooked = false
        return 'booking was canceled'
    }
    calculateDiscount(nights){
        let totalPrice = nights * this.#pricePerNight
        if(nights >= 5 && nights < 10){
            totalPrice -= totalPrice * 0.1
        }
        else if(nights >= 10){
            totalPrice -= totalPrice * 0.2
        }
        return 'total: ' + totalPrice
    }
    showInfo(){
        return `room number: ${this.roomNumber}\nroom type: ${this.roomType}\nfloor: ${this.floor}\nprice per night: ${this.#pricePerNight}\nis booked: ${this.#isBooked}`
    }
}
class LuxuryRoom extends HotelRoom{
    #serviceFee = 50
    constructor(roomNumber,roomType,floor,pricePerNight,isBooked,hasJacuzzi,hasBalcony,serviceFee){
        super(roomNumber,roomType,floor,pricePerNight,isBooked)
        this.hasJacuzzi = hasJacuzzi
        this.hasBalcony = hasBalcony
        this.#serviceFee = serviceFee
    }
    get serviceFee(){
        return 'service fee: ' + this.#serviceFee
    }
    set serviceFee(newFee){
        if(newFee > 0){
            this.#serviceFee = newFee
        }
        else{
            console.log('invalid fee')
        }
    }
    addLuxuryService(serviceName, price){
        let name = serviceName
        this.#serviceFee += price 
    }
    calculateTotalPrice(nights){
        let price = nights * this.pricePerNight + this.#serviceFee
        return 'total price: ' + price
    }
    showLuxuryInfo(){
        return `room number: ${this.roomNumber}\nroom type: ${this.roomType}\nfloor: ${this.floor}\nprice per night: ${this.pricePerNight}\nis booked? ${this.isBooked}\nhas jacuzzi? ${this.hasJacuzzi}\nhas balcony? ${this.hasBalcony}\nservice fee: ${this.#serviceFee}`
    }
}
let luxury = new LuxuryRoom(275,'deluxe',12,150,true,false,true,20)
console.log(luxury.bookRoom())
console.log(luxury.cancelBooking())
console.log(luxury.bookRoom(10))
console.log(luxury.calculateDiscount(10))
luxury.addLuxuryService('bed breakfast',30)
// console.log(luxury.calculateTotalPrice(50))
console.log(luxury.showLuxuryInfo())
