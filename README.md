# Web Basics

Three small web exercises from my first web programming courses (2023-24), in plain HTML, CSS, JavaScript and PHP.

| Folder | What it is |
|---|---|
| `registration-form/` | A styled registration form (personal details, contact details, password, terms) that posts to `project.php`, which shows a summary of the submitted data. The browser checks that the two passwords match, and the PHP side checks again, escapes every value before showing it, and never prints the password. |
| `call-charges/` | A call charges calculator. The first 3 minutes cost €0.06 per started minute and every further minute €0.04. It keeps every call and, on Shutdown or once the total reaches €10 or 100 calls, lists the calls that cost €2 or more and stops. |
| `vowel-counter/` | Colours the letters of a string (vowels green, consonants red) and counts them. |

## Run

The call charges calculator and the vowel counter run by opening their `index.html` in a browser. The registration form needs PHP for the summary page:

```bash
cd registration-form
php -S localhost:8000
# open http://localhost:8000
```

## Tests

`tests/web_basics.test.js` checks all three in a simulated browser (jsdom): the form structure and password check, the charge rules and the high-charge list, and the vowel and consonant counts.

```bash
npm install
npm test
```

## Author

Armando Kumani, Department of Informatics, University of Piraeus.
