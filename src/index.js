class Animals {
    static maxAge = 500;
    static maxWeight = 300000;

    #age;
    #name;
    #limbAmount;
    #weight;

    constructor(age, name, limbAmount, weight) {
        this.age = age;
        this.name = name;
        this.limbAmount = limbAmount;
        this.weight = weight;
    }

    get age() {
        return this.#age;
    }

    get name() {
        return this.#name;
    }

    get limbAmount() {
        return this.#limbAmount;
    }

    get weight() {
        return this.#weight;
    }

    set age(value) {
        if (
            typeof value !== "number" ||
            value < 0 ||
            !Number.isInteger(value) ||
            value > Animals.maxAge
        ) {
            throw new Error(
                `Age must be a integer not negative number not be bigger than ${Animals.maxAge}!`
            );
        }
        this.#age = value;
    }

    set weight(value) {
        if (
            typeof value !== "number" ||
            value < 0 ||
            !Number.isInteger(value) ||
            value > Animals.maxWeight
        ) {
            throw new Error(
                `Weight must be a integer not negative number not be bigger than ${Animals.maxWeight}!`
            );
        }
        this.#weight = value;
    }

    set name(value) {
        if (typeof value !== "string" || value.length < 1) {
            throw new Error("Name must be a string and not be empty");
        }
        this.#name = value;
    }

    set limbAmount(value) {
        if (
            typeof value !== "number" ||
            value < 0 ||
            !Number.isInteger(value)
        ) {
            throw new Error(
                "Limb amount must be a integer not negative number!"
            );
        }
        this.#limbAmount = value;
    }

    static isAnimal(obj) {
        return obj instanceof Animals;
    }

    move() {
        return `Animal ${this.#name} moves`;
    }

    say(text) {
        return `Animal ${this.#name} says:"${text}"`;
    }

    eat() {
        return `Animal ${this.#name} eats`;
    }
}

class Mammals extends Animals {
    static maxWeight = 200000;
    static maxAge = 200;

    constructor(age, name, limbAmount, weight) {
        super(age, name, limbAmount, weight);
    }

    set age(value) {
        if (
            typeof value !== "number" ||
            value < 0 ||
            !Number.isInteger(value) ||
            value > Mammals.maxAge
        ) {
            throw new Error(
                `Age must be a integer not negative number not be bigger than ${Mammals.maxAge}!`
            );
        }
        super.age = value;
    }

    set weight(value) {
        if (
            typeof value !== "number" ||
            value < 0 ||
            !Number.isInteger(value) ||
            value > Mammals.maxWeight
        ) {
            throw new Error(
                `Weight must be a integer not negative number not be bigger than ${Mammals.maxWeight}!`
            );
        }
        super.weight = value;
    }

    static isMammal(obj) {
        return obj instanceof Mammals;
    }
}

class Birds extends Animals {
    static maxWeight = 200;
    static maxAge = 80;

    constructor(age, name, limbAmount, weight) {
        super(age, name, limbAmount, weight);
    }

    set age(value) {
        if (
            typeof value !== "number" ||
            value < 0 ||
            !Number.isInteger(value) ||
            value > Birds.maxAge
        ) {
            throw new Error(
                `Age must be a integer not negative number not be bigger than ${Birds.maxAge}!`
            );
        }
        super.age = value;
    }

    set weight(value) {
        if (
            typeof value !== "number" ||
            value < 0 ||
            !Number.isInteger(value) ||
            value > Birds.maxWeight
        ) {
            throw new Error(
                `Weight must be a integer not negative number not be bigger than ${Birds.maxWeight}!`
            );
        }
        super.weight = value;
    }

    static isBird(obj) {
        return obj instanceof Birds;
    }

    move() {
        return `Bird ${this.name} moves`;
    }

    say(text) {
        return `Bird ${this.name} says:"${text}"`;
    }

    eat() {
        return `Bird ${this.name} eats`;
    }
}

class Fish extends Animals {
    static maxWeight = 25000;
    static maxAge = 500;

    constructor(age, name, limbAmount, weight) {
        super(age, name, limbAmount, weight);
    }

    set age(value) {
        if (
            typeof value !== "number" ||
            value < 0 ||
            !Number.isInteger(value) ||
            value > Fish.maxAge
        ) {
            throw new Error(
                `Age must be a integer not negative number not be bigger than ${Fish.maxAge}!`
            );
        }
        super.age = value;
    }

    set weight(value) {
        if (
            typeof value !== "number" ||
            value < 0 ||
            !Number.isInteger(value) ||
            value > Fish.maxWeight
        ) {
            throw new Error(
                `Weight must be a integer not negative number not be bigger than ${Fish.maxWeight}!`
            );
        }
        super.weight = value;
    }

    static isFish(obj) {
        return obj instanceof Fish;
    }

    move() {
        return `Fish ${this.name} moves`;
    }

    say(text) {
        return `Fish ${this.name} says:"${text}"`;
    }

    eat() {
        return `Fish ${this.name} eats`;
    }
}

class Predators extends Mammals {
    static maxWeight = 1000;
    static maxAge = 50;

    constructor(age, name, limbAmount, weight) {
        super(age, name, limbAmount, weight);
    }

    set age(value) {
        if (
            typeof value !== "number" ||
            value < 0 ||
            !Number.isInteger(value) ||
            value > Predators.maxAge
        ) {
            throw new Error(
                `Age must be a integer not negative number not be bigger than ${Predators.maxAge}!`
            );
        }
        super.age = value;
    }

    set weight(value) {
        if (
            typeof value !== "number" ||
            value < 0 ||
            !Number.isInteger(value) ||
            value > Predators.maxWeight
        ) {
            throw new Error(
                `Weight must be a integer not negative number not be bigger than ${Predators.maxWeight}!`
            );
        }
        super.weight = value;
    }

    static isPredator(obj) {
        return obj instanceof Predators;
    }
}

class Whales extends Mammals {
    static maxWeight = 200000;
    static maxAge = 200;

    constructor(age, name, limbAmount, weight) {
        super(age, name, limbAmount, weight);
    }

    set age(value) {
        if (
            typeof value !== "number" ||
            value < 0 ||
            !Number.isInteger(value) ||
            value > Whales.maxAge
        ) {
            throw new Error(
                `Age must be a integer not negative number not be bigger than ${Whales.maxAge}!`
            );
        }
        super.age = value;
    }

    set weight(value) {
        if (
            typeof value !== "number" ||
            value < 0 ||
            !Number.isInteger(value) ||
            value > Whales.maxWeight
        ) {
            throw new Error(
                `Weight must be a integer not negative number not be bigger than ${Whales.maxWeight}!`
            );
        }
        super.weight = value;
    }

    static isWhale(obj) {
        return obj instanceof Whales;
    }
}

class Primates extends Mammals {
    static maxWeight = 250;
    static maxAge = 150;

    constructor(age, name, limbAmount, weight) {
        super(age, name, limbAmount, weight);
    }

    set age(value) {
        if (
            typeof value !== "number" ||
            value < 0 ||
            !Number.isInteger(value) ||
            value > Primates.maxAge
        ) {
            throw new Error(
                `Age must be a integer not negative number not be bigger than ${Primates.maxAge}!`
            );
        }
        super.age = value;
    }

    set weight(value) {
        if (
            typeof value !== "number" ||
            value < 0 ||
            !Number.isInteger(value) ||
            value > Primates.maxWeight
        ) {
            throw new Error(
                `Weight must be a integer not negative number not be bigger than ${Primates.maxWeight}!`
            );
        }
        super.weight = value;
    }

    static isPrimate(obj) {
        return obj instanceof Primates;
    }
}

class Dog extends Predators {
    static maxWeight = 150;
    static maxAge = 30;

    constructor(age, name, limbAmount, weight) {
        super(age, name, limbAmount, weight);
    }

    set age(value) {
        if (
            typeof value !== "number" ||
            value < 0 ||
            !Number.isInteger(value) ||
            value > Dog.maxAge
        ) {
            throw new Error(
                `Age must be a integer not negative number not be bigger than ${Dog.maxAge}!`
            );
        }
        super.age = value;
    }

    set weight(value) {
        if (
            typeof value !== "number" ||
            value < 0 ||
            !Number.isInteger(value) ||
            value > Dog.maxWeight
        ) {
            throw new Error(
                `Weight must be a integer not negative number not be bigger than ${Dog.maxWeight}!`
            );
        }
        super.weight = value;
    }

    static isDog(obj) {
        return obj instanceof Dog;
    }

    move() {
        return `Dog ${this.name} moves`;
    }

    say(text) {
        return `Dog ${this.name} says:"${text}"`;
    }

    eat() {
        return `Dog ${this.name} eats`;
    }
}

class Dolphin extends Whales {
    static maxWeight = 6000;
    static maxAge = 100;

    constructor(age, name, limbAmount, weight) {
        super(age, name, limbAmount, weight);
    }

    set age(value) {
        if (
            typeof value !== "number" ||
            value < 0 ||
            !Number.isInteger(value) ||
            value > Dolphin.maxAge
        ) {
            throw new Error(
                `Age must be a integer not negative number not be bigger than ${Dolphin.maxAge}!`
            );
        }
        super.age = value;
    }

    set weight(value) {
        if (
            typeof value !== "number" ||
            value < 0 ||
            !Number.isInteger(value) ||
            value > Dolphin.maxWeight
        ) {
            throw new Error(
                `Weight must be a integer not negative number not be bigger than ${Dolphin.maxWeight}!`
            );
        }
        super.weight = value;
    }

    static isDolphin(obj) {
        return obj instanceof Dolphin;
    }

    move() {
        return `Dolphin ${this.name} moves`;
    }

    say(text) {
        return `Dolphin ${this.name} says:"${text}"`;
    }

    eat() {
        return `Dolphin ${this.name} eats`;
    }
}

class Human extends Primates {
    static maxWeight = 300;
    static maxAge = 150;

    constructor(age, name, limbAmount, weight) {
        super(age, name, limbAmount, weight);
    }

    set age(value) {
        if (
            typeof value !== "number" ||
            value < 0 ||
            !Number.isInteger(value) ||
            value > Human.maxAge
        ) {
            throw new Error(
                `Age must be a integer not negative number not be bigger than ${Human.maxAge}!`
            );
        }
        super.age = value;
    }

    set weight(value) {
        if (
            typeof value !== "number" ||
            value < 0 ||
            !Number.isInteger(value) ||
            value > Human.maxWeight
        ) {
            throw new Error(
                `Weight must be a integer not negative number not be bigger than ${Human.maxWeight}!`
            );
        }
        super.weight = value;
    }

    static isHuman(obj) {
        return obj instanceof Human;
    }

    move() {
        return `Human ${this.name} moves`;
    }

    say(text) {
        return `Human ${this.name} says:"${text}"`;
    }

    eat() {
        return `Human ${this.name} eats`;
    }
}

console.log("=== ANIMALS ===");
const a1 = new Animals(10, "Animal1", 4, 100);
const a2 = new Animals(5, "Animal2", 2, 50);
console.log(a1.move());
console.log(a2.say("hi"));
console.log(a1.eat());

console.log("=== MAMMALS ===");
const m1 = new Mammals(12, "Mammal1", 4, 80);
const m2 = new Mammals(7, "Mammal2", 4, 60);
console.log(m1.move());
console.log(m2.say("hello"));
console.log(m1.eat());

console.log("=== BIRDS ===");
const b1 = new Birds(3, "Eagle", 2, 5);
const b2 = new Birds(2, "Parrot", 2, 1);
console.log(b1.move());
console.log(b2.say("chirp"));
console.log(b1.eat());

console.log("=== FISH ===");
const f1 = new Fish(4, "Shark", 0, 200);
const f2 = new Fish(1, "Salmon", 0, 10);
console.log(f1.move());
console.log(f2.say("blub"));
console.log(f1.eat());

console.log("=== PREDATORS ===");
const p1 = new Predators(6, "Bear", 4, 300);
const p2 = new Predators(3, "Wolf", 4, 50);
console.log(p1.move());

console.log("=== WHALES ===");
const w1 = new Whales(80, "Blue Whale", 0, 150000);
const w2 = new Whales(40, "Humpback", 0, 30000);
console.log(w1.say("sound"));

console.log("=== PRIMATES ===");
const pr1 = new Primates(25, "Chimp", 4, 50);
const pr2 = new Primates(30, "Gorilla", 4, 150);
console.log(pr1.eat());

console.log("=== DOG ===");
const d1 = new Dog(5, "Rex", 4, 20);
const d2 = new Dog(8, "Buddy", 4, 25);
console.log(d1.move());

console.log("=== DOLPHIN ===");
const do1 = new Dolphin(10, "Flippy", 0, 300);
const do2 = new Dolphin(12, "Wave", 0, 250);
console.log(do1.say("click"));

console.log("=== HUMAN ===");
const h1 = new Human(25, "Nick", 4, 80);
const h2 = new Human(30, "Anna", 4, 60);
console.log(h1.move());

console.log("=== STATIC CHECKS ===");
console.log(Animals.isAnimal(a1));
console.log(Mammals.isMammal(m1));
console.log(Birds.isBird(b1));
console.log(Fish.isFish(f1));
console.log(Dog.isDog(d1));
console.log(Dolphin.isDolphin(do1));
console.log(Primates.isPrimate(pr1));
console.log(Whales.isWhale(w1));
console.log(Human.isHuman(h1));
console.log("=== DONE ===");
