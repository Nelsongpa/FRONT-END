$(document).ready( function () {
        
 /* aqui usamos for donde se declara el let destro de la sentecia
 y siguente se agrega la sentecia para mostra en el archivo html
 usamos jquery y le pedimos que muestre el numero dando un salto de
 linia , el append te muestra una lista si colocas tml lo va a sucri-
 bir cada ves que actualiza la pagina*/

        for (let num =-100; num <= 10; num+=2){
        $("#resultado").append(num + "<br>");
}

 }) ;