// menu sandius
const menuToggle = document.getElementById('menuToggle');
const sidebar = document.getElementById('sidebar');
const link =sidebar.querySelectorAll('nav a');
// para abrir  sanduis
menuToggle.addEventListener('click',()=> {
  sidebar.classList.toggle('activo');
});
// para cerrar el sanduis cuando eligas una opcion
link.forEach(link => {
  link.addEventListener('click', ()=> {
    sidebar.classList.remove('activo');
  });
});