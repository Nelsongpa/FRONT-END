$("#btndia").click(tomarDatos);  

function tomarDatos(){
    let dia = ($("#dia").val().toLowerCase());

    if(dia=="lunes"){
        $("#Resultado").html("Es lunes pendejo");
    }
     
    else{
        $("#Resultado").html(" no es lunes");
    }
   
}