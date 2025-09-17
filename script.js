fetch("https://striveschool-api.herokuapp.com/books")
  .then((response) => {
    if (response.ok) {
      return response.json();
    }
    throw new Error("Errore nel recupero dei libri");
  })
  .then((books) => {
    books.forEach((book) => {
      createBookCard(book);
    });
  })
  .catch((error) => {
    console.error("C'è stato un errore:", error);
  });

const createBookCard = function (book) {
  // creazione elemento col
  const col = document.createElement("div");
  col.className = "col-12 col-sm-6 col-md-4 col-lg-3";

  // crezione elemento card
  const card = document.createElement("div");
  card.className = "card h-100";

  // creazione img della card
  const cardImg = document.createElement("img");
  cardImg.className = "card-img-top book-img";
  cardImg.src = book.img;
  cardImg.alt = book.title;

  // creazione card body
  const cardBody = document.createElement("div");
  cardBody.className = "card-body d-flex flex-column";

  // creazione del h5
  const cardTitle = document.createElement("h5");
  cardTitle.className = "card-title";
  cardTitle.innerText = book.title;

  // Prezzo
  const cardPrice = document.createElement("p");
  cardPrice.className = "card-text";
  cardPrice.innerText = `Prezzo: ${book.price}€`;

  // Pulsante Scarta
  const discardBtn = document.createElement("button");
  discardBtn.className = "btn btn-danger mt-2 ";
  discardBtn.innerHTML = '<i class="bi bi-trash-fill"></i>';

  discardBtn.addEventListener("click", () => {
    col.remove(); // rimuove l'intera colonna (e quindi la card)
  });

  // Pulsante Compra ora
  const addBtn = document.createElement("button");
  addBtn.className = "btn btn-success mt-auto";
  addBtn.innerHTML = '<i class="bi bi-cart-plus-fill"></i>';

  addBtn.addEventListener("click", () => {
    addToCart(book);
  });

  // appendo tutto
  cardBody.append(cardTitle, cardPrice, addBtn, discardBtn);
  card.append(cardImg, cardBody);
  col.appendChild(card);

  // Inseriamo la colonna nella row
  const container = document.getElementById("book-container");
  container.appendChild(col);
};

// Funzione per aggiungere al carrello
function addToCart(book) {
  let cart = localStorage.getItem("cart");
  if (cart) {
    cart = JSON.parse(cart);
  } else {
    cart = [];
  }

  cart.push(book);
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}

// Funzione per visualizzare il carrello
function renderCart() {
  const cartList = document.getElementById("cart-list");
  cartList.innerHTML = ""; // svuota la lista prima di rigenerarla

  let cart = localStorage.getItem("cart");
  if (cart) {
    cart = JSON.parse(cart);
  } else {
    cart = [];
  }

  cart.forEach((book, index) => {
    const li = document.createElement("li");
    li.className = "list-group-item d-flex align-items-center justify-content-between";

    // contenitore interno per immagine + testo
    const infoDiv = document.createElement("div");
    infoDiv.className = "d-flex align-items-center";

    // immagine libro
    const img = document.createElement("img");
    img.src = book.img;
    img.alt = book.title;
    img.style.width = "50px";
    img.style.height = "60px";
    img.style.objectFit = "cover";
    img.className = "me-2"; // margine a destra

    // titolo + prezzo
    const textDiv = document.createElement("div");
    textDiv.innerText = `${book.title} - ${book.price}€`;

    infoDiv.appendChild(img);
    infoDiv.appendChild(textDiv);

    // pulsante rimuovi
    const removeBtn = document.createElement("button");
    removeBtn.className = "btn btn-sm btn-danger";
    removeBtn.innerText = "X";
    removeBtn.addEventListener("click", () => {
      removeFromCart(index);
    });

    li.appendChild(infoDiv);
    li.appendChild(removeBtn);
    cartList.appendChild(li);
  });
}

// Funzione per rimuovere dal carrello
function removeFromCart(index) {
  let cart = localStorage.getItem("cart");
  if (cart) {
    cart = JSON.parse(cart);
  } else {
    cart = [];
  }

  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}

// Inizializza il carrello al caricamento della pagina
window.addEventListener("DOMContentLoaded", () => {
  renderCart();
});
