const crypto = require('crypto');


function generateCode() {
    const bytes = crypto.randomBytes(5); // 5 baidiga üle triljoni erineva koodi, piisab küll
    return bytes.toString("hex");
}

function validateCode(code) {
    const regex = /^[0-9a-f]{10}$/; // Hex-koodis täpselt 10 characteri
    return regex.test(code);
}

module.exports = {generateCode, validateCode};




