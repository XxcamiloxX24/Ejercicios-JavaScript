// Crear una función que tome como parámetro un arreglo de números, retornar 
// un dato de tipo número con la suma de todos los números pares

function sumaPares(array){
    let suma = 0

    for(let i = 0; i < array.length; i++){
        if(array[i] % 2 === 0){
            suma += array[i]
        }
    }

    return suma
}

let arreglo = [1,2,3,4,5,6,7,8,9,10]

console.log(arreglo)
console.log("La suma de los numeros pares es: " + sumaPares(arreglo))