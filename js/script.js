
(() => {
    const ipAddress = document.getElementById("ipAddress");
    const ipStatus = document.getElementById("ipStatus");
    const username = document.getElementById("username");
    const deviceStatus = document.getElementById("deviceStatus");
    const connectButton = document.getElementById("connectDeviceButton");

    // Display the visitor's public IP address.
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

            ipAddress.textContent = data.ip || "Unavailable";
            ipStatus.textContent = data.ip
                ? "Public IP address detected"
                : "Could not retrieve IP address.";

        } catch {
            ipAddress.textContent = "Unavailable";
            ipStatus.textContent = "Could not retrieve public IP address.";
        }
    }

    // Request the device name only after the visitor clicks.
    async function connectDevice() {
        connectButton.disabled = true;
        connectButton.textContent = "CONNECTING...";
        deviceStatus.textContent = "Waiting for local helper permission...";

        try {
            const response = await fetch(
                "http://127.0.0.1:8765/device-name",
                {
                    method: "GET",
                    mode: "cors",
                    credentials: "omit",
                    cache: "no-store"
                }
            );

            if (!response.ok) {
                throw new Error("The helper rejected the request.");
            }

            const data = await response.json();

            if (!data.device_name) {
                throw new Error("No device name was returned.");
            }

            username.textContent = data.device_name;
            deviceStatus.textContent = "Your device is connected.";

            connectButton.textContent = "CONNECTED";

        } catch (error) {
            username.textContent = "Not connected";
            deviceStatus.textContent =
                "Connection failed. Start the helper and allow local network access in your browser.";

            connectButton.disabled = false;
            connectButton.textContent = "TRY AGAIN";
        }
    }

    connectButton.addEventListener("click", connectDevice);

    loadVisitorIP();
})();
