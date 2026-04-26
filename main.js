// recuperation de l'element, bouton avec fleche en haut
const btnTop = document.querySelector('.btn-top');

// Quand on clique sur le bouton, on remonte tout en haut de la page
// behavior: 'smooth' remonte doucement, plus fluide
btnTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// toujours a l'ecouter de la hauteur du scroll
window.addEventListener('scroll', () => {
  if (window.scrollY > window.innerHeight / 2) { //apres la moitié de la page..
    btnTop.classList.add('visible'); // ...on affiche le bouton 
  } else {
    btnTop.classList.remove('visible'); // ...sinon on le cache
  }
});