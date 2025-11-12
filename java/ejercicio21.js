$(document).ready(function() {
    $("#enviar").click(calcularAreaTriangulo);

    function calcularAreaTriangulo() {
        let alto = Number($("#altura").val());
        let base = Number($("#base").val());

        $("#resultado").html(triangulo(alto,base))}
        
    function triangulo(a, b) {
        if (isNaN(a) || isNaN(b) || a <= 0 || b <= 0) {
            return -1;
        }
       else if(a === b){
          return "este es un triangulo isosceles y su area es:  "+((a * b) / 2);


       } else  {
            return "el triangulo es escaleno y su area es:  "+((a * b) / 2);
        }
}});

 


