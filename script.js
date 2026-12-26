let scanMode = "url";

const urlTab = document.getElementById("urlTab");
const messageTab = document.getElementById("messageTab");
const userInput = document.getElementById("userInput");
const inputLabel = document.getElementById("inputLabel");
const scanButton = document.getElementById("scanButton");
const result = document.getElementById("result");

const stats = {
    total: 0,
    low: 0,
    medium: 0,
    high: 0
};

const history = [];

function switchMode(mode) {
    scanMode = mode;
    userInput.value = "";
    result.style.display = "none";

    const isUrl = mode === "url";

    urlTab.classList.toggle("active", isUrl);
    messageTab.classList.toggle("active", !isUrl);

    inputLabel.textContent = isUrl
        ? "Paste a suspicious website link"
        : "Paste a suspicious SMS or WhatsApp message";

    userInput.placeholder = isUrl
        ? "https://example.com"
        : "Paste a suspicious SMS or WhatsApp message here...";

    scanButton.textContent = isUrl ? "Scan URL  →" : "Scan Message  →";

    result.style.display = "none";
}

urlTab.addEventListener("click", () => switchMode("url"));
messageTab.addEventListener("click", () => switchMode("message"));

scanButton.addEventListener("click", () => {
    const input = userInput.value.trim();

    if (!input) {
        showResult("Please enter something to scan.", null, []);
        return;
    }

    const indicators = [];
    let score = 0;

    if (scanMode === "url") {
        let parsed;

        try {
            parsed = new URL(input);

            if (!["http:", "https:"].includes(parsed.protocol)) {
                throw new Error("Invalid protocol");
            }
        } catch {
            showResult("Please enter a valid URL including https:// or http://.", null, []);
            return;
        }

        if (parsed.protocol !== "https:") {
            indicators.push("Website does not use HTTPS encryption.");
            score += 1;
        }

        if (parsed.username || parsed.password) {
            indicators.push("URL contains unusual login credentials.");
            score += 3;
        }

        if (/^(\d{1,3}\.){3}\d{1,3}$/.test(parsed.hostname)) {
            indicators.push("Website uses an IP address instead of a domain name.");
            score += 2;
        }

        if (parsed.hostname.includes("xn--")) {
            indicators.push("Domain uses encoded characters that may imitate another website.");
            score += 2;
        }

        if (input.length > 150) {
            indicators.push("URL is unusually long.");
            score += 1;
        }

        if (/(bit\.ly|tinyurl\.com|t\.co|is\.gd|cutt\.ly)$/i.test(parsed.hostname)) {
            indicators.push("URL uses a known link-shortening service, hiding the final destination.");
            score += 2;
        }

        if (/(login|verify|update|secure|account|banking)/i.test(parsed.hostname)) {
            indicators.push("Domain contains words commonly used in account-related lures.");
            score += 1;
        }

    } else {
        const text = input.toLowerCase();

        const checks = [
            {
                pattern: /urgent|immediately|act now|account blocked|suspended/,
                message: "Uses urgent or threatening language.",
                points: 2
            },
            {
                pattern: /won|winner|prize|lottery|free gift|claim reward/,
                message: "Promises a prize, reward, or free gift.",
                points: 2
            },
            {
                pattern: /otp|password|pin|cvv|bank details|card details/,
                message: "Requests sensitive credentials or financial information.",
                points: 3
            },
            {
                pattern: /pay now|send money|payment required|transfer money/,
                message: "Pressures the recipient to make a payment.",
                points: 2
            },
            {
                pattern: /https?:\/\//,
                message: "Contains a web link that should be checked before opening.",
                points: 1
            },
            {
                pattern: /verify your account|kyc update|account will be closed/,
                message: "Uses account verification or closure threats.",
                points: 2
            }
        ];

        checks.forEach(check => {
            if (check.pattern.test(text)) {
                indicators.push(check.message);
                score += check.points;
            }
        });
    }

    const level = score >= 5 ? "HIGH" : score >= 2 ? "MEDIUM" : "LOW";

    showResult("Risk level: " + level, level.toLowerCase(), indicators);
    updateDashboard(level.toLowerCase());
});

function showResult(heading, level, indicators) {
    result.replaceChildren();
    result.style.display = "block";

    const title = document.createElement("h3");
    title.textContent = heading;
    result.appendChild(title);

    if (level) {
        const badge = document.createElement("span");
        badge.className = "risk-pill " + level;
        badge.textContent = level.toUpperCase() + " RISK";
        result.appendChild(badge);
    }

    if (indicators.length > 0) {
        const list = document.createElement("ul");

        indicators.forEach(item => {
            const li = document.createElement("li");
            li.textContent = item;
            list.appendChild(li);
        });

        result.appendChild(list);
    } else {
        const message = document.createElement("p");
        message.textContent = level
            ? "No obvious warning signs were detected by these basic checks."
            : "Please check your input and try again.";
        result.appendChild(message);
    }

    if (level) {
        const advice = document.createElement("p");
        advice.textContent =
            "Safety tip: Never share OTPs, passwords, PINs, or banking details. Verify the sender and website independently.";
        result.appendChild(advice);
    }

    const colors = {
        low: "#20d6a0",
        medium: "#ffbd59",
        high: "#ff657d"
    };

    result.style.borderColor = colors[level] || "#293d5b";
}

function updateDashboard(level) {
    stats.total++;
    stats[level]++;

    document.getElementById("totalScans").textContent = stats.total;
    document.getElementById("lowScans").textContent = stats.low;
    document.getElementById("mediumScans").textContent = stats.medium;
    document.getElementById("highScans").textContent = stats.high;

    history.unshift({
        type: scanMode === "url" ? "URL Scan" : "Message Scan",
        description: scanMode === "url" ? "Website URL analyzed" : "Message analyzed",
        level: level.toUpperCase(),
        time: new Date().toLocaleTimeString()
    });

    if (history.length > 8) {
        history.pop();
    }

    renderHistory();
    updateIntelligence();
}

function renderHistory() {
    const body = document.getElementById("historyBody");
    body.replaceChildren();

    history.forEach(item => {
        const row = document.createElement("tr");

        const typeCell = document.createElement("td");
        typeCell.textContent = item.type;

        const descriptionCell = document.createElement("td");
        descriptionCell.textContent = item.description;

        const riskCell = document.createElement("td");
        const badge = document.createElement("span");
        badge.className = "risk-pill " + item.level.toLowerCase();
        badge.textContent = item.level;
        riskCell.appendChild(badge);

        const timeCell = document.createElement("td");
        timeCell.textContent = item.time;

        row.append(typeCell, descriptionCell, riskCell, timeCell);
        body.appendChild(row);
    });
}

function updateIntelligence() {
    const total = stats.total;

    const lowPercent = Math.round((stats.low / total) * 100);
    const mediumPercent = Math.round((stats.medium / total) * 100);
    const highPercent = Math.round((stats.high / total) * 100);

    const riskIndex = Math.round(
        (stats.low * 15 + stats.medium * 50 + stats.high * 85) / total
    );

    document.getElementById("riskPercent").textContent = riskIndex + "%";
    document.getElementById("lowPercent").textContent = lowPercent + "%";
    document.getElementById("mediumPercent").textContent = mediumPercent + "%";
    document.getElementById("highPercent").textContent = highPercent + "%";

    const summary = document.getElementById("riskSummary");

    if (stats.high > 0) {
        summary.textContent = "High-risk indicators found. Review suspicious results carefully.";
    } else if (stats.medium > 0) {
        summary.textContent = "Some scans need extra attention. Verify links and senders independently.";
    } else {
        summary.textContent = "No high-risk indicators in this session. Stay alert while browsing.";
    }
}

document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => {
        document.querySelectorAll(".nav-link").forEach(item => {
            item.classList.remove("active");
        });

        link.classList.add("active");
    });
});
