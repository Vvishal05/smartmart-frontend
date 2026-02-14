document.addEventListener('DOMContentLoaded', () => {
    const userRole = localStorage.getItem('role');
    const userName = localStorage.getItem('name');
    const token = localStorage.getItem('token');

    const navHTML = `
        <div class="container nav-flex">
            <div class="logo">SmartMart</div>
            <div class="nav-links">
                <a href="index.html">Home</a>
                ${token ? `<a href="my-orders.html">My Orders</a>` : ''}
                ${token ? `<a href="cart.html">Cart</a>` : ''}
                ${userRole === 'admin' ? `<a href="admin-dashboard.html">Admin</a>` : ''}
                ${token 
                    ? `<a href="#" onclick="logout()">Logout (${userName})</a>` 
                    : `<a href="login.html">Login</a> <a href="register.html">Register</a>`
                }
            </div>
        </div>
    `;
    
    document.querySelector('nav').innerHTML = navHTML;
});

function logout() {
    localStorage.clear();
    window.location.href = 'index.html';
}