// Tests the three web-basics apps in jsdom.
const fs = require('fs');
const path = require('path');
const { JSDOM } = require('jsdom');
const root = process.argv[2] || path.join(__dirname, '..');
let failures = 0;
const check = (ok, msg) => { console.log((ok ? 'PASS ' : 'FAIL ') + msg); if (!ok) failures++; };
const load = (rel, scripts = []) => {
  let html = fs.readFileSync(path.join(root, rel), 'utf8');
  const dom = new JSDOM(html, { runScripts: 'dangerously' });
  for (const s of scripts) dom.window.eval(fs.readFileSync(path.join(root, s), 'utf8'));
  return dom.window;
};

// 1. Registration form
{
  const w = load('registration-form/index.html');
  const d = w.document;
  const form = d.getElementById('registrationForm');
  check(form.getAttribute('action') === 'project.php' && form.method === 'post', 'form posts to project.php');
  const names = ['title', 'firstName', 'lastName', 'dob', 'country', 'maritalStatus', 'email', 'city', 'address', 'zip', 'tel', 'password', 'confirmPassword'];
  const missing = names.filter(n => !form.querySelector(`[name="${n}"]`));
  check(missing.length === 0, 'all fields are inside the form' + (missing.length ? ' (missing: ' + missing.join(',') + ')' : ''));
  check(form.contains(d.getElementById('termsCheckbox')), 'terms checkbox is inside the form');
  check([...form.querySelectorAll('button[type=submit]')].length === 1, 'exactly one submit button, inside the form');
  d.getElementById('password').value = 'abc12345';
  d.getElementById('confirmPassword').value = 'different';
  const ev = new w.Event('submit', { cancelable: true });
  form.dispatchEvent(ev);
  check(ev.defaultPrevented && /do not match/.test(d.getElementById('passwordMatchError').textContent), 'mismatched passwords block submission');
  d.getElementById('confirmPassword').value = 'abc12345';
  const ev2 = new w.Event('submit', { cancelable: true });
  form.dispatchEvent(ev2);
  check(!ev2.defaultPrevented, 'matching passwords allow submission');
}

// 2. Call charges
{
  const html = fs.readFileSync(path.join(root, 'call-charges/index.html'), 'utf8').replace('<script src="script.js"></script>', '');
  const dom = new JSDOM(html, { runScripts: 'outside-only' });
  const w = dom.window; w.alert = () => {};
  w.eval(fs.readFileSync(path.join(root, 'call-charges/script.js'), 'utf8'));
  const cases = [[1, 0.06], [60, 0.06], [61, 0.12], [180, 0.18], [181, 0.22], [2940, 2.02]];
  for (const [s, want] of cases) check(Math.abs(w.calculateChargeFunction(s) - want) < 1e-9, `charge for ${s}s is ${want}`);
  const d = w.document, input = d.getElementById('callDuration');
  for (const s of [120, 2940, 30]) { input.value = String(s); w.calculateCharge(); }
  w.shutdown();
  const out = d.getElementById('output').textContent;
  check(/2 euros or more \(1\)/.test(out) && /Call 2: Duration=2940s/.test(out.split('2 euros or more')[1]), 'shutdown lists only the 2-euro call');
  input.value = '60'; w.calculateCharge();
  check(!/Call 4/.test(d.getElementById('output').textContent), 'no new calls after shutdown');
  // limit of 10 euros
  const dom2 = new JSDOM(html, { runScripts: 'outside-only' }); const w2 = dom2.window; w2.alert = () => {};
  w2.eval(fs.readFileSync(path.join(root, 'call-charges/script.js'), 'utf8'));
  for (let i = 0; i < 6; i++) { w2.document.getElementById('callDuration').value = '2940'; w2.calculateCharge(); }
  check(/2 euros or more \(5\)/.test(w2.document.getElementById('output').textContent), 'reaching 10 euros shows the high-charge list automatically');
}

// 3. Vowel counter
{
  const w = load('vowel-counter/index.html');
  const d = w.document;
  d.getElementById('inputString').value = 'Hello World 42 <b>x</b>';
  w.processString();
  check(d.getElementById('counts').textContent === 'Vowels: 3, Consonants: 10', 'counts: ' + d.getElementById('counts').textContent);
  check(d.querySelector('#result b') === null, 'typed HTML is shown as text, not rendered');
  const spans = [...d.querySelectorAll('#result span')];
  check(spans.find(s => s.textContent.trim() === 'e').style.color === 'green' && spans.find(s => s.textContent.trim() === 'h').style.color === 'red', 'vowels green, consonants red');
}
console.log(failures ? `\n${failures} FAILED` : '\nALL PASSED');
process.exit(failures ? 1 : 0);
