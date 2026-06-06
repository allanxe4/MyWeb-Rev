// Tunggu hingga DOM siap sebelum menambahkan event listener
function initializeLoginForm() {
    const loginForm = document.getElementById("loginForm");
    
    if (!loginForm) {
        console.warn("Login form not found");
        return;
    }

    loginForm.addEventListener("submit", async function(e) {
        e.preventDefault();

        const username = document.getElementById("username").value.trim();
        const password = document.getElementById("password").value.trim();
        const alertBox = document.getElementById("alertBox");

        if (!username || !password) {
            if (alertBox) {
                alertBox.innerText = "❌ Username dan Password harus diisi!";
                alertBox.style.backgroundColor = "#f8d7da";
                alertBox.style.color = "#721c24";
                alertBox.style.display = "block";
            }
            return;
        }

        const res = await fetch("https://herisusanta.my.id/javalogin/api/auth.php", {
            method: "POST",
            headers: {
                "Content-Type": "application/x-www-form-urlencoded"
            },
            body: `action=login&username=${encodeURIComponent(username)}&password=${encodeURIComponent(password)}`
        });

        const data = await res.json();

        // DEBUG: Tampilkan response dari API
        console.log("=== LOGIN API RESPONSE ===");
        console.log("Status Code:", res.status);
        console.log("Response Data:", data);
        console.log("========================");

        if (data.status === "success") {
            // Simpan username ke localStorage dengan key 'currentUser'
            localStorage.setItem("currentUser", username);
            localStorage.setItem("loginTimestamp", new Date().toISOString());
            if (alertBox) {
                alertBox.innerText = "✅ Login berhasil! Mengarahkan ke halaman utama...";
                alertBox.style.backgroundColor = "#d4edda";
                alertBox.style.color = "#155724";
                alertBox.style.display = "block";
            }
            setTimeout(() => {
                window.location.href = "../index.html";
            }, 1500);
        } else {
            // Jika API gagal, coba verifikasi dengan data lokal
            const loginResult = verifyLogin(username, password);
            if (loginResult.success) {
                // Simpan username ke localStorage dengan key 'currentUser'
                localStorage.setItem("currentUser", username);
                localStorage.setItem("loginTimestamp", new Date().toISOString());
                setUserLogin(username);
                if (alertBox) {
                    alertBox.innerText = "✅ Login berhasil dengan akun lokal!";
                    alertBox.style.backgroundColor = "#d4edda";
                    alertBox.style.color = "#155724";
                    alertBox.style.display = "block";
                }
                
                setTimeout(() => {
                    window.location.href = "../index.html";
                }, 1500);
            } else {
                if (alertBox) {
                    alertBox.innerText = "❌ Username atau Password salah, silahkan coba lagi";
                    alertBox.style.backgroundColor = "#f8d7da";
                    alertBox.style.color = "#721c24";
                    alertBox.style.display = "block";

                    setTimeout(() => {
                        alertBox.style.display = "none";
                    }, 3000);
                }
            }
        }
    });
}

// Initialize ketika DOM siap
if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializeLoginForm);
} else {
    initializeLoginForm();
}
