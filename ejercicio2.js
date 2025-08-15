// Crea un array de números de 20 posiciones, que contendrá los números del 1 
// al 20. Obtén la suma de todos ellos y la media. 

let array = []
let a = 0
let suma = 0
let promedio = 0


for(let i = 1; i <= 20; i++){
    array[a] = i
    a++

    suma += i
}
promedio = suma/20;

console.log(array)
console.log("La suma de los numeros del array es: " + suma)
console.log("El promedio del array es: " + promedio)
