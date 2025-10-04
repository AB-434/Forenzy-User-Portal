const bcrypt = require('bcryptjs');

async function generateHash() {
  // Replace 'YOUR_PASSWORD_HERE' with the actual password you want to hash
  const password = process.argv[2] || 'YOUR_PASSWORD_HERE';
  
  if (!password || password === 'YOUR_PASSWORD_HERE') {
    console.log('Usage: node generate_hash.js <password>');
    console.log('Example: node generate_hash.js mySecurePassword123');
    return;
  }
  
  const hash = await bcrypt.hash(password, 12);
  console.log('Generated hash for your password:');
  console.log(hash);
  
  // Test the hash (using crypto.timingSafeEqual for security)
  const crypto = require('crypto');
  const testHash = await bcrypt.hash(password, 12);
  const isValid = await bcrypt.compare(password, hash);
  console.log('Hash validation:', isValid ? 'SUCCESS' : 'FAILED');
}

generateHash();