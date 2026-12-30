import assert from 'node:assert/strict'
import { test } from 'node:test'
import slugify from './slugify.js'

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
