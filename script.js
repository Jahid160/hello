// nav link toggle
// const navA = document.getElementById('nav-link')
// navA.innerHTML = `

// `
const loadCategories = () => {
  const cateUrl = fetch("https://openapi.programming-hero.com/api/categories")
    .then((res) => res.json())
    .then((json) => displayCategories(json.categories));
};

// loadCart
const loadCart = (id)=>{
  // console.log(id);
  const Url = `https://openapi.programming-hero.com/api/category/${id}`
  fetch(Url)
  .then(res=> res.json())
  .then(data => showCart(data.plants
))
}

// show data in cart
const showCart = (shows) => {
  // console.log(shows);
  const cartSection = document.getElementById('cart-section')
  cartSection.innerHTML = "";

  shows.forEach(show => {
    console.log(show);
const cart = document.createElement("div")
cart.innerHTML = `
<div class="card bg-base-100 w-[343px] h-[381px] shadow-sm">
  <figure class="px-10 pt-10">
    <img
      src="${show}"
      alt="Shoes"
      class="rounded-xl" />
  </figure>
  <div class="card-body  ml-3 w-[311px]">
    <h2 class="text-2xl font-semibold ">Card Title</h2>
    <p>
      A fast-growing tropical tree that produces delicious, juicy mangoes during summer. Its dense green
    </p>
    <div class="flex justify-between">
      <span class="bg-[#DCFCE7] rounded-3xl text-green-700 px-3 py-2">Fruit Tree</span>
      <span>৳500</span>
    </div>
    <div class="card-actions">
      <button class="btn bg-green-700 w-full rounded-3xl">Add to Cart</button>
    </div>
  </div>
</div>

`;
cartSection.append(cart)
  });
}


// categories added
const displayCategories = (categories) => {
  const categoriesSection = document.getElementById("categories-section");
  // categoriesSection.innerHTML = "";
  categories.forEach((cate) => {
    const btnDivName = cate.category_name;
    // console.log(cate);
    const btnDiv = document.createElement("div");
    btnDiv.innerHTML = `
      <button onclick="loadCart(${cate.id})" class="btn border-none bg-inherit">${btnDivName}</button>
    `;

    // 4. append into container
categoriesSection.append(btnDiv)
  });
};

loadCategories();
