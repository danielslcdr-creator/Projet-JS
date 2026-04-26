// elements
const submitButton = document.querySelector('.orders-form button');
const inputElement = document.querySelector('.orders-form input');
const ordersList = document.querySelector('.orders-list');
const ordersCount = document.querySelector('.orders-count');

// tableau vide qui nous servira comment panier
const orders = [];

// Cette fonction aidera a afficher ce panier et son contenant
const printOrders = () => {

  
  ordersList.innerHTML = '';

  // pour chaque commande
  orders.forEach((order, index) => {

    // On crée une nouvelle ligne
    const li = document.createElement('li');
    li.textContent = order;

    // et le bouton supprimer à droite de la ligne
    // la commande disparait du tableau et de l'affichage
    const deleteButton = document.createElement('button');
    deleteButton.textContent = '×';

    deleteButton.addEventListener('click', () => {
      orders.splice(index, 1);
      printOrders(); // on réaffiche tout
    });

    li.appendChild(deleteButton);
    ordersList.appendChild(li);
  });

  // et surtout mettre à jour le texte qui dit le nombre de commande
  ordersCount.textContent = `Vous avez ${orders.length} commandes`;
};

// au click le contenu du champ submit envoie au tableau
submitButton.addEventListener('click', () => {
  const value = inputElement.value.trim(); // trim() enleve les espaces inutiles
  if (value === '') return;
  orders.push(value); // on ajoute la commande dans le tableau
  inputElement.value = ''; // on vide le champ
  printOrders(); 
});

// derive pour qu'on puisse utiliser la touche enter
inputElement.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') submitButton.click();//enter = submitButton
});