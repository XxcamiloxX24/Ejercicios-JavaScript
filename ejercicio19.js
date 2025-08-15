// Escribir una aplicación llamada sumarRango que reciba dos argumentos: 
// número inicial y número final. La función debe retornar la suma de los 
// números en ese rango (incluyéndolos). 
// Nota: puedes asumir que el número inicial va a ser menor o igual que 
// el número final. 

function sumarRango(n1, n2){
    let suma = 0
    for(let i = n1 ; i <= n2; i++){
        suma += i
    }
    return suma
}

console.log(sumarRango(1, 8))