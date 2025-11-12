$(document).ready(function () {

    for (let num = 1 ;num <= 450 ; num ++ ) {
        if (num % 5 === 0) {
             $("#resultado").append(num +"<br>");
        }
           
    
      if (num % 5 === 0) {
        $("#multiplo").html("ES MULTIPLO");
        
      }  else{
        $("#multiplo").html("NO ES MULTIPLO");
      }
        
    }
    
});