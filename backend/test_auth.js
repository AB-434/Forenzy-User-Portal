const bcrypt = require('bcryptjs');

async function testPasswordHashing() {
  console.log('Testing Password Hashing & Verification...\n');
  
  const testPasswords = ['password123', 'mySecurePass!', 'test@123', 'admin'];
  
  for (const password of testPasswords) {
    console.log(`Testing password: "${password}"`);
    
    // Hash the password
    const hash = await bcrypt.hash(password, 12);
    console.log(`Generated hash: ${hash}`);
    
    // IMPORTANT: bcrypt is ONE-WAY - Cannot unhash/decrypt
    console.log('⚠️  NOTE: bcrypt hashes CANNOT be unhashed/decrypted (this is by design for security)');
    console.log('⚠️  The only way to verify is using bcrypt.compare()');
    
    // Verify the password (this is "unhashing" - comparing original with hash)
    const isValid = await bcrypt.compare(password, hash);
    console.log(`✅ Password verification: ${isValid ? 'SUCCESS' : 'FAILED'}`);
    
    // Test with wrong password
    const wrongPassword = password + 'wrong';
    const isWrong = await bcrypt.compare(wrongPassword, hash);
    console.log(`❌ Wrong password test: ${isWrong ? 'FAILED (should be false)' : 'SUCCESS (correctly rejected)'}`);
    
    // Show that hash is different each time (due to salt)
    const hash2 = await bcrypt.hash(password, 12);
    console.log(`🔄 Same password, different hash: ${hash !== hash2 ? 'YES (due to random salt)' : 'NO'}`);
    console.log(`   Second hash: ${hash2}`);
    
    // Both hashes should still verify the same password
    const verify2 = await bcrypt.compare(password, hash2);
    console.log(`✅ Second hash verification: ${verify2 ? 'SUCCESS' : 'FAILED'}`);
    
    console.log('---');
  }
  
  console.log('\n🔐 SECURITY SUMMARY:');
  console.log('• bcrypt is a ONE-WAY hashing function');
  console.log('• Passwords CANNOT be "unhashed" or decrypted');
  console.log('• Each hash includes a random salt, so same password = different hash');
  console.log('• Verification is done by hashing input and comparing with stored hash');
  console.log('• This protects user passwords even if database is compromised');
}

testPasswordHashing().catch(console.error);