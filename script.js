const form = document.getElementById('expense-form');
const expenseList = document.getElementById('expense-list');
const totalDisplay = document.getElementById('total-amount');

let expenses = JSON.parse(localStorage.getItem('myExpenses')) || [];

function updateUI() {
    expenseList.innerHTML = "";
    let total = 0;

    if (expenses.length === 0) {
        expenseList.innerHTML = `<p class="text-center text-muted">No transactions yet. Add one!</p>`;
    }

    expenses.forEach((item) => {
        total += item.amount;
        
        const categoryClass = `cat-${item.category}`;
        
        const div = document.createElement('div');
        div.className = `expense-item p-3 bg-white shadow-sm d-flex justify-content-between align-items-center ${categoryClass}`;
        
        div.innerHTML = `
            <div>
                <h6 class="mb-0 fw-bold">${item.desc}</h6>
                <small class="text-muted">${item.category} • ${item.date}</small>
            </div>
            <div class="d-flex align-items-center">
                <span class="fw-bold me-3">₹${item.amount}</span>
                <span class="delete-btn" onclick="deleteItem(${item.id})">Delete</span>
            </div>
        `;
        expenseList.appendChild(div);
    });

    totalDisplay.innerText = total.toLocaleString('en-IN');
    localStorage.setItem('myExpenses', JSON.stringify(expenses));
}


form.addEventListener('submit', (e) => {
    e.preventDefault();

    const expense = {
        id: Date.now(),
        desc: document.getElementById('desc').value,
        amount: parseFloat(document.getElementById('amount').value),
        category: document.getElementById('category').value,
        date: new Date().toLocaleDateString()
    };

    expenses.push(expense);
    updateUI();
    form.reset();
});


function deleteItem(id) {
    expenses = expenses.filter(item => item.id !== id);
    updateUI();
}

function clearAll() {
    if(confirm("Are you sure you want to clear all history?")) {
        expenses = [];
        updateUI();
    }
}

updateUI();