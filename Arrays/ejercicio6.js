$(document).ready(function(){
// declaro un array que dentro de el estaran las tres imagenes
    let imagen=[
    "https://picsum.photos/400/300?random=1",
    "https://picsum.photos/400/300?random=2",
    "https://picsum.photos/400/300?random=3"
];

let indice = 0 // comienza desde 0

$("#imagenCarrusel").attr("src",imagen[indice])

// genera la miniatura dinamica

imagen.forEach(function (url) {
    let miniatura =$("<img>").attr("src",url).attr("width", "100");
    $("#miniatura").append(miniatura);
    
})

//carrusel automatico

setInterval(function(){
    indice =(indice + 1)% imagen.length;// aqui le estoy diciendo que al indice se le sume 1 y con el % hago que al finalizar vuelva a comenzar y con el imagen.legth esta agrega otro array.


$("#imagenCarrusel").attr("src",imagen[indice])
},3000);

});

