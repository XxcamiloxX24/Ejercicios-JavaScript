// Teniendo un vector con los valores que queramos, meter en otro de la misma 
// longitud, aquellos que sean pares y mayores que 25. 

let tamaño = Number(prompt("Cuantos números desea ingresar al vector?"))
let vector = []
let paresMayores = []
let ind = 0

for(let i = 0; i < tamaño; i++){
    vector[i] = prompt("Ingrese el valor que desea agregar en la posición " + i)
}

console.log(vector)

for(let i = 0; i < vector.length; i++){
    if(vector[i] % 2 == 0 && vector[i] > 25){
        paresMayores[ind] = vector[i]
        ind++
    }
}

console.log(paresMayores)
