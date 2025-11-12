$(document).ready(function(){
    $("#calcular").click(function (){

let costo =Number($("#costo").val());
let ingreso=Number($("#ingresos").val());

let primerpago= 0 ;
let pagomensual= 0;
let numerocuotas= 0;

if (ingreso < 20000) {

primerpago = costo* 0.15;
numerocuotas= 7 * 12;
    
} else{
    primerpago = costo*0.30;
    numerocuotas = 12;
}

let resta = costo - primerpago;
pagomensual= resta / numerocuotas;

$("#respuesta").html(
`primer pago: $${primerpago.toFixed(2)}<br>
pago mensual: $${pagomensual.toFixed(2)}`

)

    });
});