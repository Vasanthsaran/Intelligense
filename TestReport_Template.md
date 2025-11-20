# Test Report - Intelligent Registration System

**Student:** Your Name
**Date:** YYYY-MM-DD

## Test Summary
- Tests executed: 4 (Landing, Negative, Positive, Logic)
- Environment: Chrome XX, ChromeDriver XX, Java 11, Maven

## Steps & Evidence
1. Landing page
   - Action: Opened URL
   - Evidence: landing.png
   - Result: PASS

2. Negative scenario (missing last name)
   - Action: Fill except last name and submit
   - Evidence: negative-error.png
   - Result: PASS (error shown)

3. Positive scenario (complete)
   - Action: Fill all fields & submit
   - Evidence: positive-success.png
   - Result: PASS (success message shown)

4. Form logic
   - Action: Change country/state -> city updates; wrong confirm password
   - Evidence: logic.png, wrong-confirm.png
   - Result: PASS

## Logs
- Selenium console logs: attach file
- TestNG report: attach

## Screen Recording
- Drive link: <paste link>

## Observations & Suggestions
- UI is responsive and validations are clear.
- Password strength UI can be improved with colors.
