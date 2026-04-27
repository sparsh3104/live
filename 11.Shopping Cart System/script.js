const products = [
  { id: 1, name: "A", price: 100, qty: 0 },
  { id: 2, name: "B", price: 200, qty: 0 },
  { id: 3, name: "C", price: 300, qty: 0 }
];

function render() {
  let html = "";
  products.forEach(p => {
    html += `
      <div class="item">
        ${p.name} ₹${p.price}
        <br>
        <button onclick="update(${p.id},-1)">-</button>
        ${p.qty}
        <button onclick="update(${p.id},1)">+</button>
      </div>
    `;
  });
  document.getElementById("cart").innerHTML = html;

  let total = products.reduce((s, p) => s + p.price * p.qty, 0);
  document.getElementById("total").innerText = total;
}

function update(id, val) {
  let p = products.find(x => x.id === id);
  p.qty = Math.max(0, p.qty + val);
  render();
}

render();