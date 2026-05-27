document.addEventListener("DOMContentLoaded", function () {
   mostrarPaginaInicio(); // Carga la página de inicio automáticamente
});

function mostrarPaginaInicio(){

   let contenedorPrincipal = document.getElementById('contenedorPrincipal');

   fetch("html/inicio.html")
   .then(function(data){
       return data.text();
   }).then(function(html){
   contenedorPrincipal.innerHTML = html;
   });
}

function mostrarPaginaNosotros(){
   let contenedorPrincipal = document.getElementById('contenedorPrincipal');

   fetch("html/nosotros.html")
     .then(function(data){
        return data.text(); 
     }).then(function(html){
       contenedorPrincipal.innerHTML = html;
     });
  }

  function mostrarPaginaSoldadurayPaileria(){
   let contenedorPrincipal = document.getElementById('contenedorPrincipal');

   fetch("html/soldaduraypaileria.html")
     .then(function(data){
        return data.text(); 
     }).then(function(html){
       contenedorPrincipal.innerHTML = html;
     });
  }

  function mostrarPaginaRoladoplaca(){
   let contenedorPrincipal = document.getElementById('contenedorPrincipal');

   fetch("html/roladoplaca.html")
     .then(function(data){
        return data.text(); 
     }).then(function(html){
       contenedorPrincipal.innerHTML = html;
     });
  }

  function mostrarPaginaFabricacion(){
   let contenedorPrincipal = document.getElementById('contenedorPrincipal');

   fetch("html/fabricacionymontaje.html")
     .then(function(data){
        return data.text(); 
     }).then(function(html){
       contenedorPrincipal.innerHTML = html;
     });
  }

  function mostrarPaginaObra(){
   let contenedorPrincipal = document.getElementById('contenedorPrincipal');

   fetch("html/obracivil.html")
     .then(function(data){
        return data.text(); 
     }).then(function(html){
       contenedorPrincipal.innerHTML = html;
     });
  }

function mostrarPaginaExperiencia(){
   let contenedorPrincipal = document.getElementById('contenedorPrincipal');

   fetch("html/experiencia.html")
     .then(function(data){
        return data.text(); 
     }).then(function(html){
       contenedorPrincipal.innerHTML = html;
     });
  }


function mostrarPaginaContacto(){
   let contenedorPrincipal = document.getElementById('contenedorPrincipal');

   fetch("html/contacto.html")
     .then(function(data){
        return data.text(); 
     }).then(function(html){
       contenedorPrincipal.innerHTML = html;
     });
  }   


function mostrarPaginaPolitica(){
   let contenedorPrincipal = document.getElementById('contenedorPrincipal');

   fetch("html/politica.html")
     .then(function(data){
        return data.text(); 
     }).then(function(html){
       contenedorPrincipal.innerHTML = html;
     });
  }   


function mostrarPaginaFicha(){
   let contenedorPrincipal = document.getElementById('contenedorPrincipal');

   fetch("html/ficha.html")
     .then(function(data){
        return data.text(); 
     }).then(function(html){
       contenedorPrincipal.innerHTML = html;
     });
  }


function mostrarPaginaTerminos(){
  let contenedorPrincipal = document.getElementById('contenedorPrincipal');

  fetch("html/terminos.html")
    .then(function(data){
       return data.text(); 
    }).then(function(html){
      contenedorPrincipal.innerHTML = html;
    });
 }


