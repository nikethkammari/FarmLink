/* =========================
   LOGIN
========================= */
function login() {
  fetch("http://localhost:5000/api/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email: email.value,
      password: password.value
    })
  })
    .then(res => res.json())
    .then(user => {
      if (user.role === "farmer") {
        alert("Login successful as Farmer");
        window.location.href = "farmer.html";
      } else {
        alert("Login successful as Retailer");
        window.location.href = "retailer.html";
      }
    })
    .catch(() => alert("Invalid login credentials"));
}

/* =========================
   ADD / UPDATE PRODUCT
========================= */
function addProduct() {
  const product = {
    farmerId: "123", // mock farmer ID
    name: name.value,
    category: category.value,
    price: price.value,
    stock: stock.value
  };

  fetch("http://localhost:5000/api/products", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(product)
  })
    .then(res => res.json())
    .then(() => {
      alert("Product saved successfully");
      clearProductForm();
      addNotification("Product updated: " + product.name);
    })
    .catch(() => alert("Error adding product"));
}

function clearProductForm() {
  name.value = "";
  category.value = "";
  price.value = "";
  stock.value = "";
}

/* =========================
   PLACE ORDER
========================= */
function placeOrder(productName) {
  alert("Order placed for " + productName);
  addNotification("New order received for " + productName);
}

/* =========================
   PAYMENT (MOCK)
========================= */
function makePayment(amount) {
  setTimeout(() => {
    alert("Payment of ₹" + amount + " successful");
    addNotification("Payment received: ₹" + amount);
  }, 1000);
}

/* =========================
   NOTIFICATIONS
========================= */
let notifications = [];

function addNotification(message) {
  notifications.push({
    text: message,
    time: new Date().toLocaleString()
  });
  console.log("Notification:", message);
}

/* =========================
   FEEDBACK
========================= */
function submitFeedback() {
  const rating = document.getElementById("rating")?.value;
  const feedback = document.getElementById("feedback")?.value;

  if (!rating || !feedback) {
    alert("Please provide rating and feedback");
    return;
  }

  alert("Thank you for your feedback!");
  addNotification("New feedback received (" + rating + " stars)");
}

/* =========================
   SALES TRACKING (MOCK)
========================= */
function getSalesSummary() {
  return {
    totalOrders: 12,
    totalRevenue: 4250,
    completedOrders: 9
  };
}
