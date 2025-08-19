document.addEventListener('DOMContentLoaded', () => {
    const roleForm = document.getElementById('roleForm');
    const userForm = document.getElementById('userForm');
    const productForm = document.getElementById('productForm');

    roleForm.addEventListener('submit', addRole);
    userForm.addEventListener('submit', addUser );
    productForm.addEventListener('submit', addProduct);

    function addRole(event) {
        event.preventDefault();
        const roleName = document.getElementById('roleName').value;

        // Call API to add role
        fetch('/api/roles', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ name: roleName })
        })
        .then(response => response.json())
        .then(data => {
            // Update role list
            loadRoles();
            roleForm.reset();
        });
    }

    function addUser (event) {
        event.preventDefault();
        const userName = document.getElementById('userName').value;
        const userEmail = document.getElementById('userEmail').value;

        // Call API to add user
        fetch('/api/users', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ name: userName, email: userEmail })
        })
        .then(response => response.json())
        .then(data => {
            // Update user list
            loadUsers();
            userForm.reset();
        });
    }

    function addProduct(event) {
        event.preventDefault();
        const productName = document.getElementById('productName').value;
        const productPrice = document.getElementById('productPrice').value;

        // Call API to add product
        fetch('/api/products', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ name: productName, price: productPrice })
        })
        .then(response => response.json())
        .then(data => {
            // Update product list
            loadProducts();
            productForm.reset();
        });
    }

    function loadRoles() {
        fetch('/api/roles')
            .then(response => response.json())
            .then(data => {
                const roleList = document.getElementById('roleList');
                roleList.innerHTML = '';
                data.forEach(role => {
                    const li = document.createElement('li');
                    li.textContent = role.name;
                    roleList.appendChild(li);
                });
            });
    }

    function loadUsers() {
        fetch('/api/users')
            .then(response => response.json())
            .then(data => {
                const userList = document.getElementById('userList');
                userList.innerHTML = '';
                data.forEach(user => {
                    const li = document.createElement('li');
                    li.textContent = user.name + ' (' + user.email + ')';
                    userList.appendChild(li);
                });
            });
    }

    function loadProducts() {
        fetch('/api/products')
            .then(response => response.json())
            .then(data => {
                const productList = document.getElementById('productList');
                productList.innerHTML = '';
                data.forEach(product => {
                    const li = document.createElement('li');
                    li.textContent = product.name + ' - $' + product.price;
                    productList.appendChild(li);
                });
            });
    }

    // Initial load
    loadRoles();
    loadUsers();
    loadProducts();
});