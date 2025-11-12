
let temperaturas=[]//creo un array vacio.

$(document).ready(function () {
    $("#enviar").click(function () {
        //tomo los datos al hacer click

        let dia = $("#date").val();
        let TemRegistrada = parseFloat($("#temp").val());

        //pongo valores fijos para min y maximo
        let TempMin = 18;
        let TempMax= 32;
    //creamos un nuevo objeto  Temperatura
        let nuevaTemp= new Temperatura(dia, TempMin, TempMax, TemRegistrada);
//agrego un arra
        temperaturas.push(nuevaTemp)

        //mostramos los datos en pantalla

        mostrarTemperatura();
        
    })

    function mostrarTemperatura() {
        $("#mostrar").html(""); //limpiamos el parrafos cada ves que ingresamos nuevos datos

        for (let i = 0; i < temperaturas.length; i++) {
            $("#mostrar").append(temperaturas[i].obtenerInfo() + "<br>");
            
        }
        
    }
      
})

function Temperatura(_dia,_TempMin,_TempMax,_TempRegistrada) {//aqui estoy hacien un molde de lo que el objeto deberia llevar
    this.dia=_dia;
    this.TempMin=_TempMin;// parametro creados del objeto
    this.TempMax=_TempMax;
    this.TempRegistrada=_TempRegistrada ;

    this.obtenerInfo = function () {//esta funcion la que me va a mostrar  con un parrafo el dia , la minima , la maxima , y lo registrado 

        return`Dia${this.dia}: Minima ${this.TempMin}°C, Maxima ${this.TempMax}°C, Registrada ${this.TempRegistrada}°C`;
        
    }
    
}