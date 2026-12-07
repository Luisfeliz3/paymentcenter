// Fixed fictional values for repeatable Studio assertions. Money is in cents.
export const studioAccounts = [
  { email: 'jordan@example.com', name: 'Jordan Taylor', portfolioId: 'account:jordan',
    passwordEnv: 'JORDAN_DEMO_PASSWORD', defaultPassword: 'JordanDemo!2026' },
  { email: 'empty@example.com', name: 'Alex Morgan', portfolioId: 'account:empty',
    passwordEnv: 'EMPTY_DEMO_PASSWORD', defaultPassword: 'EmptyDemo!2026' },
];

export function studioPortfolios() {
  const purchase = { id: '11111111-1111-4111-8111-111111111111', reference: 'txn-demo-001',
    merchant: 'Union Market', category: 'Groceries', amount: 8420, date: '2026-11-12', status: 'Posted' };
  const pending = { id: '22222222-2222-4222-8222-222222222222', reference: 'txn-demo-002',
    merchant: 'Morning Bell Coffee', category: 'Dining', amount: 1995, date: '2026-12-03', status: 'Pending' };
  const refund = { id: '33333333-3333-4333-8333-333333333333', reference: 'txn-demo-003',
    merchant: 'Sunday Supply refund', category: 'Refund', amount: -2500, date: '2026-11-18', status: 'Posted' };
  const payment = { id: '44444444-4444-4444-8444-444444444444', reference: 'pay-demo-001',
    merchant: 'Online payment', category: 'Payment', amount: -3370, date: '2026-11-20', status: 'Posted' };
  const card = (key, name, last4) => ({
    key, name, last4, status: 'Active', limit: 500000, balance: 0, points: 0,
    transactions: [], statements: [], scheduledPayments: [],
    frozen: false, autopay: false, alerts: true, disputes: [], redemptions: [],
  });
  const everyday = card('everyday', 'Everyday Rewards', '2048');
  Object.assign(everyday, {
    balance: 42550, points: 12000,
    transactions: [pending, payment, refund, purchase],
    statements: [
      { id: 'stmt-demo-2026-11', from: '2026-11-01', through: '2026-11-30',
        due: '2026-12-25', previous: 40000, balance: 42550, minimum: 3500,
        rows: [payment, refund, purchase] },
      { id: 'stmt-demo-2026-10', from: '2026-10-01', through: '2026-10-31',
        due: '2026-11-25', previous: 40000, balance: 40000, minimum: 3500, rows: [] },
    ],
    scheduledPayments: [
      { id: '55555555-5555-4555-8555-555555555555', reference: 'pay-demo-002',
        amount: 5000, date: '2026-12-15', status: 'Scheduled' },
    ],
  });
  return [
    { _id: 'account:jordan', name: 'Jordan Taylor', fixtureVersion: 'studio-v1',
      cards: { everyday, travel: card('travel', 'Travel Rewards', '7316') } },
    { _id: 'account:empty', name: 'Alex Morgan', fixtureVersion: 'studio-v1',
      cards: { everyday: card('everyday', 'Everyday Rewards', '8800') } },
  ];
}
