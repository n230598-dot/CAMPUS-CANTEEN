const canteenName = "RGUKT Campus Canteen";
const gstRate = 5;
let cartItems = [];
let listenerActive = true;

(function () {
  console.log(canteenName + " application initialized");
})();

function calculateTotal(price, quantity) {
  return price * quantity;
}

const calculateGST = function (amount) {
  return amount * gstRate / 100;
};

const calculateDiscount = (amount) => amount >= 300 ? amount * 0.10 : 0;

function showFunctionResult(message) {
  document.getElementById("functionResult").textContent = message;
}

document.getElementById("scopeBtn").addEventListener("click", function () {
  var foodName = "Chicken Biryani";
  let quantity = 2;
  const price = 150;

  function showFunctionScope() {
    let bill = price * quantity;
    return "Function scope: bill = ₹" + bill;
  }

  let blockMessage = "";
  if (true) {
    let discount = 30;
    const gst = 5;
    blockMessage = "Block scope: discount = ₹" + discount + ", GST = " + gst + "%";
  }

  function outerCart() {
    let cartTotal = 300;
    function innerDisplay() {
      return "Lexical scope: inner function can access cartTotal = ₹" + cartTotal;
    }
    return innerDisplay();
  }

  const message = "var: " + foodName + " | let quantity: " + quantity +
    " | const price: ₹" + price + " | " + showFunctionScope() +
    " | " + blockMessage + " | " + outerCart();
  document.getElementById("scopeResult").textContent = message;
  console.log(message);
});

document.getElementById("declarationBtn").addEventListener("click", function () {
  showFunctionResult("Function Declaration: 100 × 2 = ₹" + calculateTotal(100, 2));
});

document.getElementById("expressionBtn").addEventListener("click", function () {
  showFunctionResult("Function Expression: GST on ₹500 = ₹" + calculateGST(500).toFixed(2));
});

document.getElementById("arrowBtn").addEventListener("click", function () {
  showFunctionResult("Arrow Function: 10% discount on ₹500 = ₹" + (500 * 0.10).toFixed(2));
});

document.getElementById("anonymousBtn").addEventListener("click", function () {
  showFunctionResult("Anonymous Function: This message is shown by an unnamed click callback.");
});

document.getElementById("iifeBtn").addEventListener("click", function () {
  (function () {
    showFunctionResult("IIFE: The function executed immediately after it was defined.");
  })();
});

const mouseBox = document.getElementById("mouseBox");
mouseBox.addEventListener("mouseover", function () {
  mouseBox.classList.add("active");
  document.getElementById("eventResult").textContent = "Mouseover event: pointer entered the practice area.";
});
mouseBox.addEventListener("mouseout", function () {
  mouseBox.classList.remove("active");
  document.getElementById("eventResult").textContent = "Mouseout event: pointer left the practice area.";
});
mouseBox.addEventListener("click", function () {
  document.getElementById("eventResult").textContent = "Click event detected.";
});
mouseBox.addEventListener("dblclick", function () {
  document.getElementById("eventResult").textContent = "Double-click event detected.";
});

document.getElementById("keyInput").addEventListener("input", function () {
  document.getElementById("eventResult").textContent = "Input event: " + this.value;
});
document.getElementById("keyInput").addEventListener("keyup", function (event) {
  document.getElementById("eventResult").textContent = "Keyup event: " + event.key;
});
document.addEventListener("keydown", function (event) {
  if (event.target.tagName !== "INPUT") {
    console.log("Keydown event: " + event.key);
  }
});

document.getElementById("formTestBtn").addEventListener("click", function () {
  document.getElementById("eventResult").textContent = "Form event demonstration: button click handled successfully.";
});

function inlineMessage() {
  document.getElementById("triggerResult").textContent = "Inline event handling: inlineMessage() was called.";
}

document.getElementById("domBtn").onclick = function () {
  document.getElementById("triggerResult").textContent = "DOM event property: onclick function executed.";
};

function triggerMessage() {
  document.getElementById("triggerResult").textContent = "addEventListener(): event listener executed.";
}
document.getElementById("triggerBtn").addEventListener("click", triggerMessage);

document.getElementById("removeListenerBtn").addEventListener("click", function () {
  if (listenerActive) {
    document.getElementById("triggerBtn").removeEventListener("click", triggerMessage);
    listenerActive = false;
    document.getElementById("triggerResult").textContent = "Event listener removed. Reload the page to add it again.";
  } else {
    document.getElementById("triggerResult").textContent = "The listener has already been removed. Reload the page to reset.";
  }
});

document.getElementById("customEventBtn").addEventListener("click", function () {
  const customEvent = new CustomEvent("canteenNotice", {
    detail: { message: "Custom event generated successfully." }
  });
  document.dispatchEvent(customEvent);
});
document.addEventListener("canteenNotice", function (event) {
  document.getElementById("triggerResult").textContent = event.detail.message;
});

document.getElementById("autoAddBtn").addEventListener("click", function () {
  document.querySelector(".add-button").click();
});

document.getElementById("alertBtn").addEventListener("click", function () {
  alert("Welcome to RGUKT Campus Canteen!");
  document.getElementById("popupResult").textContent = "Alert popup was displayed.";
});

document.getElementById("confirmBtn").addEventListener("click", function () {
  let result = confirm("Do you want to place a sample order?");
  document.getElementById("popupResult").textContent = result ? "Order Confirmed." : "Order Cancelled.";
});

document.getElementById("promptBtn").addEventListener("click", function () {
  let customerName = prompt("Enter your name:");
  if (customerName !== null && customerName.trim() !== "") {
    document.getElementById("popupResult").textContent = "Welcome, " + customerName + "!";
  } else {
    document.getElementById("popupResult").textContent = "Name entry cancelled or left empty.";
  }
});

document.querySelectorAll(".add-button").forEach(function (button) {
  button.addEventListener("click", function () {
    addToCart(button.dataset.name, Number(button.dataset.price));
  });
});

function addToCart(item, price) {
  let existingItem = cartItems.find(function (food) {
    return food.name === item;
  });

  if (existingItem) {
    existingItem.quantity++;
  } else {
    cartItems.push({ name: item, price: price, quantity: 1 });
  }

  displayCart();
  document.getElementById("triggerResult").textContent = item + " added to cart.";
  document.getElementById("cartItems").dispatchEvent(new Event("cartUpdated"));
}

function changeQuantity(itemName, amount) {
  let item = cartItems.find(function (food) {
    return food.name === itemName;
  });

  if (item) {
    item.quantity += amount;
    if (item.quantity <= 0) {
      cartItems = cartItems.filter(function (food) {
        return food.name !== itemName;
      });
    }
  }
  displayCart();
}

function removeItem(itemName) {
  cartItems = cartItems.filter(function (food) {
    return food.name !== itemName;
  });
  displayCart();
}

function displayCart() {
  const cartContainer = document.getElementById("cartItems");
  cartContainer.innerHTML = "";

  if (cartItems.length === 0) {
    cartContainer.innerHTML = '<p class="empty-cart">Your cart is empty.</p>';
  }

  cartItems.forEach(function (item) {
    let itemTotal = calculateTotal(item.price, item.quantity);
    let row = document.createElement("div");
    row.className = "cart-item";
    row.innerHTML =
      '<div><div class="cart-item-name">' + item.name + '</div>' +
      '<div>₹' + item.price + ' × ' + item.quantity + ' = ₹' + itemTotal.toFixed(2) + '</div>' +
      '<div class="quantity-controls">' +
      '<button type="button" aria-label="Decrease quantity">−</button>' +
      '<span>' + item.quantity + '</span>' +
      '<button type="button" aria-label="Increase quantity">+</button>' +
      '</div></div>' +
      '<button type="button" class="remove-button">Remove</button>';

    const quantityButtons = row.querySelectorAll(".quantity-controls button");
    quantityButtons[0].addEventListener("click", function () {
      changeQuantity(item.name, -1);
    });
    quantityButtons[1].addEventListener("click", function () {
      changeQuantity(item.name, 1);
    });
    row.querySelector(".remove-button").addEventListener("click", function () {
      removeItem(item.name);
    });
    cartContainer.appendChild(row);
  });

  let subtotal = cartItems.reduce(function (total, item) {
    return total + calculateTotal(item.price, item.quantity);
  }, 0);

  let discount = calculateDiscount(subtotal);
  let taxableAmount = subtotal - discount;
  let gst = calculateGST(taxableAmount);
  let grandTotal = taxableAmount + gst;

  document.getElementById("subtotal").textContent = "₹" + subtotal.toFixed(2);
  document.getElementById("discount").textContent = "₹" + discount.toFixed(2);
  document.getElementById("gst").textContent = "₹" + gst.toFixed(2);
  document.getElementById("grandTotal").textContent = "₹" + grandTotal.toFixed(2);
}

document.getElementById("cartItems").addEventListener("cartUpdated", function () {
  console.log("Custom event: cart updated");
});

document.getElementById("foodSearch").addEventListener("input", function () {
  let searchText = this.value.toLowerCase();
  document.querySelectorAll(".food-card").forEach(function (card) {
    let foodName = card.dataset.name.toLowerCase();
    card.style.display = foodName.includes(searchText) ? "block" : "none";
  });
});

document.getElementById("placeOrderBtn").addEventListener("click", function () {
  if (cartItems.length === 0) {
    alert("Please add at least one food item to your cart.");
    return;
  }

  let customerName = prompt("Enter your name:");
  if (customerName === null || customerName.trim() === "") {
    alert("Order cancelled. Please enter your name.");
    return;
  }

  let confirmed = confirm("Hello " + customerName + ", do you want to confirm your order?");
  if (confirmed) {
    let total = document.getElementById("grandTotal").textContent;
    alert("Order placed successfully! Thank you, " + customerName + ".");
    document.getElementById("orderMessage").textContent =
      "Order placed by " + customerName + ". Final bill: " + total;
    cartItems = [];
    displayCart();
  } else {
    document.getElementById("orderMessage").textContent = "Order cancelled.";
  }
});

window.addEventListener("resize", function () {
  console.log("Window resize event detected.");
});

document.addEventListener("DOMContentLoaded", function () {
  console.log("Page is ready.");
});
