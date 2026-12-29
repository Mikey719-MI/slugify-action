import slugify, { extractRefName } from './slugify.js'

test('branch with underscores', () => {
  expect(slugify('branch_with_underscores')).toBe('branch-with-underscores')
})

test('branch with periods', () => {
  expect(slugify('branch_with_periods')).toBe('branch-with-periods')
})

test('branch with non-letter at beginning', () => {
  expect(slugify('_branch')).toBe('branch')
})

test('branch with non-letter at end', () => {
  expect(slugify('branch_')).toBe('branch')
})

test('branch with capital letter', () => {
  expect(slugify('Branch')).toBe('branch')
})

test('branch longer than 63 characters', () => {
  expect(slugify('branch-with-name-longer-than-63-characters-xxxxxxxxxx-xxxxxxxxxx-xxxxxxxxxx'))
    .toBe('branch-with-name-longer-than-63-characters-xxxxxxxxxx-xxxxxxxxx')
})

test('branch longer than 63 characters that ends with hyphen', () => {
  expect(slugify('branch-with-name-longer-than-63-characters-xxxxxxxxxx-xxxxxxxxx-xxxxxxxxxx'))
    .toBe('branch-with-name-longer-than-63-characters-xxxxxxxxxx-xxxxxxxxx')
})

test('branch with slashes', () => {
  expect(slugify('feat/JIRA-123')).toBe('feat-jira-123')
})

test('extractRefName strips refs/heads/ prefix and keeps slashes', () => {
  expect(extractRefName('refs/heads/main')).toBe('main')
  expect(extractRefName('refs/heads/feat/JIRA-123')).toBe('feat/JIRA-123')
  expect(extractRefName('refs/heads/releases/v2/hotfix-1')).toBe('releases/v2/hotfix-1')
  expect(slugify(extractRefName('refs/heads/feat/JIRA-123'))).toBe('feat-jira-123')
})

test('extractRefName strips refs/tags/ prefix and keeps slashes', () => {
  expect(extractRefName('refs/tags/v1.0.0')).toBe('v1.0.0')
  expect(extractRefName('refs/tags/release/1.0.0')).toBe('release/1.0.0')
  expect(slugify(extractRefName('refs/tags/release/1.0.0'))).toBe('release-1-0-0')
})

test('extractRefName only strips a leading refs/heads/ or refs/tags/ prefix', () => {
  expect(extractRefName('refs/heads/refs/tags/foo')).toBe('refs/tags/foo')
  expect(extractRefName('feat/JIRA-123')).toBe('feat/JIRA-123')
})
