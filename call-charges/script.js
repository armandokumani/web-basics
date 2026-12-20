let totalCharges = 0;
let callCount = 0;
let calls = [];          // every call: { number, duration, charge }
let finished = false;    // true after shutdown or when a limit is reached

function calculateCharge() {
    if (finished) {
        return;
    }

    const callDuration = parseInt(document.getElementById('callDuration').value);

    if (callDuration > 0) {
        const charge = calculateChargeFunction(callDuration);
        totalCharges += charge;
        callCount++;
        calls.push({ number: callCount, duration: callDuration, charge: charge });

        const output = document.getElementById('output');
        output.innerHTML += `<p>Call ${callCount}: Duration=${callDuration}s, Charge=${charge.toFixed(2)} euros</p>`;

        if (totalCharges >= 10 || callCount >= 100) {
            displayHighChargeCalls();
        }
    } else {
        alert('Please enter a positive number for call duration.');
    }
}

function shutdown() {
    if (!finished) {
        displayHighChargeCalls();
    }
}

// Show the calls that cost 2 euros or more and stop accepting new calls
function displayHighChargeCalls() {
    finished = true;
    const highCalls = calls.filter(call => call.charge >= 2);
    const output = document.getElementById('output');

    let html = `<h2>Calls with a charge of 2 euros or more (${highCalls.length})</h2>`;
    if (highCalls.length === 0) {
        html += '<p>None</p>';
    } else {
        for (const call of highCalls) {
            html += `<p>Call ${call.number}: Duration=${call.duration}s, Charge=${call.charge.toFixed(2)} euros</p>`;
        }
    }
    html += `<p>Total: ${callCount} call(s), ${totalCharges.toFixed(2)} euros</p>`;
    output.innerHTML += html;
}

// Call this function to calculate the charge based on the given rules.
function calculateChargeFunction(callDuration) {
    const fullMinutes = Math.ceil(callDuration / 60);
    let charge = 0;

    if (fullMinutes <= 3) {
        charge = fullMinutes * 0.06;
    } else {
        charge = 3 * 0.06 + (fullMinutes - 3) * 0.04;
    }

    return charge;
}
