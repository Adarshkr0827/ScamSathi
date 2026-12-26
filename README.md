# ScamSathi – Privacy-First Scam & Phishing Detector

ScamSathi is a browser-based cybersecurity awareness tool that helps users identify suspicious URLs and scam messages through explainable, rule-based checks.

## Features

- URL risk scanner
- SMS and WhatsApp message scanner
- LOW, MEDIUM, and HIGH risk classification
- Explanation of suspicious indicators
- Safety recommendations
- Dashboard with scan statistics and scan history
- Responsive user interface
- Privacy-first, browser-based analysis

## Technology Stack

- HTML5
- CSS3
- JavaScript
- Git and GitHub

## How to Run

1. Clone this repository:

   `git clone https://github.com/Adarshkr0827/ScamSathi.git`

2. Open the project folder:

   `cd ScamSathi`

3. Start a local server:

   `python3 -m http.server 8000`

4. Open this address in your browser:

   `http://127.0.0.1:8000`

## Privacy and Security

- Scan inputs are analyzed in the browser.
- The application does not require a database or external scanning API.
- Scan history is temporary and is not retained after a page reload.
- Users should avoid sharing real passwords, OTPs, or sensitive personal information.

## Testing

Manual functional testing was performed for URL scanning, message scanning, tab switching, dashboard statistics, scan history, and responsive layout.

Refer to [TESTING-REPORT.md](TESTING-REPORT.md) for test cases and results.

## Security Architecture

Refer to [SECURITY-ARCHITECTURE.md](SECURITY-ARCHITECTURE.md) for the application architecture, data flow, security controls, and limitations.

## Limitations

ScamSathi uses rule-based checks and is intended for awareness and educational purposes. It cannot guarantee detection of every scam or phishing attempt. False positives and false negatives are possible. Always verify suspicious requests through official channels.

## Authorized Use

This project is intended for defensive cybersecurity awareness and educational use.
