const PRODUCTS_URL = "./Data/products.json";

// Biến lưu trữ dữ liệu sản phẩm
let data = [];

// Hàm tạo thẻ sản phẩm
function createProductCard(product) {
  const itemContainer = document.createElement("div");
  itemContainer.classList.add("col-12", "col-sm-6", "col-md-4", "mb-4", "d-flex", "justify-content-center");

  const cardElement = document.createElement("div");
  cardElement.classList.add("card");

  const imgElement = document.createElement("img");
  imgElement.src = product.imageURL;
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
  buttonElement.classList.add("btn", "btn-primary");
  buttonElement.innerText = "Thêm vào giỏ hàng";
  buttonElement.onclick = (event) => {
    event.preventDefault();
    addToCart(product);
  };

  cardBody.appendChild(titleElement);
  cardBody.appendChild(priceElement);
  cardBody.appendChild(buttonElement);

  cardElement.appendChild(imgElement);
  cardElement.appendChild(cardBody);
  itemContainer.appendChild(cardElement);

  return itemContainer;
}

// Hàm hiển thị sản phẩm
function displayProducts(products) {
  // Tự lấy danh sách khung từ category trong JSON, thêm danh mục mới không cần sửa ở đây
  ["hotsale", ...new Set(data.map((p) => p.category))].forEach((id) => {
    const container = document.getElementById(id);
    if (container) container.innerHTML = "";
  });

  products.forEach((product) => {
    const itemContainer = createProductCard(product);

    if (product.hotsale) {
      const hotsaleContainer = document.getElementById("hotsale");
      if (hotsaleContainer) {
        const hotsaleItem = itemContainer.cloneNode(true);
        const hotsaleButton = hotsaleItem.querySelector(".btn");
        hotsaleButton.onclick = (event) => {
          event.preventDefault();
          addToCart(product);
        };
        hotsaleContainer.appendChild(hotsaleItem);
      }
    }

    const categoryContainer = document.getElementById(product.category);
    if (categoryContainer) {
      categoryContainer.appendChild(itemContainer);
    } else {
      console.warn(`Không có khung cho category "${product.category}" (sản phẩm: ${product.name})`);
    }
  });
}

// Đọc dữ liệu từ file JSON
async function loadProducts() {
  const response = await fetch(PRODUCTS_URL);
  if (!response.ok) {
    throw new Error(`Không tải được ${PRODUCTS_URL} (HTTP ${response.status})`);
  }
  const json = await response.json();
  // Chấp nhận cả mảng [...] lẫn object có key { key1: {...} } như dữ liệu cũ của Firebase
  return Array.isArray(json) ? json : Object.values(json);
}

// Hiển thị sản phẩm khi tải trang
// (script type="module" chạy sau khi HTML đã được phân tích xong, nên có thể gọi trực tiếp)
async function init() {
  try {
    data = await loadProducts();
    displayProducts(data);

    // Thêm sự kiện tìm kiếm
    const searchInput = document.getElementById("searchInput");
    searchInput.addEventListener("input", () => {
      const searchTerm = searchInput.value.toLowerCase();
      const filteredData = data.filter((product) =>
        product.name.toLowerCase().includes(searchTerm)
      );
      displayProducts(filteredData);
    });
  } catch (error) {
    console.error("Lỗi khi tải dữ liệu sản phẩm:", error);
  }
}

init();

// Hàm thêm sản phẩm vào giỏ hàng
function addToCart(product) {
  let cartItems = JSON.parse(localStorage.getItem("cart")) || [];
  cartItems.push({
    name: product.name,
    price: product.price,
    image: product.imageURL,
    productId: product.id,
    // id riêng cho từng món trong giỏ, để nút "Xoá" chỉ xoá đúng 1 món
    id: `${product.id}-${Date.now()}`
  });
  localStorage.setItem("cart", JSON.stringify(cartItems));
  alert(`${product.name} đã được thêm vào giỏ hàng`);
}