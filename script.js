let cart = [];

function addToCart(book,price){

  cart.push({
    book:book,
    price:price
  });

  localStorage.setItem(
    "cart",
    JSON.stringify(cart)
  );

  alert(book + " added to cart");
}

window.onload = function(){

  let storedCart =
  JSON.parse(localStorage.getItem("cart"));

  if(storedCart){
    cart = storedCart;
  }

  let cartItems =
  document.getElementById("cartItems");

  let total = 0;

  if(cartItems){

    cart.forEach((item,index)=>{

      total += item.price;

      cartItems.innerHTML += `
      <p>
      ${item.book} - ₹${item.price}

      <button onclick="removeItem(${index})">
      Remove
      </button>

      </p>
      `;
    });

    document.getElementById("total")
    .innerText =
    "Total ₹" + total;
  }
}

function removeItem(index){

  cart.splice(index,1);

  localStorage.setItem(
    "cart",
    JSON.stringify(cart)
  );

  location.reload();
}

function checkout(){

  alert("Order Placed Successfully");

  localStorage.removeItem("cart");

  window.location.href="index.html";
}