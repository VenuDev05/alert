console.log('Set method')
let setStr = ['M', 'M', 'E', 'R', 'R', 'R', 'N', 'N']
let setVal = new Set(setStr)
console.log(setVal)

console.log('Map method')
let mapVal = new Map([
    ['venu', 20],
    [19, 'revathi'],
    ['deepanya', 19]
])
let final1 = mapVal.get('venu')
console.log('Key value :', final1)
let final2 = mapVal.get(19)
console.log('key value :', final2)

console.log('Math functions')

console.log('Math.round()')
let round = Math.round(4.6)
console.log('Round value of 4.6 is', round)

console.log('Math.random()')
let random = Math.random()
console.log('Random value :', random)

console.log('Math.floor()')
let floor = Math.floor(4.9)
console.log('Floor value of 4.9 is', floor)

console.log('Math.ceil()')
let ceil = Math.ceil(4.1)
console.log('Ceil value of 4.1 is', ceil)

console.log('1 to 10 numbers print by Math function with random values')
let randomValue = Math.floor(Math.random() * 10 + 1)
console.log('Random between 1 to 10 :', randomValue)

console.log('Single Inheritance')
class A {
    constructor(animal) {
        this.animalName = animal
    }
    now() {
        return 'This is a' + this.animalName
    }
}
class B extends A {
    constructor(animal, sound) {
        super(animal)
        this.animalSound = sound
    }
    show() {
        return this.now() + 'It sounds like' + this.animalSound
    }
}
let myAnimal1 = new B('dog', 'bow bow')
let myAnimal2 = new B('cat', 'meow meow')
let myAnimal3 = new B('goat', 'meha meha')
let myAnimal4 = new B('cow', 'maaa maaaa')
let myAnimal5 = new B('horse', 'neighs')
let myAnimal6 = new B('pig', 'grunts')
let myAnimal7 = new B('Lion', 'roars')
let myAnimal8 = new B('tiger', 'roars')
let myAnimal9 = new B('wolf', 'howls')
let myAnimal10 = new B('fox', 'screams')
console.log(myAnimal1)
console.log(myAnimal2)
console.log(myAnimal3)
console.log(myAnimal4)
console.log(myAnimal5)
console.log(myAnimal6)
console.log(myAnimal7)
console.log(myAnimal8)
console.log(myAnimal9)
console.log(myAnimal10)


function press() {
    alert('hello world')
}