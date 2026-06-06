// Fungsi untuk mendapatkan semua user yang terdaftar
function getAllUsers() {
    return JSON.parse(localStorage.getItem("registeredUsers")) || [];
}

// Fungsi untuk mendapatkan user berdasarkan username
function getUserByUsername(username) {
    const users = getAllUsers();
    return users.find(user => user.username === username);
}

// Fungsi untuk menyimpan user baru
function saveUser(userData) {
    let users = getAllUsers();
    const userExists = users.some(user => user.username === userData.username);
    
    if (!userExists) {
        userData.registrationDate = userData.registrationDate || new Date().toLocaleString();
        users.push(userData);
        localStorage.setItem("registeredUsers", JSON.stringify(users));
        return true;
    }
    return false;
}

// Fungsi untuk update user
function updateUser(username, updatedData) {
    let users = getAllUsers();
    const userIndex = users.findIndex(user => user.username === username);
    
    if (userIndex !== -1) {
        users[userIndex] = { ...users[userIndex], ...updatedData };
        localStorage.setItem("registeredUsers", JSON.stringify(users));
        return true;
    }
    return false;
}

// Fungsi untuk menghapus user
function deleteUser(username) {
    let users = getAllUsers();
    users = users.filter(user => user.username !== username);
    localStorage.setItem("registeredUsers", JSON.stringify(users));
    return true;
}

// Fungsi untuk memeriksa kredensial login
function verifyLogin(username, password) {
    const user = getUserByUsername(username);
    if (user && user.password === password) {
        return { success: true, user: user };
    }
    return { success: false, message: "Username atau password salah" };
}

// Fungsi untuk menampilkan semua user (untuk testing/admin)
function displayAllUsers() {
    const users = getAllUsers();
    console.table(users);
    return users;
}

// Fungsi untuk export data user ke CSV
function exportUsersToCSV() {
    const users = getAllUsers();
    if (users.length === 0) {
        console.log("Tidak ada data user untuk di-export");
        return;
    }
    
    let csv = "Username,Email,Password,Registration Date\n";
    users.forEach(user => {
        csv += `"${user.username}","${user.email}","${user.password}","${user.registrationDate}"\n`;
    });
    
    const blob = new Blob([csv], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "users_data.csv";
    a.click();
    window.URL.revokeObjectURL(url);
}

// Fungsi untuk mengecek apakah user sudah login di session ini
function isUserLoggedIn() {
    return sessionStorage.getItem("currentUser") !== null;
}

// Fungsi untuk set user login
function setUserLogin(username) {
    const user = getUserByUsername(username);
    if (user) {
        sessionStorage.setItem("currentUser", JSON.stringify(user));
        return true;
    }
    return false;
}

// Fungsi untuk get user yang sedang login
function getCurrentUser() {
    const user = sessionStorage.getItem("currentUser");
    return user ? JSON.parse(user) : null;
}

// Fungsi untuk logout user
function logoutUser() {
    sessionStorage.removeItem("currentUser");
}
