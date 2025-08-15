// Indica si dos arrays creados por ti son iguales, si utilizas 
// mayúsculas/minúsculas son distintas. 

let array1 = ["Hola", "hola"]
let array2 = ["Hola", "hola"]
let a = 0
for(let i = 0; i < array1.length; i++){
    if(array1[i] === array2[i]){
        a++
    }
}

if(a == 2){
    console.log("Son iguales")
} else {
    console.log("No son iguales")
}