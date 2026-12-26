(() => {
    const DEMO_MOBILE = "9410023146";
    const DEMO_PASSWORD = "qwertyuiop123";
    const form = document.getElementById("FrmLogin");
    const mobileInput = document.getElementById("txtMobileNo");
    const passwordInput = document.getElementById("txtPassword");
    const captchaInput = document.getElementById("txtCaptcha");
    const captchaImage = document.getElementById("imgCaptcha");

    if (!form || !mobileInput || !passwordInput || !captchaInput || !captchaImage) return;

    let captchaAnswer = "";

    const generateCaptcha = () => {
        const firstNumber = Math.floor(Math.random() * 8) + 2;
        const secondNumber = Math.floor(Math.random() * 8) + 1;
        captchaAnswer = String(firstNumber + secondNumber);

        const challenge = `<svg xmlns="http://www.w3.org/2000/svg" width="190" height="64" viewBox="0 0 190 64"><rect width="190" height="64" rx="6" fill="#eef3f5"/><path d="M18 49 L172 14 M28 12 L164 51" stroke="#c5d2d7" stroke-width="2"/><text x="95" y="43" text-anchor="middle" font-family="Segoe UI,Arial" font-size="27" font-weight="700" fill="#2f5d72">${firstNumber} + ${secondNumber} = ?</text></svg>`;
        captchaImage.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(challenge)}`;
        captchaInput.value = "";
    };

    window.refreshLocalCaptcha = generateCaptcha;
    generateCaptcha();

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

        if (captchaInput.value.trim() !== captchaAnswer) {
            alert("The captcha answer is incorrect. Please try again.");
            captchaInput.focus();
            generateCaptcha();
            return;
        }

        try {
            sessionStorage.setItem("uppcDemoLoggedIn", "true");
            sessionStorage.setItem("uppcDemoMobile", mobile);
        } catch (error) {
            // Storage can be unavailable for local files or restricted browser sessions.
        }

        window.location.assign(new URL("../Dashboard/index.html", window.location.href).href);
    });

})();
