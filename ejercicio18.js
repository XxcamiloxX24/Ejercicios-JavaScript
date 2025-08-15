// Escribir un algoritmo contarRango que reciba dos números y retorne cuántos 
// números que hay entre ellos (excluyéndolos): 
// Nota: Utiliza un ciclo en tu solución. Puedes asumir que el primer 
// número va a ser menor que el segundo. 
// código de prueba 
// console.log (contarRango(1, 9)) // 7 
// console.log (contarRango(1332, 8743)) // 7410 
// console.log (contarRango(5, 6)) // 0 

function contarRango(n1, n2){
    let contador = 0
    for(let i = n1 + 1; i < n2; i++){
        contador++
    }
    return contador
}

console.log(contarRango(1332, 8743))