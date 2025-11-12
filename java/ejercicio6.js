$(document).ready(function() {
    $("#Datos").click(function() {

        let Nombre =($("#nombre").val() );
        let Edad= Number($("#anos").val() );


        if (Edad >= 18) {
            $("#resultado").html("Hola  " +Nombre+ "  eres mayor de edad");
        } else if (Edad < 18 && Edad == 10) {

             $("#resultado").html("Hola "+Nombre+" eres un adolecente");

        } else {
            $("#resultado").html("Hola "+Nombre+" eres un Niño");
        }


        
    
});
});