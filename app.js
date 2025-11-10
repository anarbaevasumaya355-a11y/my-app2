let products = [
  {
    id: 1,
    title: "Гамбургер макси",
    image: "./images/burger.png",
    price: 100,
  },
  {
    id: 2,
    title: "Чизбургер",
    image: "https://cdn.smt.bz/uploads/media/photo/6068808/12aa11ca6cd538da4e733a9be6ef390f.webp",
    price: 120,
  },
  {
    id: 3,
    title: "Двойнойбургер",
    image: "https://menu2go.ru/images/food/122/122_20210507185745_8281.jpg",
    price: 150,
  },
];

let category = document.querySelector(".carts"); 
let show = products.map((data) => {
  return `
    <div class="cart">
        <div class="cart-image">
            <img src="${data.image}" alt="">
            <span>420</span>
        </div>
        <b>${data.title}</b>
        p>Максимально толстый слой мяса</p>
        <button onclick="addcart>ЗАКАЗАТЬ</button>
    </div>
    `;
});
category.innerHTML = show
// --------------------------------------------------------------------------------------------------------------
let cart = document.getElementById("cart")
let close = document.getElementById("close")
let modal = document.querySelector(".modal")

cart.onclick = function() {
  modal.style.display = "block"
}
close.onclick = function() {
  modal.style.display = "none"
}

// ----------------------------------------------------------------------------------------------------------------
let array = []

function addcart(id) {
  let findproduct = products.find((item) => item.id == id)
  if(findproduct){
    array.push()
  }
}