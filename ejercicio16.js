// Escribe un algoritmo llamado likes que reciba un número y retorne un string 
// utilizando el formato de K para miles y M para millones. 

let valor = Number(prompt("Digite un numero para transformarlo en K (mil) o M (millones):"))
let num = 0
if(valor < 1000000 && valor > 999){
    num = (valor / 1000) + " K"
} else if(valor >= 1000000){
    num = (valor / 1000000) + " M" 
} else {
    console.log("Digite un valor válido")
}

console.log(num)

