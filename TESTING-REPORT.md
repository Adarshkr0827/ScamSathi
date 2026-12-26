# ScamSathi – Testing Report

## 1. Testing Overview
ScamSathi was tested to verify URL scanning, message scanning, risk classification, dashboard updates, tab switching and responsive layout.

## 2. Test Cases

| Test ID | Test Description | Test Input / Action | Expected Result | Observed Result | Status |
|---|---|---|---|---|---|
| TC-01 | URL scanner | http://192.168.1.1/verify-account | Detect HTTP and IP address indicators | Medium risk displayed with both indicators | PASS |
| TC-02 | Message scanner | Urgent bank account message requesting OTP and promising a reward | Detect urgency, credential request and account threat | High risk displayed with relevant indicators | PASS |
| TC-03 | Scanner tab switching | Switch between URL Scanner and Message Scanner | Previous input and result should clear | Input and result cleared | PASS |
| TC-04 | Dashboard counters | Perform URL and message scans | Dashboard statistics should update | Counters updated correctly | PASS |
| TC-05 | Scan history | Perform scans | Scan entries should appear in history | Entries displayed correctly | PASS |
| TC-06 | Responsive layout | Reduce browser width | Dashboard should adapt to smaller screens | Responsive layout displayed correctly | PASS |

## 3. Security and Privacy Observations
- Scanning logic runs in the browser.
- No backend database is configured.
- Scan history is temporary and does not persist after page reload.
- The application does not intentionally upload raw scan inputs.

## 4. Testing Conclusion
All six listed functional test cases passed during manual testing.

ScamSathi provides rule-based scam awareness screening. It is not a guarantee that every malicious URL or message will be detected. False positives and false negatives are possible.

## 5. Testing Scope
Testing was limited to the listed manual functional checks and the local browser environment. This report does not claim a comprehensive penetration test or independent security audit.
