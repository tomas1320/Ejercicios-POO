function Persona(nombre, edad) {
    this.nombre = nombre;
    this.edad = edad;
}

Persona.prototype.caminar = function() {
    return "Estoy caminando";
};

const persona1 = new Persona("Tomás", 19);

console.log(persona1.caminar());