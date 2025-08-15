// En este ejercicio debes crear una función que reciba como argumento una 
// letra y devuelva verdadero o falso (true o false) dependiendo de si es una 
// vocal o no. Debe funcionar igual con mayúsculas y con minúsculas y por 
// supuesto usando arrays. 

function verificarVocal(vocal){

    let arrayVocal = ["a","A","e","E","i","I","o","O","u","U"]
    let esVocal = false
    for(let i = 0; i < arrayVocal.length; i++){
        if(vocal == arrayVocal[i]){
            esVocal = true
            break;
        }
    }

    return esVocal
}

let letra = prompt("Digite una letra para verificar si es vocal o no")
if (typeof letra === "string" && letra.length === 1) {
    console.log(verificarVocal(letra));
} else {
    console.log("Debes ingresar un único carácter de tipo string");
}