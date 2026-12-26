# ScamSathi – Security Architecture

## 1. Project Overview
ScamSathi is a privacy-first, browser-based cybersecurity awareness tool that helps users identify potentially suspicious URLs and SMS/WhatsApp messages.

## 2. Architecture
ScamSathi uses a client-side architecture consisting of:

- Presentation Layer: HTML provides the dashboard, scanner forms and results.
- Styling Layer: CSS provides responsive layouts and visual risk indicators.
- Analysis Layer: JavaScript applies rule-based checks to URLs and messages.
- Result Layer: Displays risk levels, suspicious indicators, recommendations and scan history.

## 3. Data Flow
1. User enters a URL or message in the browser.
2. JavaScript reads the submitted input.
3. Rule-based checks identify suspicious patterns.
4. A risk score determines LOW, MEDIUM or HIGH risk.
5. The dashboard displays the result and safety recommendations.

## 4. Security and Privacy Controls
- Scanning is performed locally in the user's browser.
- No backend database is used.
- No external scanning API is required.
- Raw scan inputs are not intentionally uploaded or stored by the application.
- Scan history exists only in browser memory and is cleared when the page is reloaded.
- The application does not request passwords, OTPs or banking credentials.

## 5. Technology Stack
- HTML
- CSS
- JavaScript
- Git and GitHub

## 6. Risk Classification
The application uses rule-based indicators and a risk score to classify suspicious inputs as LOW, MEDIUM or HIGH risk.

This is an awareness and screening tool, not a guarantee of scam detection. False positives and false negatives are possible.

## 7. Limitations
- It does not use machine learning or threat-intelligence APIs.
- It cannot guarantee that a URL or message is safe.
- New or sophisticated scam techniques may not be detected.
- Users should independently verify suspicious communications before taking action.

## 8. Authorized Use
ScamSathi is designed for defensive security awareness and analysis of URLs and messages supplied by users. It does not perform unauthorized access, exploitation or network attacks.
