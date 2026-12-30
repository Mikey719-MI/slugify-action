import assert from 'node:assert/strict'
import { test } from 'node:test'
import slugify, { extractRefName } from './slugify.js'

test('branch with underscores', () => {
  assert.equal(slugify('branch_with_underscores'), 'branch-with-underscores')
})

test('branch with periods', () => {
  assert.equal(slugify('branch_with_periods'), 'branch-with-periods')
})

test('branch with non-letter at beginning', () => {
  assert.equal(slugify('_branch'), 'branch')
})

test('branch with non-letter at end', () => {
  assert.equal(slugify('branch_'), 'branch')
})

test('branch with capital letter', () => {
  assert.equal(slugify('Branch'), 'branch')
})

test('branch longer than 63 characters', () => {
  assert.equal(
    slugify('branch-with-name-longer-than-63-characters-xxxxxxxxxx-xxxxxxxxxx-xxxxxxxxxx'),
    'branch-with-name-longer-than-63-characters-xxxxxxxxxx-xxxxxxxxx',
  )
})

test('branch longer than 63 characters that ends with hyphen', () => {
  assert.equal(
    slugify('branch-with-name-longer-than-63-characters-xxxxxxxxxx-xxxxxxxxx-xxxxxxxxxx'),
    'branch-with-name-longer-than-63-characters-xxxxxxxxxx-xxxxxxxxx',
  )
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
