
(() => {
    const ipAddress = document.getElementById("ipAddress");
    const ipStatus = document.getElementById("ipStatus");
    const username = document.getElementById("username");

    // Every visitor is assigned the Guest username.
    username.textContent = "Guest";

    async function loadVisitorIP() {
        try {
            ipStatus.textContent = "Retrieving public IP address...";

            const response = await fetch(
                "https://api64.ipify.org?format=json"
            );

            if (!response.ok) {
                throw new Error("IP lookup failed");
            }

            const data = await response.json();

            if (!data.ip) {
                throw new Error("No IP address returned");
            }

            ipAddress.textContent = data.ip;
            ipStatus.textContent = "Public IP address detected";

        } catch (error) {
            ipAddress.textContent = "Unavailable";
            ipStatus.textContent =
                "Could not retrieve IP. Check your internet connection.";
        }
    }

    loadVisitorIP();
})();