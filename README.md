# Credit Card Validator

A small web project that validates credit card numbers using the Luhn algorithm.

## Files

- `index.html` — user interface with input and validate button
- `style.css` — basic styling
- `script.js` — validation logic and result display

## How to use

1. Open `index.html` in a browser.
2. Enter a credit card number in the input field.
3. Click the **Validate** button.
4. The page will show whether the card number is valid or invalid.

## Example numbers

Valid examples:
- `4111 1111 1111 1111`
- `4012 8888 8888 1881`
- `378282246310005`

Invalid example:
- `1234 5678 9012 3456`

## Notes

- Only digits are accepted.
- Spaces are ignored automatically.
- This validator checks only the card number format using the Luhn algorithm, not actual card issuer or account status.
