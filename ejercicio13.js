// Crear una función que tome como parámetro un arreglo de números, retornar 
// el promedio de todos los elementos del arreglo.

function promedio(array){
    let promedio = 0
    let suma = 0

    for(let i = 0; i < array.length; i++){
        suma += array[i]
    }

    promedio = suma / array.length

    return promedio

}

let arreglo = [1,2,3,4,5,6,7,8,9,10]

console.log(promedio(arreglo))