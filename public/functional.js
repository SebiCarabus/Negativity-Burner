const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');
const myNav = document.getElementById('my-nav');
const myNavItems=document.getElementsByClassName('my-nav-list-item');
const myBurnButton=document.getElementById('my-burn-button');
const textBox=document.getElementById('text-box');
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navMenu.classList.toggle('active');
  myNav.classList.toggle('active');
  // toggle clasa pentru fiecare element din lista
  for (let item of myNavItems) {
    item.classList.toggle('active');
  }
  });

myBurnButton.addEventListener('click',()=>{
  const footer = document.querySelector("footer");
  const mainRect = textBox.getBoundingClientRect();
  const footerRect = footer.getBoundingClientRect();
  const distance = footerRect.top - mainRect.top;

  // animăm textBox să se „scufunde”
  textBox.style.transition = "transform 0.6s ease-in";
  textBox.style.transform = `translateY(${distance}px)`;

  // după ce animatia se termină, resetăm
  setTimeout(() => {
    textBox.style.transition = "transform 0.3s ease-out";
    textBox.style.transform = "translateY(0)";
    textBox.value = ""; // golim textul
  }, 600);
});