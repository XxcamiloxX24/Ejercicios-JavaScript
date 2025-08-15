// Escribir un algoritmo llamada transcribir que reciba un string (una cadena de 
// ADN) y retorne otro string (su complemento ARN). 
// Los complementos son los siguientes: 
// G -> C 
// C -> G 
// T -> A 
// A -> U 
// código de prueba 
// console.log(“ACGT”)) // "UGCA" 
// console.log(“ACGTGGTCTTAA”) // "UGCACCAGAAUU" 

function transcribir(cadenaADN){
    let cadenaARN = ["C", "G", "A", "U"]
    let nuevaCadena = []
    let cont = 0
    for(let i = 0; i < cadenaADN.length; i++){
        if(cadenaADN[i] == "G"){
            nuevaCadena[cont] = cadenaARN[0]
            cont++
        } else if(cadenaADN[i] == "C"){
            nuevaCadena[cont] = cadenaARN[1]
            cont++
        } else if(cadenaADN[i] == "T"){
            nuevaCadena[cont] = cadenaARN[2]
            cont++
        } else if(cadenaADN[i] == "A"){
            nuevaCadena[cont] = cadenaARN[3]
            cont++
        }
    }
    return nuevaCadena
}

console.log(transcribir("“ACGTGGTCTTAA”"))