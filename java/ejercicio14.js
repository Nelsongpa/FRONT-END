$(document).ready(function(){
    const hora = new Date(). getHours();
     let img

if (hora >= 6 && hora <=12) {
    img="https://picsum.photos/400/200?morning";
    console.log("Buenos Dias");
}

else if(hora >= 13 && hora <= 18){

    img="https://picsum.photos/400/200?afternoon";
    console.log("Buenos tardes");

}else{

    img="https://picsum.photos/400/200?night";
    console.log("Buenos noches");
}
    
$('#imagen').attr("src",img);
});

