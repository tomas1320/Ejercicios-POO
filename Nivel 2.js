function Persona(nombre, edad) {
    this.nombre = nombre;
    this.edad = edad;

    this.saludar = function() {
        return "Hola, mi nombre es " + this.nombre;
    };
}

const persona1 = new Persona("Tomás", 19);
const persona2 = new Persona("Lucas", 22);

console.log(persona1.saludar());
console.log(persona2.saludar());