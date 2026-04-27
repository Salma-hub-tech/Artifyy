function addToCart() {
  alert("Product added!");
}

function searchProduct() {
  
  const query = document.querySelector('#search input').value;

  if(query) {
    alert("Searching for: " + query);
  } else {
    alert("Please type something to search!");
  }
}

function filterProducts() {
  alert("Filter changed!");
}

function hoverProduct(element) {
  element.style.transform = "scale(1.05)";
  element.style.transition = "0.3s";
}

function leaveProduct(element) {
  element.style.transform = "scale(1)";
}