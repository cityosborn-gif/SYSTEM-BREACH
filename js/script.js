
(() => {
    const ipAddress = document.getElementById("ipAddress");
    const ipStatus = document.getElementById("ipStatus");

    const username = document.getElementById("username");
    const deviceStatus = document.getElementById("deviceStatus");
    const connectButton = document.getElementById("connectDeviceButton");

    const operatingSystem = document.getElementById("operatingSystem");
    const browserName = document.getElementById("browserName");
    const screenInfo = document.getElementById("screenInfo");

    const animation = document.getElementById("connectionAnimation");
    const animationMessage = document.getElementById("animationMessage");
    const connectionIndicator = document.getElementById("connectionIndicator");

    // Retrieve the public IP address.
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

        } catch {
            ipAddress.textContent = "Unavailable";
            ipStatus.textContent = "Could not retrieve public IP address.";
        }
    }

    // Browser-reported platform information.
    function detectOperatingSystem() {
        const userAgent = navigator.userAgent;

        if (/Windows/i.test(userAgent)) return "Windows";
        if (/Android/i.test(userAgent)) return "Android";
        if (/iPhone|iPad|iPod/i.test(userAgent)) return "iOS";
        if (/Macintosh|Mac OS X/i.test(userAgent)) return "macOS";
        if (/Linux/i.test(userAgent)) return "Linux";

        return "Unknown";
    }

    // Browser name based on available user-agent information.
    function detectBrowser() {
        const ua = navigator.userAgent;

        if (/Edg\//i.test(ua)) return "Microsoft Edge";
        if (/OPR\//i.test(ua)) return "Opera";
        if (/Firefox\//i.test(ua)) return "Mozilla Firefox";
        if (/Chrome\//i.test(ua) && !/Edg\//i.test(ua)) {
            return "Google Chrome";
        }
        if (/Safari\//i.test(ua) && !/Chrome\//i.test(ua)) {
            return "Safari";
        }

        return "Unknown browser";
    }

    function displayBrowserInformation() {
        operatingSystem.textContent = detectOperatingSystem();
        browserName.textContent = detectBrowser();

        screenInfo.textContent =
            `Screen: ${screen.width} × ${screen.height}`;
    }

    // Connect to the visitor's local Python helper.
    async function connectDevice() {
        connectButton.disabled = true;
        connectButton.textContent = "CONNECTING...";

        username.textContent = "Connecting...";
        deviceStatus.textContent = "Contacting local device helper...";

        animation.classList.remove("connected");
        animation.classList.add("scanning");

        animationMessage.textContent = "Establishing local connection...";
        connectionIndicator.textContent = "CONNECTING";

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
                throw new Error("Local helper unavailable");
            }

            const data = await response.json();

            if (!data.device_name) {
                throw new Error("Device name unavailable");
            }

            username.textContent = data.device_name;
            deviceStatus.textContent = "Your device is connected.";

            animation.classList.remove("scanning");
            animation.classList.add("connected");

            animationMessage.textContent =
                `Connected successfully: ${data.device_name}`;

            connectionIndicator.textContent = "CONNECTED";

            connectButton.textContent = "CONNECTED";

        } catch {
            username.textContent = "Not connected";

            deviceStatus.textContent =
                "Connection failed. Check that your local helper is running and that your browser permits the connection.";

            animation.classList.remove("scanning");

            animationMessage.textContent =
                "Unable to establish local connection.";

            connectionIndicator.textContent = "OFFLINE";

            connectButton.disabled = false;
            connectButton.textContent = "TRY AGAIN";
        }
    }

    connectButton.addEventListener("click", connectDevice);

    displayBrowserInformation();
    loadVisitorIP();

})();
