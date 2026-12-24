(() => {
    const DEMO_MOBILE = "9214685330";
    const DEMO_PASSWORD = "qwertyuiop123";
    const form = document.getElementById("FrmLogin");
    const mobileInput = document.getElementById("txtMobileNo");
    const passwordInput = document.getElementById("txtPassword");

    if (!form || !mobileInput || !passwordInput) return;

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        const mobile = mobileInput.value.trim();
        const password = passwordInput.value;

        if (mobile !== DEMO_MOBILE) {
            alert("Please enter the provided mobile number.");
            mobileInput.focus();
            return;
        }

        if (password !== DEMO_PASSWORD) {
            alert("Please enter the provided password.");
            passwordInput.focus();
            return;
        }

        sessionStorage.setItem("uppcDemoLoggedIn", "true");
        sessionStorage.setItem("uppcDemoMobile", mobile);
        window.location.href = "../Dashboard/index.html";
    });

    const passwordToggle = document.querySelector(".toggle-password");
    if (passwordToggle) {
        passwordToggle.addEventListener("click", () => {
            const isPassword = passwordInput.type === "password";
            passwordInput.type = isPassword ? "text" : "password";
            passwordToggle.classList.toggle("fa-eye", !isPassword);
            passwordToggle.classList.toggle("fa-eye-slash", isPassword);
        });
    }
})();
