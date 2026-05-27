let contenedorPrincipal = document.getElementById("panerlPrincipal");

function mostrarPaginaInicio(){
 fetch("index.html")
   .then(function(response){
      return response.text();
   }).then(function(html){
     contenedorPrincipal.innerHTML = html;
   });
}

function mostrarPaginaNosotros(){
 fetch("nosotros/nosotros.html")
   .then(function(response){
      return response.text();
   }).then(function(html){
     contenedorPrincipal.innerHTML = html;
   });
}

function mostrarPaginaServicios(){
 fetch("servicios/index.html")
   .then(function(response){
      return response.text();
   }).then(function(html){
     contenedorPrincipal.innerHTML = html;
   });
}

function mostrarPaginaExperiencia(){
 fetch("experiencia/experiencia.html")
   .then(function(response){
      return response.text();
   }).then(function(html){
     contenedorPrincipal.innerHTML = html;
   });
}

function mostrarPaginaContacto(){
 fetch("contacto/contacto.html")
   .then(function(response){
      return response.text();
   }).then(function(html){
     contenedorPrincipal.innerHTML = html;
   });
}