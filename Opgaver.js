// specialisering.js
//Opgave 10.1

class Person {
    constructor(navn) {
        this.navn = navn;
    }
    toString() { 
        return this.navn; 
    }

    equals(p) {
        return p instanceof Person && this.navn === p.navn;
    }

    getNavn() {
        return this.navn;
    }

    tilfoejTilGruppe(gruppe) {
        gruppe.tilfoej(this);
        this.gruppe = gruppe;
    }

    fjernFraGruppe() {
        if (this.gruppe) {
            this.gruppe.fjernFraGruppe(this);
            this.gruppe = null;
        }
    }

    
}
class Studerende extends Person {
    constructor(navn, id) {
        super(navn);
        this.id = id;
    }
    toString() { 
        return super.toString() + ": " + this.id; 
    };

    equals(s) {
        return s instanceof Studerende && super.equals(s) && this.id === s.id;
    }

    
}

function comparePersons(p1, p2) {
    if (p1.navn === p2.navn) {
        return 0;
    } else if (p1.navn < p2.navn) {
        return -1;
    } else {
        return 1;
    }
}
let person = new Person("Viggo");
let studerende = new Studerende("Ida", 123);
console.log(person instanceof Person); // => true
console.log(person instanceof Studerende); // => false
console.log(studerende instanceof Person); // => true
console.log(studerende instanceof Studerende); // => true

let person3 = new Person("Bent");
let person1 = new Person("Anna");
let person2 = new Person("Lars");


let personArray = [person3, person1, person2];

console.log(personArray.sort(comparePersons));

//Opgaver 10.2
class StringStack {
    constructor() {
        this.stack = [];
    }
    push(str) {
        this.stack.push(str);
    }
    pop() {
        return this.stack.pop();
    }
}

//Opgaver 10.4
class Gruppe {
    constructor() {
        this.medlemmer = [];
    }
    tilfoej(Person) {
        this.medlemmer.push(Person);
        Person.gruppe = this;
    }
    getMedlemmer() {
        return this.medlemmer;
    }
    fjernFraGruppe(Person) {
        this.medlemmer = this.medlemmer.filter(p => !p.equals(Person));
        Person.gruppe = null;
    }
        

}

let gruppe = new Gruppe();
let studerende1 = new Studerende("Klaus", 101);
let studerende2 = new Studerende("Mette", 102);
let person4 = new Person("Ole");
gruppe.tilfoej(studerende1);
gruppe.tilfoej(studerende2);
gruppe.tilfoej(person4);
console.log(gruppe.getMedlemmer());

gruppe.fjernFraGruppe(studerende1);
console.log(gruppe.getMedlemmer());