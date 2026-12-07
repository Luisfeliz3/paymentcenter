import { test } from 'node:test';
import assert from 'node:assert/strict';
import { studioPortfolios } from './fixtures/studio-portfolios.js';

test('Studio baseline is deterministic, reconciled, and independent between calls', () => {
  const first = studioPortfolios();
  assert.deepEqual(first, studioPortfolios());
  const card = first[0].cards.everyday;
  assert.equal(card.balance, 42550);
  assert.equal(card.statements[0].minimum, 3500);
  assert.equal(card.limit - card.balance - 1995, 455455);
  for (const statement of card.statements) {
    assert.equal(statement.previous + statement.rows.reduce((sum, tx) => sum + tx.amount, 0), statement.balance);
    assert(statement.rows.every(tx => tx.status === 'Posted' && tx.date >= statement.from && tx.date <= statement.through));
  }
  assert.equal(card.transactions.filter(tx => tx.status === 'Pending').length, 1);
  assert.deepEqual(card.transactions.filter(tx => tx.category === 'Refund').map(tx => tx.amount), [-2500]);
  assert.equal(card.scheduledPayments[0].amount, 5000);
  assert(!card.transactions.some(tx => tx.id === card.scheduledPayments[0].id));
  card.transactions[0].amount = 1;
  assert.equal(studioPortfolios()[0].cards.everyday.transactions[0].amount, 1995);
});

test('Empty Studio account has an active card without any activity or statements', () => {
  const empty = studioPortfolios()[1];
  assert.equal(empty.name, 'Alex Morgan');
  assert.deepEqual(Object.keys(empty.cards), ['everyday']);
  const card = empty.cards.everyday;
  assert.equal(card.status, 'Active');
  assert.equal(card.balance, 0);
  for (const field of ['transactions', 'statements', 'scheduledPayments', 'disputes', 'redemptions']) {
    assert.deepEqual(card[field], []);
  }
});
