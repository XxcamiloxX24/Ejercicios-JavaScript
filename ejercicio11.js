// Crear un programa que pida ingresar números separados por espacios y 
// devuelva un mensaje con la suma de todos los números. Ejemplo: 
// Ingrese números: 5 7 10 12 24 
// La suma de todos los números es: 58

let numeros = prompt("Ingrese numeros separados por espacios")
let array = numeros.split(" ")
let suma = 0

for(let i = 0; i < array.length; i++){
    array[i] = parseInt(array[i])
    suma += array[i]
}

console.log(array)
console.log("La suma de los numeros ingresados es: " + suma)