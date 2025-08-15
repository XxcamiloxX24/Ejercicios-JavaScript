// Crea un array de números de un tamaño pasado por teclado, el array contendrá 
// números aleatorios primos entre los números deseados, por último, nos indica 
// cual es el mayor de todos.

let tamañoArray = prompt("Digite el tamaño del array: ")
let arrays = []
let arrayPrimos = []
let a = 0


for(let i = 0; i < tamañoArray; i++){
    arrays[i] =  Math.floor(Math.random() * 100)
}
console.log(arrays);


for(let i = 0; i < arrays.length; i++){
    let num = arrays[i];
    let esPrimo = true;

    if (num <= 1) {
        esPrimo = false;
    } else {
        for (let j = 2; j < num; j++) {
            if (num % j === 0) {
                esPrimo = false;
                break;  
            }
        }
    }

    if (esPrimo) {
        arrayPrimos[a] = num;
        a++;
    }
}

let mayor = 0;
for(let i = 0; i < arrayPrimos.length; i++){
    if(arrayPrimos[i] > mayor){
        mayor = arrayPrimos[i];
    }
}

console.log(arrayPrimos)
console.log("El numero primo mayor es: " + mayor)