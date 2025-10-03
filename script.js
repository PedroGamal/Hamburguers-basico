const list = document.querySelector("ul");
const buttonShowAll = document.querySelector(".show-all");
const buttonDiscount = document.querySelector(".discount");
const buttonSumAll = document.querySelector(".sumAll");
const buttonVegan = document.querySelector(".show-vegans");


function formatCurr (value){
  const newValue = value.toLocaleString("pt-br",{
    style: "currency",
    currency: "BRL",
  })
  return newValue
}



function showAll(productsArray) {
  let myLi = "";

  productsArray.forEach((products) => {
    myLi += `
        <li>
            <img src="${products.src}" alt="foto-hambúrguer" />
            <p>${products.name}</p>
            <p class="item-price">${formatCurr(products.price)}</p>
          </li>
    `;
  });
  list.innerHTML = myLi;
}
buttonShowAll.addEventListener("click", () => showAll(menuOptions));
function discount() {
  const newPrices = menuOptions.map((product) => ({
    ...product,
    price: product.price * 0.9,
  }));
  showAll(newPrices);
}
buttonDiscount.addEventListener("click", discount);

function sumAllItens() {
  const totalValue = menuOptions.reduce((acc, curr) => acc + curr.price, 0);

  const totalValueDiscount = menuOptions.reduce(
    (acc, curr) => acc + curr.price * 0.9,
    0
  );

  list.innerHTML = `
    <li>
        <p>O valortotal dos itens sem desconto ${formatCurr(totalValue)}</p>
    </li>
    <li>
        <p>Já valor total dos itens com desconto  ${formatCurr(totalValueDiscount)}</p>
    </li>`;
}

buttonSumAll.addEventListener("click", sumAllItens);
buttonVegan.addEventListener("click", showVegans);
function showVegans() {
  const hamburguerVegans = menuOptions.filter((product) => product.vegan);

  showAll(hamburguerVegans);
}


