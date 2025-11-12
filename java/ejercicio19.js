$("#enviar").click(tomardatos);

function tomardatos() {
    let uno = Number($("#uno").val());
    let dos = Number($("#dos").val());
 
    $("#resultado").html(pares(uno,dos))
    
}
function pares(n1,n2) {
    let retorno =""

    for(let i =n1; i<=n2; i++){
        if(i %2==0){
            retorno=retorno +" "+i+" ";
        }
    }
    
    return retorno;

}
