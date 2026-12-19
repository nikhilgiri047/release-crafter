'use strict';

// Commit analysis and categorization
function analyzeCommits(commits) {
  const categories = { feat: 0, fix: 0, docs: 0, chore: 0, perf: 0, refactor: 0, test: 0, breaking: 0, other: 0 };
  const authors = new Set();
  const scopes = new Set();
  let breakingCount = 0;
  
  for (const commit of commits) {
    const match = commit.match(/^(\w+)(\(.+\))?(!)?:/);
    if (match) {
      const type = match[1];
      if (match[3]) { breakingCount++; categories.breaking++; }
      if (categories[type] !== undefined) categories[type]++;
      else categories.other++;
      const scopeMatch = commit.match(/\(([^)]+)\)/);
      if (scopeMatch) scopes.add(scopeMatch[1]);
    }
    const authorMatch = commit.match(/<([^>]+)>/);
    if (authorMatch) authors.add(authorMatch[1]);
  }
  
  const total = commits.length;
  return { categories, total, authors: authors.size, scopes: scopes.size, breakingCount, featRatio: total > 0 ? categories.feat / total : 0 };
}

// Version prediction based on commit analysis
function predictVersion(currentVersion, commits) {
  const analysis = analyzeCommits(commits);
  const parts = currentVersion.split('.').map(Number);
  if (analysis.breakingCount > 0) { parts[0]++; parts[1] = 0; parts[2] = 0; }
  else if (analysis.categories.feat > 0) { parts[1]++; parts[2] = 0; }
  else { parts[2]++; }
  return { current: currentVersion, predicted: parts.join('.'), reason: analysis.breakingCount > 0 ? 'breaking changes' : analysis.categories.feat > 0 ? 'new features' : 'bug fixes' };
}

// Changelog quality scoring
function changelogQuality(changelog) {
  let score = 100;
  const issues = [];
  if (!changelog.includes('##')) { score -= 20; issues.push('No section headers'); }
  if (!changelog.match(/\d+\.\d+\.\d+/)) { score -= 10; issues.push('No version number'); }
  if (changelog.length < 100) { score -= 15; issues.push('Too short'); }
  if (!changelog.includes('###') && !changelog.includes('##')) { score -= 10; issues.push('No subsections'); }
  const lines = changelog.split('\n').filter(l => l.startsWith('- ') || l.startsWith('* '));
  if (lines.length < 3) { score -= 10; issues.push('Few change entries'); }
  return { score: Math.max(0, score), issues, entryCount: lines.length };
}

// Contributor impact analysis
function contributorImpact(commits) {
  const impacts = {};
  for (const commit of commits) {
    const authorMatch = commit.match(/<([^>]+)>/);
    const author = authorMatch ? authorMatch[1] : 'unknown';
    if (!impacts[author]) impacts[author] = { commits: 0, features: 0, fixes: 0, breaking: 0 };
    impacts[author].commits++;
    if (/^feat/i.test(commit)) impacts[author].features++;
    if (/^fix/i.test(commit)) impacts[author].fixes++;
    if (/!:/i.test(commit)) impacts[author].breaking++;
  }
  return Object.entries(impacts).map(([author, data]) => ({ author, ...data, impact: data.features * 3 + data.fixes * 2 + data.breaking * 5 + data.commits })).sort((a, b) => b.impact - a.impact);
}

// Release frequency analysis
function releaseFrequency(releases) {
  if (releases.length < 2) return { frequency: 'unknown', avgDays: 0 };
  const dates = releases.map(r => new Date(r.date)).sort((a, b) => a - b);
  const gaps = [];
  for (let i = 1; i < dates.length; i++) {
    gaps.push((dates[i] - dates[i-1]) / (1000 * 60 * 60 * 24));
  }
  const avgDays = gaps.reduce((a, b) => a + b, 0) / gaps.length;
  const frequency = avgDays < 7 ? 'daily' : avgDays < 14 ? 'weekly' : avgDays < 31 ? 'monthly' : avgDays < 91 ? 'quarterly' : 'infrequent';
  return { frequency, avgDays: Math.round(avgDays), minDays: Math.round(Math.min(...gaps)), maxDays: Math.round(Math.max(...gaps)) };
}

// Semantic versioning validator
function validateSemver(version) {
  const match = version.match(/^(\d+)\.(\d+)\.(\d+)(?:-([\w.]+))?(?:\+([\w.]+))?$/);
  if (!match) return { valid: false, message: 'Invalid semver format' };
  const [, major, minor, patch, prerelease, build] = match;
  const issues = [];
  if (parseInt(major) === 0 && parseInt(minor) === 0 && parseInt(patch) === 0 && !prerelease) issues.push('Initial development version should use 0.x.x');
  if (prerelease && !/^(alpha|beta|rc|dev)/i.test(prerelease)) issues.push('Prerelease should start with alpha/beta/rc/dev');
  return { valid: true, major: parseInt(major), minor: parseInt(minor), patch: parseInt(patch), prerelease, build, issues };
}

module.exports = { analyzeCommits, predictVersion, changelogQuality, contributorImpact, releaseFrequency, validateSemver };