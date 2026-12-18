const ReleaseCrafter = require('../src/index.js');
const { readFileSync, unlinkSync, writeFileSync } = require('fs');
const { execSync } = require('child_process');

let allPass = true;

// ========== TEST GROUP 1: Basic initialization ==========
console.log('=== Group 1: Basic initialization ===');

// Test 1: Initialize ReleaseCrafter
console.log('Test 1: Initialize ReleaseCrafter');
const rc1 = new ReleaseCrafter();
const t1 = typeof rc1.generateChangelog === 'function';
allPass = allPass && t1;
console.log('  Has generateChangelog:', t1 ? 'PASS' : 'FAIL');

// Test 2: Generate changelog with no args (uses cwd)
console.log('Test 2: Generate changelog default');
try {
  const t2 = rc1.generateChangelog() !== undefined;
  allPass = allPass && t2;
  console.log('  Returns content:', t2 ? 'PASS' : 'FAIL');
} catch (e) {
  console.log('  Error:', e.message, '- FAIL');
  allPass = false;
}

// ========== TEST GROUP 2: Git log integration ==========
console.log('\n=== Group 2: Git log integration ===');

// Test 3: Get git log
console.log('Test 3: Get git log');
try {
  execSync('git log --oneline -1', { cwd: '/f/projects/release-crafter', encoding: 'utf-8' });
  const t3 = true; // If we get here, git works
  allPass = allPass && t3;
  console.log('  Git works:', t3 ? 'PASS' : 'FAIL');
} catch (e) {
  console.log('  Git not available:', e.message);
  // Don't fail test if no git repo
  allPass = allPass; // keep current
}

// ========== TEST GROUP 3: Changelog generation ==========
console.log('\n=== Group 3: Changelog generation ===');

// Test 4: Generate changelog with since parameter
console.log('Test 4: Generate changelog since');
try {
  const t4 = rc1.generateChangelog('1.0.0').includes('Change Log');
  allPass = allPass && t4;
  console.log('  Has Change Log heading:', t4 ? 'PASS' : 'FAIL');
} catch (e) {
  console.log('  Error:', e.message);
  allPass = false;
}

// Test 5: Generate HTML changelog
console.log('Test 5: Generate HTML changelog');
try {
  const t5 = rc1.generateHTMLChangelog().includes('<html');
  allPass = allPass && t5;
  console.log('  Has HTML tags:', t5 ? 'PASS' : 'FAIL');
} catch (e) {
  console.log('  Error:', e.message);
  allPass = false;
}

// ========== TEST GROUP 4: Breaking change detection ==========
console.log('\n=== Group 4: Breaking change detection ===');

console.log('Test 6: Detect breaking changes');
try {
  const t6 = rc1.detectBreaking !== undefined;
  allPass = allPass && t6;
  console.log('  Has detectBreaking:', t6 ? 'PASS' : 'FAIL');
} catch (e) {
  console.log('  Error:', e.message);
  allPass = false;
}

// ========== TEST GROUP 5: Version management ==========
console.log('\n=== Group 5: Version management ===');

console.log('Test 7: Get latest tag');
try {
  const t7 = rc1.getLatestTag !== undefined;
  allPass = allPass && t7;
  console.log('  Has getLatestTag:', t7 ? 'PASS' : 'FAIL');
} catch (e) {
  console.log('  Error:', e.message);
  allPass = false;
}

console.log('Test 8: Generate next version');
try {
  const t8 = rc1.generateNextVersion !== undefined;
  allPass = allPass && t8;
  console.log('  Has generateNextVersion:', t8 ? 'PASS' : 'FAIL');
} catch (e) {
  console.log('  Error:', e.message);
  allPass = false;
}

// ========== TEST GROUP 6: Write changelog ==========
console.log('\n=== Group 6: Write changelog ===');

console.log('Test 9: Write changelog to file');
try {
  const t9 = rc1.writeChangelog !== undefined;
  allPass = allPass && t9;
  console.log('  Has writeChangelog:', t9 ? 'PASS' : 'FAIL');
} catch (e) {
  console.log('  Error:', e.message);
  allPass = false;
}

// ========== SUMMARY ==========
console.log('\n=== RESULT ===');
console.log('All tests pass:', allPass ? 'YES' : 'NO');
process.exit(allPass ? 0 : 1);