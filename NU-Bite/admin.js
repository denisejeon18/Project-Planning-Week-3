function loadOrders() {
  const orders = JSON.parse(localStorage.getItem("orders")) || [];
  const pendingContainer = document.getElementById("ordersContainer");
  const completedContainer = document.getElementById("completedContainer");
  const dateFilter = document.getElementById("dateFilter")?.value;

  pendingContainer.innerHTML = "";
  completedContainer.innerHTML = "";

  const pendingOrders = orders.filter(order => order.status !== "Picked Up");
  const completedOrders = orders.filter(order => {
    if (order.status !== "Picked Up") return false;
    if (!dateFilter) return true;
    return order.date === dateFilter;
  });

  if (pendingOrders.length === 0) {
    pendingContainer.innerHTML = "<p>No pending orders.</p>";
  }

  pendingOrders.forEach(order => {
    pendingContainer.innerHTML += orderCard(order, false);
  });

  if (completedOrders.length === 0) {
    completedContainer.innerHTML = "<p>No completed orders.</p>";
  }

  completedOrders.forEach(order => {
    completedContainer.innerHTML += orderCard(order, true);
  });
}

function orderCard(order, completed) {
  const itemsHTML = (order.items || []).map(item =>
    `<li>${item.name} x${item.quantity} - ₱${item.price * item.quantity}</li>`
  ).join("");

  return `
    <div class="order-card">
      <h3>Order #${order.id}</h3>
      <p><b>Payment:</b> ${order.payment}</p>
      <p><b>Total:</b> ₱${order.total}</p>
      <p class="status">Status: ${order.status}</p>

      <div class="items-box">
        <b>Items Ordered:</b>
        <ul>${itemsHTML}</ul>
      </div>

      ${completed ? "" : `
        <div class="actions">
          <button class="prep" onclick="updateStatus('${order.id}', 'Preparing')">Preparing</button>
          <button class="ready" onclick="updateStatus('${order.id}', 'Ready to Pick Up')">Ready</button>
          <button class="picked" onclick="updateStatus('${order.id}', 'Picked Up')">Picked Up</button>
        </div>
      `}
    </div>
  `;
}

function updateStatus(orderId, status) {
  const orders = JSON.parse(localStorage.getItem("orders")) || [];
  const order = orders.find(o => o.id === orderId);

  if (order) {
    order.status = status;

    if (status === "Picked Up") {
      order.date = new Date().toISOString().split("T")[0];
    }
  }

  localStorage.setItem("orders", JSON.stringify(orders));
  loadOrders();
}

function showAdminTab(tab, button) {
  document.getElementById("pendingTab").style.display = tab === "pending" ? "block" : "none";
  document.getElementById("completedTab").style.display = tab === "completed" ? "block" : "none";

  document.querySelectorAll(".sidebar button").forEach(btn => btn.classList.remove("active"));
  button.classList.add("active");
}

function logout() {
  location.href = "login.html";
}

loadOrders();
setInterval(loadOrders, 3000);