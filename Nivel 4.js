class Animal {
    constructor(nombre) {
        this.nombre = nombre;
    }

    hacerSonido() {
        return "Sonido del animal";
    }
}

class Perro extends Animal {
    hacerSonido() {
        return "Guau Guau";
    }
}

const perro1 = new Perro("Firulais");

console.log(perro1.nombre);
console.log(perro1.hacerSonido());