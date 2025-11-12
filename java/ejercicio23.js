let tomarDato=()=>{
    
    let oral =Number($("#oral").val());
    let practico =Number($("#practico").val());
    let escrito = Number($("#escrito").val());
    let asignatura= $("#asignatura").val();
alert(promedio(oral,practico,escrito))
    $("#resultado").html(asignatura+" "+promedio(oral,practico,escrito));

}

  let promedio=(o,p,e)=>(o+p+e)/3;
  $("#enviar").click(tomarDato)

