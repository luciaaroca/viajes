//importamos los js destinos y recomendados

import recomendados from "./recomendados.js"
console.log(recomendados);

import destinos from "./destinos.js"
console.log(destinos);

//vamos a hacer una sección que contenga el apartado de recomendados
// div (contenedor vacío) que contenga las secciones de: 


const main = document.getElementById("principal"); //aqui estamos seleccionando el id= "principal"---main

//vamos a hacer una SECTION para RECOMENDADOS
const  section2 = document.createElement("section") //creamos <section>
main.appendChild(section2); //añadimos section a el <main>
section2.classList.add('section2');

//añadimosal SECTION1 el H2

const titulo1 = document.createElement("h2");
titulo1.textContent ="Recomendados"
section2.appendChild(titulo1);


//CREAMOS EL DIV RECOMENDADOS
const  div = document.createElement("div");
section2.appendChild(div);
div.classList.add('recomendados');


//vamos a crear un seccion por cada viaje recomendado

for(const recomendado of recomendados){
    const carRecomend =`
        
           <section class="viajes">
             <img class="fotoviaje" src="${recomendado.url_img}"/>
             <h4 class="tituloviaje">${recomendado.title}</h4>
             <p class="parrafoviaje">${recomendado.description}</p>
           </section>
        
     `
     div.innerHTML +=carRecomend;

    }

//vamos a crear la seccion3 para destinos (formulario)

const  section3 = document.createElement("section") //creamos <section>
main.appendChild(section3); //añadimos section a el <main>
section3.classList.add('section3');

const titulo2 = document.createElement("h2");
titulo2.textContent="Destinos";
section3.appendChild(titulo2);

//creamos el formulario con template strings
const formulario = `
 <form class="formDestinos">
          <select class="selectDestinos" name="destinos">
            <option value="">Bilbao</option>
          </select>
 </form>
 `
 section3.innerHTML += formulario; //lo añadimos al section3

//seleccionamos ese select del formulario para introducir los valores del array destinos
 const select = section3.querySelector(".selectDestinos");


 for (const destino of destinos) {
  const option = document.createElement("option");
  option.value = destino;           // el value será igual al texto del array
  option.textContent = destino;     // el texto visible también
  select.appendChild(option);
}
 