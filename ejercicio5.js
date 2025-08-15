// Ordenar un array de números con el método que quieras y hacer una búsqueda 
// binaria de cualquier número. 

let array = []
let arrayOrd = []
let ind 
let menor
for(let i = 0; i < 20; i++){
    array[i] = Math.floor(Math.random() * 20)
}

for(let i = 0; i < array.length; i++){
    menor = array[0]
    ind = 0
    for(let j = 0; j < array.length; j++){
        if(array[j] < menor){
            menor = array[j]   
            ind = j; 
        }
    }
    arrayOrd.push(menor)
    array[ind] = 20
}

let busqueda = prompt("Digite un número a buscar: ")
console.log(arrayOrd)

let inicio = 0
let fin = arrayOrd.length - 1
let numeroEncontrado = false;
for(let i = 0; inicio <= fin; i++){
    let medio = Math.floor((inicio + fin) / 2)
    if(arrayOrd[medio] == busqueda){
        console.log("El número " + busqueda + " se encuentra en la posición " + medio)
        numeroEncontrado = true;
        break;
    } else if(arrayOrd[medio] > busqueda){
        fin = medio - 1
    } else {
        inicio = medio + 1
    }
}

if(numeroEncontrado == false)
    console.log("El número " + busqueda + " no se encuentra en el array")



