// Quantidade inicial
let cart = 0;

// Seleciona todos os botões
const buttons = document.querySelectorAll(".add-cart");

// Número do carrinho
const counter = document.getElementById("cart-count");

// Para cada botão...
buttons.forEach(button => {

    button.addEventListener("click", () => {

        cart++;

        counter.textContent = cart;

        const notification = document.getElementById("notification");

notification.classList.add("show");

setTimeout(() => {

    notification.classList.remove("show");

},2000);

    });

});

// FAVORITOS

// FAVORITOS COM LOCALSTORAGE

const favorites = document.querySelectorAll(".favorite");

// Carrega favoritos salvos
let savedFavorites = JSON.parse(localStorage.getItem("favorites")) || [];

// Atualiza os corações ao abrir a página
favorites.forEach((item, index) => {

    if(savedFavorites.includes(index)){

        item.classList.add("active");

        item.textContent = "♥";

    }

    item.addEventListener("click", () => {

        item.classList.toggle("active");

        if(item.classList.contains("active")){

            item.textContent = "♥";

            savedFavorites.push(index);

        }else{

            item.textContent = "♡";

            savedFavorites = savedFavorites.filter(i => i !== index);

        }

        localStorage.setItem("favorites", JSON.stringify(savedFavorites));

    });

});

// MENU MOBILE

const menuToggle = document.querySelector(".menu-toggle");
const menu = document.querySelector(".menu");

menuToggle.addEventListener("click", () => {

    menu.classList.toggle("active");

});

// PESQUISA

const search = document.getElementById("search");

const cards = document.querySelectorAll(".card");

search.addEventListener("keyup", () => {

    const value = search.value.toLowerCase();

    cards.forEach(card => {

        const title = card.querySelector("h3").textContent.toLowerCase();

        if(title.includes(value)){

            card.style.display = "block";

        }else{

            card.style.display = "none";

        }

    });

});

// TROCAR IMAGEM DO PRODUTO

function changeImage(image){

    document.getElementById("main-product-image").src = image;

}

// SELEÇÃO DE TAMANHO

const sizeButtons =
 document.querySelectorAll(".sizes button");

sizeButtons.forEach(button => {

    button.addEventListener("click", () => {

        sizeButtons.forEach(btn => {

            btn.classList.remove("active");

        });

        button.classList.add("active");

    });

});
// SELEÇÃO DE COR

const colors = document.querySelectorAll(".color");

colors.forEach(color => {

    color.addEventListener("click", () => {

        colors.forEach(c => c.classList.remove("active"));

        color.classList.add("active");

    });

});