$("#btnAceptar").click(tomarDatos);

function tomarDatos() {

    let numero1 = Number($("#numero1").val());
    let numero2 = Number($("#numero2").val());

    let suma = numero1 + numero2;
    let multiplicacion = numero1 * numero2;

$("#suma").html("Resultado"+" "+ suma);

$("#multiplica").html("Resultado" +" "+ multiplicacion);
    
    
}
