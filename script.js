const container = document.getElementById("products");

fetch("https://fakestoreapi.com/products")
  .then(res => res.json())
  .then(data => {
    data.forEach(p => {
      container.innerHTML += `
        <div class="card">
          <img src="${p.image}">
          <h4>${p.title}</h4>
          <p>$${p.price}</p>
          <button>Buy Now</button>
        </div>
      `;
    });
  });