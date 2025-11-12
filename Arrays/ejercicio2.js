let numeros=[]

let agregarnum =(num)=>{
numeros.push(num);

}

let mostrarmayor =()=>{
if(numeros.length===0){
    console.log("no hay numero aun")
    return;
} let mayor = Math.max(...numeros)
console.log("El Mayor es:" ,mayor)

}