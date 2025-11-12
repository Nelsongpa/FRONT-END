$(document).ready(function () {
    $("#consulta").click(function () {

let codigo = $("#Departamentos").val();
let nombre;

switch (codigo) {
    
    case "A": nombre ="Canelones";
        
        break;
   
    case "B": nombre ="maldonado";
        
        break;   
    case "C": nombre ="rocha";
        
        break;   
    case "D": nombre ="Trenta y tres";
        
        break;   
    case "E": nombre ="cerro largo";
        
        break;   
    case "F": nombre ="rivera";
        
        break;   
    case "G": nombre ="artiga";
        
        break;   
    case "H": nombre ="salto";
        
        break;   
    case "I": nombre ="paysandu";
        
        break;   
    case "J": nombre ="rio negro";
        
        break;   
    case "K": nombre ="soriano";
        
        break;   
    case "L": nombre ="colonia";
        
        break;   
    case "M": nombre ="sanjose";
        
        break;   
    case "N": nombre ="flores";
        
        break;
    case "O": nombre ="florida";
        
        break;

    case "P": nombre ="lavalleja";
        
        break;
    case "Q": nombre ="durazno";
        
        break;
    case "R": nombre ="tacuarembo";
        
        break;
    case "S": nombre ="Montevideo";
        
        break;
    default:
        break;
}

        $("#Respuesta").html("Bienvenidos a  " + nombre);

  
   });
});