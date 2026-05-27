/*Script navbar*/
// Función que se ejecuta cuando el usuario hace scroll
window.onscroll = function() {toggleNavbar()};

function toggleNavbar() {
  var navbar = document.querySelector('.navbar');
  if (window.pageYOffset > 50) {  // Cambia el valor según lo que desees
    navbar.classList.add('navbar-scrolled');
  } else {
    navbar.classList.remove('navbar-scrolled');
  }
}

document.addEventListener('DOMContentLoaded', function () {
  const navbarToggler = document.querySelector('.navbar-toggler');
  const body = document.body;
  const navbar = document.querySelector('.navbar');

  navbarToggler.addEventListener('click', function () {
      // Alterna la clase navbar-open en el body
      body.classList.toggle('navbar-open');
      
      // Alterna la clase en el navbar para cambiar el fondo
      navbar.classList.toggle('navbar-open');
  });
});



/* CONOCENOS BOTONES Y FUNC */

function showContent(type) {
   const content = document.getElementById('MisionyVision')
   const misionButton = document.getElementById('misionButton');
   document.getElementById('visionButton').classList.add('vision-mision-text')

   visionButton.classList.remove('selected');
   misionButton.classList.remove('selected');
   
   if (type === 'vision') {
       content.innerHTML = 
      // <img src='./imagenes/Vision.webp' alt='Visión'>
      `    <div>
               <h2>Visión</h2>
               <p>Posicionarnos como la mejor empresa en realización y fabricación de rolado de tubos y placas, obra electromecánica en general y obra civil, ofreciendo así un servicio profesional y teniendo mayor presencia en el ámbito industrial, logrando así un continuo crecimiento y bienestar empresarial con calidad humana.</p>
           </div>
       `;
       content.style.flexDirection = 'row';
       if (window.innerWidth <= 768) {
           content.style.flexDirection = 'column'; 
       }
       visionButton.classList.add('selected');
   } else if (type === 'mision') {
       content.innerHTML = 
       //<img src='./imagenes/Mision.webp' alt='Misión'>
       `
           <div>
               <h2>Misión</h2>
               <p>Ser reconocidos por nuestro liderazgo a través de nuestra pasión por los altos estándares, haciendo posible la realización de proyectos establecidos por empresas reconocidas respetando el tiempo de entrega y la calidad del producto, creando así un compromiso para desarrollar el crecimiento industrial, para que nuestros asociados puedan alcanzar su más alto potencial empresarial.</p>
           </div>
       `;
       content.style.flexDirection = 'row';
       if (window.innerWidth <= 768) {
           content.style.flexDirection = 'column'; 
       }
       misionButton.classList.add('selected');
   }


   /* esto es solo para q al cambiar de tamaño de pantalla se cambie automaticamente */
   window.addEventListener('resize', () => {
       const content = document.getElementById('MisionyVision');
       if (content) {
           content.style.flexDirection = window.innerWidth <= 768 ? 'column' : 'row';
       }
   });
}