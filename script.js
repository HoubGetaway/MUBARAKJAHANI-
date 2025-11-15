// Customer Database System for MUBARAK JAHANI Travel Agency
let customers = [];
let currentAction = null;
let currentCustomerId = null;

// DOM Elements
const customerForm = document.getElementById('customer-form');
const customerList = document.getElementById('customer-list');
const customerCount = document.getElementById('count');
const searchInput = document.getElementById('search-input');
const passwordModal = document.getElementById('password-modal');
const actionModal = document.getElementById('action-modal');
const formTitle = document.getElementById('form-title');
const submitBtn = document.getElementById('submit-btn');
const cancelBtn = document.getElementById('cancel-btn');

// Password constants
const MAIN_PASSWORD = 'HANZALH';
const ACTION_PASSWORD = 'HANZALH.1';

// Check if password is required on page load
window.onload = function() {
    showPasswordModal();
};

// Show main password modal
function showPasswordModal() {
    passwordModal.style.display = 'flex';
}

// Check main password
function checkPassword() {
    const passwordInput = document.getElementById('main-password');
    if (passwordInput.value === MAIN_PASSWORD) {
        passwordModal.style.display = 'none';
        loadCustomers();
    } else {
        alert('Incorrect password. Please try again.');
        passwordInput.value = '';
    }
}

// Load customers from localStorage
function loadCustomers() {
    const storedCustomers = localStorage.getItem('customers');
    if (storedCustomers) {
        customers = JSON.parse(storedCustomers);
        renderCustomerList(customers);
        updateCustomerCount();
    }
}

// Save customers to localStorage
function saveCustomers() {
    localStorage.setItem('customers', JSON.stringify(customers));
    updateCustomerCount();
}

// Update customer count display
function updateCustomerCount() {
    customerCount.textContent = `Total Customers: ${customers.length}`;
}

// Handle form submission
customerForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const id = document.getElementById('edit-id').value || Date.now().toString();
    const name = document.getElementById('name').value;
    const passport = document.getElementById('passport').value;
    const phone = document.getElementById('phone').value;
    const introducer = document.getElementById('introducer').value;
    const passportTime = document.getElementById('passport-time').value;
    
    if (document.getElementById('edit-id').value) {
        // Update existing customer
        const index = customers.findIndex(customer => customer.id === id);
        if (index !== -1) {
            customers[index] = { id, name, passport, phone, introducer, passportTime };
        }
        resetForm();
    } else {
        // Add new customer
        customers.push({ id, name, passport, phone, introducer, passportTime });
        resetForm();
    }
    
    saveCustomers();
    renderCustomerList(customers);
});

// Reset form
function resetForm() {
    customerForm.reset();
    document.getElementById('edit-id').value = '';
    formTitle.textContent = 'Add New Customer';
    submitBtn.textContent = 'Add Customer';
    cancelBtn.style.display = 'none';
}

// Render customer list
function renderCustomerList(customersToRender) {
    customerList.innerHTML = '';
    
    if (customersToRender.length === 0) {
        const row = document.createElement('tr');
        row.innerHTML = '<td colspan="6" style="text-align: center;">No customers found</td>';
        customerList.appendChild(row);
        return;
    }
    
    customersToRender.forEach(customer => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${customer.name}</td>
            <td>${customer.passport}</td>
            <td>${customer.phone}</td>
            <td>${customer.introducer}</td>
            <td>${new Date(customer.passportTime).toLocaleString()}</td>
            <td class="action-buttons">
                <button class="btn-edit" onclick="prepareEdit('${customer.id}')">Edit / سمول</button>
                <button class="btn-delete" onclick="prepareDelete('${customer.id}')">Delete / ړنګول</button>
            </td>
        `;
        customerList.appendChild(row);
    });
}

// Prepare for editing a customer
function prepareEdit(id) {
    currentAction = 'edit';
    currentCustomerId = id;
    // Set placeholder text for edit action
    document.querySelector('#action-modal h2').textContent = 'Enter Password to Edit';
    showActionModal();
}

// Prepare for deleting a customer
function prepareDelete(id) {
    currentAction = 'delete';
    currentCustomerId = id;
    // Set placeholder text for delete action
    document.querySelector('#action-modal h2').textContent = 'Enter Password to Delete';
    showActionModal();
}

// Show action password modal
function showActionModal() {
    document.getElementById('action-password').value = '';
    actionModal.style.display = 'flex';
}

// Close action modal
function closeActionModal() {
    actionModal.style.display = 'none';
    currentAction = null;
    currentCustomerId = null;
}

// Perform action after password verification
function performAction() {
    const passwordInput = document.getElementById('action-password');
    if (passwordInput.value === ACTION_PASSWORD) {
        actionModal.style.display = 'none';
        
        if (currentAction === 'edit') {
            editCustomer(currentCustomerId);
        } else if (currentAction === 'delete') {
            deleteCustomer(currentCustomerId);
        }
        
        currentAction = null;
        currentCustomerId = null;
        passwordInput.value = '';
    } else {
        alert('Incorrect password. Please try again.');
        passwordInput.value = '';
    }
}

// Edit customer
function editCustomer(id) {
    const customer = customers.find(c => c.id === id);
    if (customer) {
        document.getElementById('edit-id').value = customer.id;
        document.getElementById('name').value = customer.name;
        document.getElementById('passport').value = customer.passport;
        document.getElementById('phone').value = customer.phone;
        document.getElementById('introducer').value = customer.introducer;
        document.getElementById('passport-time').value = customer.passportTime;
        
        formTitle.textContent = 'Edit Customer';
        submitBtn.textContent = 'Update Customer';
        cancelBtn.style.display = 'inline-block';
        
        // Scroll to form
        document.querySelector('.form-section').scrollIntoView({ behavior: 'smooth' });
    }
}

// Delete customer
function deleteCustomer(id) {
    customers = customers.filter(customer => customer.id !== id);
    saveCustomers();
    renderCustomerList(customers);
}

// Cancel edit
cancelBtn.addEventListener('click', function() {
    resetForm();
});

// Search customers
function searchCustomers() {
    const searchTerm = searchInput.value.toLowerCase();
    
    if (!searchTerm) {
        renderCustomerList(customers);
        return;
    }
    
    const filteredCustomers = customers.filter(customer => 
        customer.name.toLowerCase().includes(searchTerm) ||
        customer.passport.toLowerCase().includes(searchTerm) ||
        customer.phone.includes(searchTerm)
    );
    
    renderCustomerList(filteredCustomers);
}

// Allow search on Enter key
searchInput.addEventListener('keyup', function(e) {
    if (e.key === 'Enter') {
        searchCustomers();
    }
});

// Initialize the app
loadCustomers();