const ReleaseCrafter = require('../src/index.js').ReleaseCrafter;
const library = require('../src/index.js').library;
const { readFileSync, writeFileSync, unlinkSync } = require('fs');

let allPass = true;

console.log('=== ReleaseCrafter Test Suite ===\n');

function test(name, fn) {
  try {
    fn();
    console.log('  ✅ ' + name);
  } catch (e) {
    console.log('  ❌ ' + name + ': ' + e.message);
    allPass = false;
  }
}

// ========== BASIC INITIALIZATION ==========
console.log('--- Basic Initialization ---');

test('ReleaseCrafter is a constructor', () => {
  if (typeof ReleaseCrafter !== 'function') throw new Error('Not a function');
});

test('Can instantiate ReleaseCrafter', () => {
  const rc = new ReleaseCrafter();
  if (!rc || typeof rc.generateChangelog !== 'function') throw new Error('Missing methods');
});

test('Can initialize with options', () => {
  const rc = new ReleaseCrafter({ gitDir: '/f/projects/release-crafter', template: 'default' });
  if (rc.gitDir !== '/f/projects/release-crafter') throw new Error('gitDir not set');
  if (rc.template !== 'default') throw new Error('template not set');
});

test('library object exists', () => {
  if (typeof library !== 'object') throw new Error('library not an object');
  if (typeof library.generateChangelog !== 'function') throw new Error('generateChangelog not in library');
});

// ========== CHANGELOG GENERATION ==========
console.log('\n--- Changelog Generation ---');

test('generateChangelog exists', () => {
  const rc = new ReleaseCrafter();
  if (typeof rc.generateChangelog !== 'function') throw new Error('Missing generateChangelog');
});

test('generateChangelog returns string', () => {
  const rc = new ReleaseCrafter();
  const result = rc.generateChangelog();
  if (typeof result !== 'string') throw new Error('Not a string');
});

test('generateChangelog has Change Log heading', () => {
  const rc = new ReleaseCrafter();
  const result = rc.generateChangelog();
  if (!result.includes('Change Log')) throw new Error('Missing Change Log heading');
});

test('generateHTMLChangelog exists', () => {
  const rc = new ReleaseCrafter();
  if (typeof rc.generateHTMLChangelog !== 'function') throw new Error('Missing generateHTMLChangelog');
});

test('generateJSONChangelog exists', () => {
  const rc = new ReleaseCrafter();
  if (typeof rc.generateJSONChangelog !== 'function') throw new Error('Missing generateJSONChangelog');
});

test('generateYAMLChangelog exists', () => {
  const rc = new ReleaseCrafter();
  if (typeof rc.generateYAMLChangelog !== 'function') throw new Error('Missing generateYAMLChangelog');
});

test('generateXMLChangelog exists', () => {
  const rc = new ReleaseCrafter();
  if (typeof rc.generateXMLChangelog !== 'function') throw new Error('Missing generateXMLChangelog');
});

// ========== VERSION MANAGEMENT ==========
console.log('\n--- Version Management ---');

test('getLatestTag exists', () => {
  const rc = new ReleaseCrafter();
  if (typeof rc.getLatestTag !== 'function') throw new Error('Missing getLatestTag');
});

test('generateNextVersion exists', () => {
  const rc = new ReleaseCrafter();
  if (typeof rc.generateNextVersion !== 'function') throw new Error('Missing generateNextVersion');
});

test('generateNextVersion major', () => {
  const rc = new ReleaseCrafter();
  const result = rc.generateNextVersion('1.2.3', 'major');
  if (result !== '2.0.0') throw new Error('Major version wrong: ' + result);
});

test('generateNextVersion minor', () => {
  const rc = new ReleaseCrafter();
  const result = rc.generateNextVersion('1.2.3', 'minor');
  if (result !== '1.3.0') throw new Error('Minor version wrong: ' + result);
});

test('generateNextVersion patch', () => {
  const rc = new ReleaseCrafter();
  const result = rc.generateNextVersion('1.2.3', 'patch');
  if (result !== '1.2.4') throw new Error('Patch version wrong: ' + result);
});

// ========== WRITE CHANGELOG ==========
console.log('\n--- Write Changelog ---');

test('writeChangelog exists', () => {
  const rc = new ReleaseCrafter();
  if (typeof rc.writeChangelog !== 'function') throw new Error('Missing writeChangelog');
});

test('writeChangelog HTML format', () => {
  const rc = new ReleaseCrafter();
  rc.writeChangelog('1.0.0', 'test.html', 'html');
  const content = readFileSync('test.html', 'utf-8');
  if (!content.includes('<html')) throw new Error('Missing HTML tags');
  unlinkSync('test.html');
});

test('writeChangelog JSON format', () => {
  const rc = new ReleaseCrafter();
  rc.writeChangelog('1.0.0', 'test.json', 'json');
  const content = readFileSync('test.json', 'utf-8');
  if (!content.includes('version')) throw new Error('Missing version in JSON');
  unlinkSync('test.json');
});

// ========== APPEND ==========
console.log('\n--- Append Changelog ---');

test('appendChangelog exists', () => {
  const rc = new ReleaseCrafter();
  if (typeof rc.appendChangelog !== 'function') throw new Error('Missing appendChangelog');
});

// ========== COMMIT ANALYSIS ==========
console.log('\n--- Commit Analysis ---');

test('getGitTags exists', () => {
  const rc = new ReleaseCrafter();
  if (typeof rc.getGitTags !== 'function') throw new Error('Missing getGitTags');
});

test('searchCommits exists', () => {
  const rc = new ReleaseCrafter();
  if (typeof rc.searchCommits !== 'function') throw new Error('Missing searchCommits');
});

test('getCommitStats exists', () => {
  const rc = new ReleaseCrafter();
  if (typeof rc.getCommitStats !== 'function') throw new Error('Missing getCommitStats');
});

// ========== RELEASE OPERATIONS ==========
console.log('\n--- Release Operations ---');

test('getReleaseNotes exists', () => {
  const rc = new ReleaseCrafter();
  if (typeof rc.getReleaseNotes !== 'function') throw new Error('Missing getReleaseNotes');
});

test('generateReleaseSummary exists', () => {
  const rc = new ReleaseCrafter();
  if (typeof rc.generateReleaseSummary !== 'function') throw new Error('Missing generateReleaseSummary');
});

test('validateChangelog exists', () => {
  const rc = new ReleaseCrafter();
  if (typeof rc.validateChangelog !== 'function') throw new Error('Missing validateChangelog');
});

// ========== CLI ==========
console.log('\n--- CLI ---');

test('library.generateChangelog exists', () => {
  if (typeof library.generateChangelog !== 'function') throw new Error('Missing library.generateChangelog');
});

test('library.generateHTMLChangelog exists', () => {
  if (typeof library.generateHTMLChangelog !== 'function') throw new Error('Missing library.generateHTMLChangelog');
});

// ========== SUMMARY ==========
console.log('\n=== RESULT ===');
console.log('All tests pass:', allPass ? 'YES' : 'NO');
process.exit(allPass ? 0 : 1);