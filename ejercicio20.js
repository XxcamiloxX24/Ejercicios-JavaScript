// Escribir una aplicación llamada numeroDeAes que reciba un string y retorne 
// el número de veces que aparece la letra "a": 
// // código de prueba 
// console.log(abracadabra") // 5 
// console.log(etinol") // 0 
// console.log("") // 0 

function numeroDeAes(palabra){
    contadorDeA = 0
    for(let i = 0; i < palabra.length; i++){
        if(palabra[i] === "a" || palabra[i] === "A"){
            contadorDeA++
        }
    }
    return contadorDeA
}

let palabra = prompt("Digite una palabra para calcular cuantas 'A' contiene: ")
console.log(numeroDeAes(palabra))