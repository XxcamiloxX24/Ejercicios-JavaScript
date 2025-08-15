// Diseña un script que vaya leyendo números y guardándolos en un array. Una 
// vez lleno mostrará el array y deberá decir cuántos números son pares y 
// cuantos son impares. La entrada de datos termina cuando el usuario teclea 0 
// o un valor no numérico. 

let array = []
let pares = 0
let impares = 0
for(let i = 0; i < 10; i++){
    let numero = prompt("Digite un numero")
    if(numero == 0 || isNaN(numero) ){
        console.log("El valor ingresado no puede ser 0 o un valor no numérico")
        break;
    } else {
        if(numero % 2 === 0){
            array[i] = numero
            pares++
        } else{
            array[i] = numero
            impares++
        }
    }
}

console.log(array)
console.log("La cantidad de numeros pares ingresados es: " + pares)
console.log("La cantidad de numeros impares ingresados es: " + impares)
