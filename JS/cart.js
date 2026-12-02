document.addEventListener("DOMContentLoaded", () => {
  const cartItems = JSON.parse(localStorage.getItem("cart")) || [];
  const productsContainer = document.getElementById("products-container");
  const checkoutContainer = document.getElementById("checkout-container");

  productsContainer.innerHTML = "";
  checkoutContainer.innerHTML = "";

  let totalPrice = 0;

  if (cartItems.length > 0) {
    cartItems.forEach((product) => {
      const itemContainer = document.createElement("div");
      itemContainer.classList.add("col-12", "col-sm-6", "col-md-4", "mb-4", "d-flex", "justify-content-center");

      const cardElement = document.createElement("div");
      cardElement.classList.add("card");

      const imgElement = document.createElement("img");
      imgElement.src = product.image;
      imgElement.alt = product.name;
      imgElement.classList.add("card-img-top");

      const cardBody = document.createElement("div");
      cardBody.classList.add("card-body");

      const titleElement = document.createElement("h5");
      titleElement.classList.add("card-title");
      titleElement.innerText = product.name;

      const priceElement = document.createElement("p");
      priceElement.classList.add("card-text");
      priceElement.innerText = `Giá: ${product.price} VND`;

      const buttonElement = document.createElement("a");
      buttonElement.href = "#";
      buttonElement.classList.add("btn", "btn-danger");
      buttonElement.innerText = "Xoá sản phẩm";
      buttonElement.onclick = (event) => {
        event.preventDefault();
        removeProductFromCart(product.id);
      };

      cardBody.appendChild(titleElement);
      cardBody.appendChild(priceElement);
      cardBody.appendChild(buttonElement);

      cardElement.appendChild(imgElement);
      cardElement.appendChild(cardBody);
      itemContainer.appendChild(cardElement);

      productsContainer.appendChild(itemContainer);
      totalPrice += parseInt(String(product.price).replace(/\./g, ""), 10) || 0;
    });

    const totalPriceContainer = document.createElement("div");
    totalPriceContainer.classList.add("total-price-container");

    const totalPriceTitle = document.createElement("span");
    totalPriceTitle.classList.add("total-price-title");
    totalPriceTitle.innerText = "Tổng cộng (Chưa tính thuế):";

    const totalPriceValue = document.createElement("span");
    totalPriceValue.classList.add("total-price-value");
    totalPriceValue.innerText = `${totalPrice.toLocaleString("vi-VN")} VND`;

    totalPriceContainer.appendChild(totalPriceTitle);
    totalPriceContainer.appendChild(totalPriceValue);
    checkoutContainer.appendChild(totalPriceContainer);

    const checkoutButton = document.createElement("button");
    checkoutButton.classList.add("btn", "btn-primary", "checkout-button");
    checkoutButton.innerText = "Đặt hàng";
    checkoutButton.onclick = placeOrder;
    checkoutContainer.appendChild(checkoutButton);
  } else {
    const emptyMessage = document.createElement("p");
    emptyMessage.innerText = "Bạn chưa đặt hàng nào";
    emptyMessage.classList.add("text-center", "mt-5", "mb-5");
    productsContainer.appendChild(emptyMessage);
    checkoutContainer.style.display = "none";
  }
});

function removeProductFromCart(productId) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart = cart.filter((product) => product.id !== productId);
  localStorage.setItem("cart", JSON.stringify(cart));
  location.reload();
}

function placeOrder() {
  alert("Đã đặt hàng thành công");
  localStorage.removeItem("cart");
  location.reload();
}