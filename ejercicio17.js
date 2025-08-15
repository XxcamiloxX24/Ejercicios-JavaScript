// Escribir un programa fizzBuzz que reciba un número y retorne un string de 
// acuerdo a lo siguiente: 
// "fizz" si el número es múltiplo de 3. 
// "buzz" si el número es múltiplo de 5. 
// "fizzbuzz" si el número es múltiplo tanto de 3 como de 5. 
// Si no cumple ninguna de las condiciones anteriores debe retornar el 
// mismo número. 


function fizzBuzz(numero){
    if(numero % 3 === 0 && numero % 5 === 0){
        return "fizzbuzz"
    } else if(numero % 5 === 0){
        return "buzz"
    } else if(numero % 3 === 0 ){
        return "fizz"
    }
}

let numero = Number(prompt("Digite un numero: "))

console.log(fizzBuzz(numero))