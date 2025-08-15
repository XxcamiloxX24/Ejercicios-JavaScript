// Escribir una aplicación llamada removerCeros que reciba un arreglo de 
// números y retorne un nuevo arreglo excluyendo los ceros (0). 
// // código de prueba 
// console.log(0, 1, 0, 2, 0, 3)) // [1, 2, 3] 
// console.log(9, 3, 6, 4)) // [9, 3, 6, 4] 
// console.log(0, 0, 0) // []

function removerCeros(array){
    let nuevoArray = []
    let cont = 0
    for(let i = 0; i < array.length; i++){
        if(array[i] != 0){
            nuevoArray[cont] = array[i]
            cont++
        }
    }
    return nuevoArray
}

let arreglo = [0,1,0,2,0,3]
console.log(removerCeros(arreglo))
