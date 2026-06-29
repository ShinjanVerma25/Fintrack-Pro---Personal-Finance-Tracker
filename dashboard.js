//Check Login
let currentUser = JSON.parse(localStorage.getItem("currentUser"));

if (currentUser == null) {
  window.location.href = "index.html";
}

//Welcome Message
document.getElementById("userName").innerHTML =
  "Hello, " + currentUser.name + " 👋";

//Logout
let logoutBtn = document.getElementById("logoutBtn");

logoutBtn.addEventListener("click", function () {
  localStorage.removeItem("currentUser");

  window.location.href = "index.html";
});

//Dashboard & Settings
let dashboardPage = document.getElementById("dashboardPage");
let settingsPage = document.getElementById("settingsPage");

document.getElementById("homeBtn").addEventListener("click", function () {
  dashboardPage.style.display = "block";
  settingsPage.style.display = "none";
});

document.getElementById("settingBtn").addEventListener("click", function () {
  dashboardPage.style.display = "none";
  settingsPage.style.display = "block";
});

//Modal
let modal = document.getElementById("transactionModal");

document
  .getElementById("addTransactionBtn")
  .addEventListener("click", function () {
    modal.style.display = "block";
  });

document.getElementById("closeModal").addEventListener("click", function () {
  modal.style.display = "none";
});

window.addEventListener("click", function (event) {
  if (event.target == modal) {
    modal.style.display = "none";
  }
});

//Transactions
let transactions = [];
if (localStorage.getItem("transactions") != null) {
  transactions = JSON.parse(localStorage.getItem("transactions"));
}

let currentFilter = "All";

//Add Transaction
let transactionForm = document.getElementById("transactionForm");
transactionForm.addEventListener("submit", function (event) {
  event.preventDefault();
  let type = document.getElementById("type").value;
  let description = document.getElementById("description").value.trim();
  let category = document.getElementById("category").value;
  let amount = document.getElementById("amount").value;
  let date = document.getElementById("date").value;
  let message = document.getElementById("formMessage");

  if (type == "" || description == "" || amount == "" || date == "") {
    message.innerHTML = "Please fill all fields";
    message.style.color = "red";
    return;
  }

  if (Number(amount) <= 0) {
    message.innerHTML = "Amount should be greater than 0";
    message.style.color = "red";
    return;
  }

  let transaction = {
    id: Date.now(),
    type: type,
    description: description,
    category: category,
    amount: Number(amount),
    date: date,
  };
  transactions.push(transaction);
  localStorage.setItem("transactions", JSON.stringify(transactions));
  transactionForm.reset();
  message.innerHTML = "";
  modal.style.display = "none";
  refreshDashboard();
});

//Show Transactions
function showTransactions() {
  let tableBody = document.getElementById("tableBody");
  tableBody.innerHTML = "";
  for (let i = 0; i < transactions.length; i++) {
    if (currentFilter != "All" && transactions[i].type != currentFilter) {
      continue;
    }
    let row = `
        <tr>
            <td>${transactions[i].date}</td>
            <td>${transactions[i].description}</td>
            <td>${transactions[i].category}</td>
            <td>${transactions[i].type}</td>
            <td>₹${transactions[i].amount}</td>
            <td>
                <button onclick="deleteTransaction(${transactions[i].id})">Delete</button>
            </td>
        </tr>
        `;
    tableBody.innerHTML += row;
  }
}

//Update Cards
function updateCards() {
  let income = 0;
  let expense = 0;

  for (let i = 0; i < transactions.length; i++) {
    if (transactions[i].type == "Income") {
      income += transactions[i].amount;
    } else {
      expense += transactions[i].amount;
    }
  }
  let balance = income - expense;
  document.getElementById("income").innerHTML = "₹" + income;
  document.getElementById("expense").innerHTML = "₹" + expense;
  document.getElementById("balance").innerHTML = "₹" + balance;
  document.getElementById("total").innerHTML = transactions.length;
}

//Delete Transaction
function deleteTransaction(id) {
  let check = confirm("Delete this transaction?");
  if (!check) {
    return;
  }
  let newList = [];
  for (let i = 0; i < transactions.length; i++) {
    if (transactions[i].id != id) {
      newList.push(transactions[i]);
    }
  }
  transactions = newList;
  localStorage.setItem("transactions", JSON.stringify(transactions));
  refreshDashboard();
}

//Filters
document.getElementById("allBtn").addEventListener("click", function () {
  currentFilter = "All";
  showTransactions();
});

document.getElementById("incomeBtn").addEventListener("click", function () {
  currentFilter = "Income";
  showTransactions();
});

document.getElementById("expenseBtn").addEventListener("click", function () {
  currentFilter = "Expense";
  showTransactions();
});

//Search
let searchInput = document.getElementById("searchInput");

if (searchInput != null) {
  searchInput.addEventListener("keyup", function () {
    let value = searchInput.value.toLowerCase();

    let tableBody = document.getElementById("tableBody");
    tableBody.innerHTML = "";

    for (let i = 0; i < transactions.length; i++) {
      if (currentFilter != "All" && transactions[i].type != currentFilter) {
        continue;
      }

      let text =
        transactions[i].description.toLowerCase() +
        transactions[i].category.toLowerCase() +
        transactions[i].type.toLowerCase();

      if (text.includes(value)) {
        let row = `
                <tr>
                    <td>${transactions[i].date}</td>
                    <td>${transactions[i].description}</td>
                    <td>${transactions[i].category}</td>
                    <td>${transactions[i].type}</td>
                    <td>₹${transactions[i].amount}</td>
                    <td>
                        <button onclick="deleteTransaction(${transactions[i].id})">Delete</button>
                    </td>
                </tr>
                `;
        tableBody.innerHTML += row;
      }
    }
  });
}

//Sort Amount
let sortAmount = document.getElementById("sortAmount");
if (sortAmount != null) {
  sortAmount.addEventListener("change", function () {
    if (sortAmount.value == "low") {
      transactions.sort(function (a, b) {
        return a.amount - b.amount;
      });
    }
    if (sortAmount.value == "high") {
      transactions.sort(function (a, b) {
        return b.amount - a.amount;
      });
    }
    localStorage.setItem("transactions", JSON.stringify(transactions));
    refreshDashboard();
  });
}

//Sort Date
let sortDate = document.getElementById("sortDate");
if (sortDate != null) {
  sortDate.addEventListener("change", function () {
    if (sortDate.value == "new") {
      transactions.sort(function (a, b) {
        return new Date(b.date) - new Date(a.date);
      });
    }
    if (sortDate.value == "old") {
      transactions.sort(function (a, b) {
        return new Date(a.date) - new Date(b.date);
      });
    }
    localStorage.setItem("transactions", JSON.stringify(transactions));
    refreshDashboard();
  });
}

//Export CSV
let exportBtn = document.getElementById("exportBtn");
if (exportBtn != null) {
  exportBtn.addEventListener("click", function () {
    if (transactions.length == 0) {
      alert("No transactions found");
      return;
    }
    let csv = "Date,Description,Category,Type,Amount\n";
    for (let i = 0; i < transactions.length; i++) {
      csv +=
        transactions[i].date +
        "," +
        transactions[i].description +
        "," +
        transactions[i].category +
        "," +
        transactions[i].type +
        "," +
        transactions[i].amount +
        "\n";
    }
    let blob = new Blob([csv], { type: "text/csv" });
    let link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "transactions.csv";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  });
}

//Clear All
let clearAllBtn = document.getElementById("clearAllBtn");
if (clearAllBtn != null) {
  clearAllBtn.addEventListener("click", function () {
    let check = confirm("Delete all transactions?");
    if (!check) {
      return;
    }
    transactions = [];
    localStorage.setItem("transactions", JSON.stringify(transactions));
    refreshDashboard();
  });
}

//Save Profile
let saveProfile = document.getElementById("saveProfile");
if (saveProfile != null) {
  saveProfile.addEventListener("click", function () {
    let name = document.getElementById("profileName").value.trim();
    if (name == "") {
      alert("Enter your name");
      return;
    }
    currentUser.name = name;
    localStorage.setItem("currentUser", JSON.stringify(currentUser));
    document.getElementById("userName").innerHTML =
      "Hello, " + currentUser.name + " 👋";
    alert("Profile updated");
  });
}

//Currency
let currency = document.getElementById("currency");
if (currency != null) {
  currency.addEventListener("change", function () {
    localStorage.setItem("currency", currency.value);
    updateCards();
  });
  let savedCurrency = localStorage.getItem("currency");
  if (savedCurrency != null) {
    currency.value = savedCurrency;
  }
}

// Reset Data
let resetData = document.getElementById("resetData");
if (resetData != null) {
  resetData.addEventListener("click", function () {
    let check = confirm("Reset all data?");

    if (!check) {
      return;
    }
    transactions = [];
    localStorage.removeItem("transactions");
    refreshDashboard();
  });
}
let financeChart = null;

function drawChart() {
  let income = 0;
  let expense = 0;

  for (let i = 0; i < transactions.length; i++) {
    if (transactions[i].type == "Income") {
      income += transactions[i].amount;
    } else {
      expense += transactions[i].amount;
    }
  }

  let canvas = document.getElementById("financeChart");
  if (canvas == null) {
    return;
  }
  if (financeChart != null) {
    financeChart.destroy();
  }

  financeChart = new Chart(canvas, {
    type: "doughnut",
    data: {
      labels: ["Income", "Expense"],
      datasets: [
        {
          data: [income, expense],
          backgroundColor: ["#4CAF50", "#F44336"],
        },
      ],
    },

    options: {
      responsive: true,
      plugins: {
        legend: {
          position: "bottom",
        },
      },
    },
  });
}

function showMonthlyReport() {
  let reportBody = document.getElementById("reportBody");

  if (reportBody == null) {
    return;
  }
  reportBody.innerHTML = "";
  let months = {};
  for (let i = 0; i < transactions.length; i++) {
    let month = transactions[i].date.substring(0, 7);

    if (months[month] == null) {
      months[month] = {
        income: 0,
        expense: 0,
      };
    }

    if (transactions[i].type == "Income") {
      months[month].income += transactions[i].amount;
    } else {
      months[month].expense += transactions[i].amount;
    }
  }
  for (let month in months) {
    let balance = months[month].income - months[month].expense;
    let row = `
        <tr>
            <td>${month}</td>
            <td>₹${months[month].income}</td>
            <td>₹${months[month].expense}</td>
            <td>₹${balance}</td>
        </tr>
        `;
    reportBody.innerHTML += row;
  }
}

function showCategorySummary() {
  let categorySummary = document.getElementById("categorySummary");
  if (categorySummary == null) {
    return;
  }

  categorySummary.innerHTML = "";
  let summary = {};

  for (let i = 0; i < transactions.length; i++) {
    if (transactions[i].type == "Expense") {
      let category = transactions[i].category;

      if (summary[category] == null) {
        summary[category] = 0;
      }
      summary[category] += transactions[i].amount;
    }
  }

  for (let item in summary) {
    let p = document.createElement("p");
    p.innerHTML = item + " : ₹" + summary[item];
    categorySummary.appendChild(p);
  }
}

function showRecentTransactions() {
  let recent = document.getElementById("recentTransactions");
  if (recent == null) {
    return;
  }
  recent.innerHTML = "";

  let count = 0;
  for (let i = transactions.length - 1; i >= 0; i--) {
    if (count == 5) {
      break;
    }

    let div = document.createElement("div");
    div.className = "recent-card";
    div.innerHTML =
      "<strong>" +
      transactions[i].description +
      "</strong><br>" +
      transactions[i].date +
      "<br>" +
      transactions[i].type +
      " - ₹" +
      transactions[i].amount;
    recent.appendChild(div);
    count++;
  }
}
function refreshDashboard() {
  showTransactions();
  updateCards();
  drawChart();
  showMonthlyReport();
  showCategorySummary();
  showRecentTransactions();
}
refreshDashboard();