// Kiểm tra đăng nhập
if (localStorage.getItem("loggedIn") !== "true") {
  window.location.href = "login.html";
}

// Dữ liệu mẫu rau & quả
let defaultProducts = [
  { name: "Rau muống", price: 8000, image: "https://cdn.tgdd.vn/Files/2021/07/22/1370321/loi-ich-cua-rau-muong-202107220919275377.jpg", type: "Rau" },
  { name: "Rau cải", price: 10000, image: "https://cdn.tgdd.vn/Files/2021/07/22/1370323/loi-ich-cua-rau-cai-202107220921065362.jpg", type: "Rau" },
  { name: "Rau dền", price: 7000, image: "https://cdn.tgdd.vn/Files/2021/07/22/1370324/loi-ich-cua-rau-den-202107220922431502.jpg", type: "Rau" },
  { name: "Dưa hấu", price: 15000, image: "https://cdn.tgdd.vn/Files/2021/07/22/1370341/loi-ich-cua-dua-hau-202107220948574991.jpg", type: "Quả" },
  { name: "Táo", price: 25000, image: "https://cdn.tgdd.vn/Files/2021/07/22/1370344/loi-ich-cua-tao-202107220953101204.jpg", type: "Quả" },
  { name: "Cam", price: 20000, image: "https://cdn.tgdd.vn/Files/2021/07/22/1370343/loi-ich-cua-cam-202107220951469660.jpg", type: "Quả" }
];

// Lấy dữ liệu lưu hoặc mặc định
let products = JSON.parse(localStorage.getItem("products")) || defaultProducts;

// Hiển thị danh sách sản phẩm
function renderProducts() {
  const list = document.getElementById("productList");
  list.innerHTML = "";

  products.forEach((p, i) => {
    list.innerHTML += `
      <div class="product-card">
        <img src="${p.image}" alt="${p.name}">
        <h4>${p.name}</h4>
        <p><b>Loại:</b> ${p.type}</p>
        <p><b>Giá:</b> ${p.price.toLocaleString()} VNĐ</p>
        <div class="actions">
          <button onclick="editProduct(${i})">Sửa</button>
          <button onclick="deleteProduct(${i})" class="delete">Xóa</button>
        </div>
      </div>
    `;
  });
}

// Lưu sản phẩm
function saveProduct() {
  const id = document.getElementById("productId").value;
  const name = document.getElementById("productName").value;
  const price = document.getElementById("productPrice").value;
  const image = document.getElementById("productImage").value;
  const type = document.getElementById("productType").value;

  if (!name || !price || !image || !type) {
    alert("Vui lòng nhập đầy đủ thông tin!");
    return;
  }

  const newProduct = { name, price: Number(price), image, type };

  if (id === "") {
    products.push(newProduct);
  } else {
    products[id] = newProduct;
  }

  localStorage.setItem("products", JSON.stringify(products));
  clearForm();
  renderProducts();
}

// Xóa sản phẩm
function deleteProduct(index) {
  if (confirm("Bạn có chắc muốn xóa sản phẩm này?")) {
    products.splice(index, 1);
    localStorage.setItem("products", JSON.stringify(products));
    renderProducts();
  }
}

// Sửa sản phẩm
function editProduct(index) {
  const p = products[index];
  document.getElementById("productId").value = index;
  document.getElementById("productName").value = p.name;
  document.getElementById("productPrice").value = p.price;
  document.getElementById("productImage").value = p.image;
  document.getElementById("productType").value = p.type;
}

// Xóa form nhập
function clearForm() {
  document.getElementById("productId").value = "";
  document.getElementById("productName").value = "";
  document.getElementById("productPrice").value = "";
  document.getElementById("productImage").value = "";
  document.getElementById("productType").value = "";
}

// Đăng xuất
document.getElementById("logoutBtn").onclick = () => {
  localStorage.removeItem("loggedIn");
  window.location.href = "login.html";
};

renderProducts();
