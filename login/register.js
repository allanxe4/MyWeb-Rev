// Tunggu hingga DOM siap sebelum menambahkan event listener
function initializeRegisterForm() {
    const registerForm = document.getElementById("registerForm");
    
    if (!registerForm) {
        console.warn("Register form not found");
        return;
    }

    registerForm.addEventListener("submit", async function(e) {
        e.preventDefault();

        const username = document.getElementById("username").value.trim();
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value.trim();
        const confirmPassword = document.getElementById("confirmPassword").value.trim();
        const messageEl = document.getElementById("message");

        // Validasi dasar
        if (!username || !email || !password || !confirmPassword) {
            if (messageEl) {
                messageEl.innerText = "❌ Semua field harus diisi!";
                messageEl.style.display = "block";
                messageEl.style.backgroundColor = "#f8d7da";
                messageEl.style.color = "#721c24";
            }
            return;
        }

        if (password !== confirmPassword) {
            if (messageEl) {
                messageEl.innerText = "❌ Password dan Confirm Password harus sama!";
                messageEl.style.display = "block";
                messageEl.style.backgroundColor = "#f8d7da";
                messageEl.style.color = "#721c24";
            }
            return;
        }

        const res = await fetch("https://herisusanta.my.id/javalogin/api/auth.php", {
            method: "POST",
            headers: {
                "Content-Type": "application/x-www-form-urlencoded"
            },
            body: `action=register&username=${encodeURIComponent(username)}&email=${encodeURIComponent(email)}&password=${encodeURIComponent(password)}`
        });

        const data = await res.json();

        // DEBUG: Tampilkan response dari API
        console.log("=== API RESPONSE ===");
        console.log("Status Code:", res.status);
        console.log("Response Data:", data);
        console.log("====================");

        if (data.status === "success") {
            // Simpan username ke localStorage
            localStorage.setItem("currentUser", username);
            
            // Simpan data ke localStorage jika registrasi berhasil
            let users = JSON.parse(localStorage.getItem("registeredUsers")) || [];
            const userExists = users.some(user => user.username === username);
            if (!userExists) {
                users.push({
                    username: username,
                    email: email,
                    password: password,
                    registrationDate: new Date().toLocaleString()
                });
                localStorage.setItem("registeredUsers", JSON.stringify(users));
            }
            
            if (messageEl) {
                messageEl.innerText = "✅ Registrasi berhasil! Mengarahkan ke halaman utama...";
                messageEl.style.display = "block";
                messageEl.style.backgroundColor = "#d4edda";
                messageEl.style.color = "#155724";
                messageEl.style.border = "1px solid #c3e6cb";
            }
            
            // Redirect ke halaman utama dengan path yang benar
            setTimeout(() => {
                window.location.href = "../index.html";
            }, 1500);
        } else {
            if (messageEl) {
                messageEl.innerText = "❌ " + (data.message || "Gagal registrasi");
                messageEl.style.display = "block";
                messageEl.style.backgroundColor = "#f8d7da";
                messageEl.style.color = "#721c24";
                messageEl.style.border = "1px solid #f5c6cb";
            }
        }
    });
}

// Initialize ketika DOM siap
if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializeRegisterForm);
} else {
    initializeRegisterForm();
}
