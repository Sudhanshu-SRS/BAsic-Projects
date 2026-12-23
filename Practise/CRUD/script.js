
/* =========================================
   1. DOM ELEMENTS
========================================= */

// Navbar
const addProductBtn = document.querySelector(".navbar button");

// Form
const formContainer = document.querySelector(".form");
const closeBtn = document.querySelector(".close");
const form = document.querySelector(".form form");
const createProductBtn = document.querySelector(".form button");

// Product container
const productContainer = document.querySelector(".product");


/* =========================================
   2. APPLICATION DATA
========================================= */

// Retrieve products from localStorage
const myProduct = JSON.parse(localStorage.getItem("Productdata")) || [];

// Track which product is being edited
let editIndex = null;


/* =========================================
   3. SAVE DATA TO LOCAL STORAGE
========================================= */

function saveProducts() {
  localStorage.setItem("Productdata", JSON.stringify(myProduct));
}


/* =========================================
   4. DISPLAY PRODUCTS (READ)
========================================= */

function ui() {

  // Clear previous products
  productContainer.innerHTML = "";

  // Empty state
  if (myProduct.length === 0) {
    productContainer.innerHTML = `
      <div class="product-card">
        <div class="product-text">
          <h5>Add Your First Product</h5>
          <p>No products available.</p>
          <p>₹0</p>
        </div>
      </div>
    `;
    return;
  }

  // Generate product cards
  myProduct.forEach((elm, index) => {

    productContainer.innerHTML += `
      <div class="product-card">

        <img
          src="${elm.url}"
          alt="${elm.name}"
          height="100"
          width="100"
        />

        <div class="product-text">
          <h5 class="title">${elm.name}</h5>
          <p>${elm.price}</p>
          <p class="description">${elm.disc}</p>
        </div>

        <div class="buttons">
          <button data-action="edit" data-productid="${index}">
            Edit
          </button>

          <button data-action="delete" data-productid="${index}">
            Delete
          </button>
        </div>

      </div>
    `;
  });
}


/* =========================================
   5. OPEN AND CLOSE FORM
========================================= */

// Open form for creating a product
addProductBtn.addEventListener("click", () => {

  editIndex = null;
  form.reset();

  createProductBtn.innerText = "Create Product";
  formContainer.style.display = "block";

});

// Close form
closeBtn.addEventListener("click", () => {

  formContainer.style.display = "none";

  editIndex = null;
  form.reset();

  createProductBtn.innerText = "Create Product";

});


/* =========================================
   6. CREATE AND UPDATE PRODUCT
========================================= */

form.addEventListener("submit", (e) => {

  e.preventDefault();

  // Get form values
  const name = form[0].value.trim();
  const disc = form[1].value.trim();
  const price = form[2].value;
  const url = form[3].value.trim();

  // Basic validation
  if (!name || !disc || !price || !url) {
    alert("Please fill all fields!");
    return;
  }

  // Create product object
  const Productobj = {
    name,
    disc,
    price,
    url
  };

  // Create or update
  if (editIndex === null) {

    myProduct.push(Productobj);

  } else {

    myProduct[editIndex] = Productobj;
    editIndex = null;

  }

  // Save and refresh UI
  saveProducts();
  ui();

  // Reset form
  form.reset();
  formContainer.style.display = "none";
  createProductBtn.innerText = "Create Product";

});


/* =========================================
   7. EDIT AND DELETE (EVENT DELEGATION)
========================================= */

productContainer.addEventListener("click", (e) => {

  // Find the clicked button
  const btn = e.target.closest("button");

  if (!btn) return;

  const index = Number(btn.dataset.productid);
  const action = btn.dataset.action;

  // EDIT PRODUCT
  if (action === "edit") {

    editIndex = index;

    const product = myProduct[editIndex];

    // Fill existing form
    form[0].value = product.name;
    form[1].value = product.disc;
    form[2].value = product.price;
    form[3].value = product.url;

    // Open form
    formContainer.style.display = "block";

    createProductBtn.innerText = "Update Product";

  }

  // DELETE PRODUCT
  if (action === "delete") {

    const confirmDelete = confirm("Are you sure you want to delete this product?");

    if (!confirmDelete) return;

    myProduct.splice(index, 1);

    saveProducts();
    ui();

  }

});


/* =========================================
   8. INITIALIZE APPLICATION
========================================= */

// Display saved products when page loads
ui();
