function showMenu(){
  let jsMenu = document.querySelector('.menu');
  let jsHam = document.querySelector('.hamburger');
  jsHam.addEventListener("click" , () => {
    jsMenu.classList.toggle("menu-active");
  });
}
showMenu();