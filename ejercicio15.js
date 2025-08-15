// El índice de masa corporal (IMC), o BMI por sus siglas en inglés, es un valor 
// que determina la cantidad de grasa de una persona. 
// El BMI se calcula con la siguiente formula: peso / altura^2 
// Escribir una función llamada bmi que reciba dos argumentos: peso y 
// altura, y retorne un string con las siguientes posibilidades: 
// "Bajo de peso" si el BMI < 18.5 
// "Normal" si está entre 18.5 y 24.9 
// "Sobrepeso" si está entre 25 y 29.9 
// "Obeso" si es igual o mayor a 30 


function calcularBmi(peso, altura){
    altura = altura / 100
    let formula = peso / (altura^2)
    
    if(formula < 18.5){
        return "Bajo de peso"
    } else if(formula >= 18.5 && formula <= 24.9){
        return "Normal"
    } else if(formula >= 25 && formula <= 29.9){
        return "Sobrepeso"
    } else {
        return "Obeso"
    }
}

let peso = prompt("Digite su peso en kg: ")
let altura = prompt("Digite su altura en centimetros: ")

console.log(calcularBmi(peso, altura))