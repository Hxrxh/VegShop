document.addEventListener("DOMContentLoaded", () => {
  axios
    .get(
      "https://crudcrud.com/api/01d2622266ed4721a7bf2f555211f4ca/productDetails"
    )
    .then((res) => {
      console.log(res.data);
      for (let i = 0; i < res.data.length; i++) {
        displayProductOnScreen(res.data[i]);
        updateTotalCount();
      }
    });
});

function handleFormSubmit(event) {
  event.preventDefault();
  console.log("handleformsubmit called");
  const name = event.target.name.value;
  const price = event.target.price.value;
  const quantity = event.target.quantity.value;
  const form = document.querySelector("form");
  const productDetails = {
    name,
    price,
    quantity,
  };

  axios
    .post(
      "https://crudcrud.com/api/01d2622266ed4721a7bf2f555211f4ca/productDetails",
      productDetails
    )
    .then((res) => {
      displayProductOnScreen(res.data);
    });

  form.reset();
}
function displayProductOnScreen(data) {
  console.log(data);
  const li = document.createElement("li");
  li.dataset.id = data._id;
  li.classList.add("product-item");
  const ul = document.getElementById("myUl");

  li.appendChild(
    document.createTextNode(
      `${data.name} - ${data.price} rs - ${data.quantity} KG  `
    )
  );
  const input = document.createElement("input");
  input.type = "number";
  input.id = "buyInput";
  li.appendChild(input);

  const buyButton = document.createElement("button");
  buyButton.textContent = "Buy";
  buyButton.addEventListener("click", () => {
    buyProduct(data, input.value, li);
  });
  li.appendChild(buyButton);
  const deleteButton = document.createElement("button");
  deleteButton.textContent = "delete";
  deleteButton.addEventListener("click", () => {
    deleteProductData(data, li);
  });
  li.appendChild(deleteButton);
  ul.appendChild(li);
  updateTotalCount();
}

function buyProduct(data, value, li) {
  console.log(data._id);
  const name = data.name;
  const price = data.price;

  if (data.quantity < value) {
    alert(`Only ${data.quantity} Left`);
  } else {
    const stockLeft = data.quantity - value;
    const quantity = stockLeft;
    const updatedProductDetails = {
      name,
      price,
      quantity,
    };
    axios
      .put(
        `https://crudcrud.com/api/01d2622266ed4721a7bf2f555211f4ca/productDetails/${data._id}`,
        updatedProductDetails
      )
      .then((res) => {
        li.firstChild.textContent = `${updatedProductDetails.name} -  ${updatedProductDetails.price} rs. - ${updatedProductDetails.quantity} KG`;
      })
      .catch((err) => {
        console.log(err);
      });
  }
  document.getElementById("buyInput").value = "";
}
function deleteProductData(data, li) {
  axios
    .delete(
      `https://crudcrud.com/api/01d2622266ed4721a7bf2f555211f4ca/productDetails/${data._id}`
    )
    .then((res) => {
      console.log("data deleted");
    })
    .catch((Err) => {
      console.log(Err);
    });
  li.remove();
  updateTotalCount();
}
function updateTotalCount() {
  const ul = document.getElementById("myUl");
  document.getElementById("totalCount").textContent = ul.children.length;
}
