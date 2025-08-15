// Crea un algoritmo que invierta el orden de los elementos de un array.

let array = []
let arrayInverso = []
let limite = prompt("Digite la cantidad de valores que desea ingresar en el array")
for(let i = 0; i < limite; i++){
    array[i] = prompt("Escriba algo en la casilla #" + (i + 1))
}

let aux = array.length - 1
for(let i = 0; i < array.length; i++){
    arrayInverso[i] = array[aux]
    aux--
}

console.log(arrayInverso)