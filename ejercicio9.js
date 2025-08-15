// Crear un programa que pida ingresar nombres separados por espacios y 
// devuelva un mensaje que contenga un saludo a cada persona. Ejemplo: 
// Ingrese nombres: Ada Greta Grace 
// ¡Hola Ada! 
// ¡Hola Greta! 
// ¡Hola Grace!

let nombres = prompt("Escriba su nombre de pila y apellido separado por espacio")
let array = nombres.split(" ")
for(let i = 0; i < array.length; i++){
    console.log("¡Hola " + array[i] + " " + array[i + 1] + "!")
    break
}
