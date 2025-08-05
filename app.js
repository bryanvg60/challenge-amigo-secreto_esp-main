// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.


// Declarando las variables
let amigos = [];

//esta funcion sirve para agregar los nombres a la lista
function agregarAmigo(){
    let nombres = document.getElementById("amigo").value.trim();     //para poder ingresar nombres

    if (nombres === ""){                                             //dar alerta si no se ingresa nombres
        alert("Por favor ingrese un nombre válido");
        return;
    } else {                                                         //alertar si ya si se repiten nombres
        if (amigos.includes(nombres)) {
            alert("Este nombre ya esta en la lista");
            return;
        }
        amigos.push(nombres);
        mostrarLista();
        document.getElementById("amigo").value = "";
    }
                                    
}

//función que sirve para actualizar la lista de nombres
function mostrarLista () {
        let lista = document.getElementById("listaAmigos");              //nos aseguramos que no aya duplicados al actualizar
        lista.innerHTML = "";
        
        amigos.forEach(amigo => {                                        //creamos elementos de lista "li" para cada titulo
            let li = document.createElement("li");
            li.textContent = amigo;
            lista.appendChild(li);
        });
}

//Función para elegir aleatoriamente un nombre de los ingresados
function sortearAmigo(){
    if(amigos.length === 0){                                //Verifica que la lista no está vacía
        alert('¡Aún no hay amigos para sortear!');
        return;
    }
        let datoAleatorio = Math.floor(Math.random() * amigos.length);        //nos da un nombre aleatorio
        let ganador = nombres[datoAleatorio];
        let resultado = document.getElementById("resultado");
        
        if (resultado) {
            resultado.textContent = `Tu amigo secreto es: ${ganador}`;
        }
}

//función que ayudara para reiniciar el juego
function reinicio (){
    amigos = []
    document.getElementById("listaAmigos").innerHTML = "";
    document.getElementById("resultado").innerHTML = "";
    document.getElementById("amigo").value = "";
}
