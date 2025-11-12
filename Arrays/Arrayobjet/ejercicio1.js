let personas=[];

$(document).ready(function () {
 $("#enviar").click(function () {

    let nombre = ($("#nombre").val());
    let apellido=($("#apellido").val());
    let edad= Number($("#edad").val());
     
      agregar(nombre, apellido, edad);
      mostrar();
    }) 
    
})
 

function persona(_nombre, _apellido, _edad) {

    this.nombre=_nombre;
    this.apellido=_apellido;
    this.edad=_edad;
    
}
function agregar(n, a, e){
    
    personas.push(new persona(n, a, e))

    return"registrado"  
}

function mostrar() {

    $("#mostrar").empty();

    for (let i = 0 ; i < personas.length; i++) {
        if(personas[i].edad < 50)
        $("#mostrar").append(personas[i].nombre+""+personas[i].apellido+""+personas[i].edad)
    
  }
  $("#ver").empty();
  for(let i = 0 ; i < personas.length; i++){
    if (personas[i].edad >= 50) {
        $("#ver").append(personas[i].nombre+"-"+personas[i].apellido+"- "+personas[i].edad)
}
 }
}

  
