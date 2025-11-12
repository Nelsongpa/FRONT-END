$(document).ready(function () {
//ARRAY de la matriculas requeridas
    let requeridas=[
        "SNQ632",
        "SMO433",
        "ABC123",
        "XYZ987",
        "DEF456",
        "GHI789",
        "JKL321",
        "MNO654",
        "PQR852",
        "STU963",
        "VWX741",
        "YZA159"

    ];

    $("#enviar").click(function () {
        let matriculasingresada=$("#matricula").val().toUpperCase();


        if(requeridas.includes(matriculasingresada)){
            $("#respuesta").text("MATRICULA REQUERIDA").removeClass("bg-success")
                     .addClass("bg-danger text-white");

        }else{
             $("#respuesta").text("MATRICULA NO REQUERIDA").removeClass("bg-danger")
                     .addClass("bg-success text-white");
        }

    })
        
    })

