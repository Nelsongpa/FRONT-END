
let arrayDestrings=[]

function logitudes(arrayDestrings) {
    let resultado =[];

    for(let i = 0; i < arrayDestrings.length; i++){

        let palabra = arrayDestrings[i];
        let largo = palabra.length;

        resultado.push(largo);
 
    }
        return resultado;
       
}
