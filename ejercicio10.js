// Crear un programa que pida ingresar números separados por espacios y 
// devuelva un mensaje con el menor número ingresado. Ejemplo: 
// Ingrese números: 5 7 99 34 54 2 12 
// El menor número es: 2 

let numeros = prompt("Ingrese numeros separados por espacios")
let array = numeros.split(" ")
let menor = array[0]

for(let i = 0; i < array.length; i++){
    array[i] = parseInt(array[i])
    if(array[i] < menor){
        menor = array[i]
    }
}

console.log(array)
console.log("El numero menor es: " + menor)