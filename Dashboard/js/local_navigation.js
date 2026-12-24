(() => {
    const routes = {
        1: "../Request for Pharmacist Registration/index.html",
        2: "../Request for Renewal/index.html",
        3: "../3. Request for Transfer of Pharmacist from other Council to UPPC/index.html",
        4: "../4. Standing Certificate/index.html",
        5: "../5. Request for Issuance of Duplicate CertificateLicense/index.html",
        6: "service.html?service=noc",
        7: "service.html?service=qualification",
        8: "service.html?service=name-address"
    };

    document.querySelectorAll(".intentbtn").forEach((card) => {
        const text = card.textContent || "";
        const match = text.match(/^\s*(\d+)\./);
        if (!match) return;

        const number = Number(match[1]);
        const nestedLink = card.querySelector("a");
        if (nestedLink) {
            while (nestedLink.firstChild) {
                card.insertBefore(nestedLink.firstChild, nestedLink);
            }
            nestedLink.remove();
        }

        card.removeAttribute("onclick");
        card.setAttribute("href", routes[number]);
    });

    document.querySelectorAll('a[href="/online/Dashboard/Dashboard"], a[href="./index.html"]').forEach((link) => {
        link.setAttribute("href", "./index.html");
    });

    document.querySelectorAll('a[href="/online/"], a[href="#"]').forEach((link) => {
        if (link.closest(".logoutbutton")) {
            link.setAttribute("href", "../login/index.html");
        }
    });
})();
