$(document).ready(function(){
$("#datos").click (function(){

let numero1=Number($("#number1").val());
let numero2=Number($("#number2").val());

if(numero1  === numero2 ) {
$("#resultado").html("son iguales");


 } else {
    $("#resultado").html("no son iguales");
  
 }
});
});
