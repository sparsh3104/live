const products = [
  { name: "Laptop", category: "electronics" },
  { name: "Shirt", category: "clothing" },
  { name: "Smartphone", category: "electronics" },
  { name: "Jeans", category: "clothing" },
  { name: "Book - JavaScript", category: "books" },
  { name: "Book - CSS", category: "books" }
];

const productList = document.getElementById("productList");

function displayProducts(items) {
  productList.innerHTML = "";

  items.forEach(product => {
    const div = document.createElement("div");
    div.className = "product";
    div.textContent = product.name;
    productList.appendChild(div);
  });
}

function filterProducts(category) {
  if (category === "all") {
    displayProducts(products);
  } else {
    const filtered = products.filter(p => p.category === category);
    displayProducts(filtered);
  }
}

// initial load
displayProducts(products);