# Payment Center

A React, Express, Node.js, and MongoDB demo of a cardholder portal. Jordan signs in with jordan@example.com and the demo password JordanDemo!2026. His persistent MongoDB account contains two cards, 38 activity entries per card, and three reconciled statement periods per card. Sessions expire after eight hours and logout revokes the session in MongoDB. Set JORDAN_DEMO_PASSWORD in the server environment to replace the default demo password. The login screen displays the default credentials for demonstration.

## Run locally

1. Use Node.js 22 and start MongoDB locally on port 27017, or set `MONGODB_URI` in a root `.env` file to point to a MongoDB database. The default database is `payment_center`.
2. Run `npm run build` to install dependencies and build the React client.
3. Run `npm run start:prod` and open http://localhost:3001. For client development use `npm run start:dev`.

## Demo workflows

- Switch between two cards and see independent balances, activity, statements, and rewards.
- Make a simulated payment from the demo funding account. The balance and transaction history update together. Retrying a payment with the same request ID does not post another payment.
- Filter and search activity, view transaction details, and submit disputes for posted purchases.
- Review statement snapshots and download a statement's activity as CSV.
- Redeem rewards and view redemption history.
- Save card freeze, AutoPay, and alert preferences. The demo does not schedule payments, deliver alerts, or communicate with a card issuer.

Production hosting needs Node.js 22, the `MONGODB_URI` environment variable, a build command of `npm run build`, and a start command of `npm run start:prod`. The build never seeds or resets an existing database. Demo portfolios use the separate `paymentCenterDemoV3` collection.


## Authentication

Open /login and sign in to reach /dashboard. Anonymous API requests return 401. POST /api/auth/login accepts email and password, GET /api/auth/me returns the signed-in user, and POST /api/auth/logout revokes the session. Passwords are hashed with salted scrypt. MongoDB stores hashes of opaque session tokens. Existing browser demo portfolios remain in their original collection. Jordan uses a separate stable account record.

Run the focused authentication regression check with node --test auth.test.js. Existing Playwright tests must sign in before accessing the portfolio or making account changes. Tests that change Jordan’s account share his data and should run sequentially or use separate test accounts.
 /Volumes/lefty/mongodb/bin/mongod \
  --dbpath /Volumes/lefty/leftyDevelopment/paymentcenter-mongo-data \
  --bind_ip 127.0.0.1 \
  --port 27017
## Playwright Studio demo scenarios

Start the app and local MongoDB with `npm run devmode`. In a second Terminal,
run `npm run seed:studio` from this repository. This explicitly resets only
`account:jordan` and `account:empty` and upserts their two demo users in the
configured database. It overwrites payments, disputes, preferences and other
changes on those two portfolios. Other portfolios are preserved. Run the same
command to restore the baseline before or after a mutating test. Reload the app
after a reset. Ordinary server restarts preserve the stored seed.

| Account | Default demo password | Baseline |
| --- | --- | --- |
| jordan@example.com | JordanDemo!2026 | Two cards. Everyday balance $425.50, minimum $35.00, due Dec 25, 2026. |
| empty@example.com | EmptyDemo!2026 | Alex Morgan, one active card with zero balance and no activity, payments or statements. |

`JORDAN_DEMO_PASSWORD` and `EMPTY_DEMO_PASSWORD` override the seed passwords.
Use the same Jordan override when starting the server and running the seed.
The seed honors `MONGODB_URI`, defaulting to the local `payment_center` database.

Studio's read-only discovery can visit /dashboard, /activity, /payments and
/statements after signing in. GET /api/portfolio returns `cards` as an object,
with integer USD cents. Jordan has `cards.everyday` and `cards.travel`.
The empty account has only `cards.everyday`.

[fixtures/studio-scenarios.json](fixtures/studio-scenarios.json) is a versioned
scenario catalog for Studio development. Each scenario identifies the account,
page/API location, record and expected values. It is an application fixture
contract. An automatic Studio importer for this catalog has not been added.

Transactions have stable UUID IDs for the existing dispute/payment APIs and
human-readable references such as `txn-demo-002`. Activity rows expose those
references through `data-testid`, and the transaction dialog displays them.
Activity is newest-first. The existing search and status filters can be checked
against the catalog. There is no interactive sort control.

Completed payments are posted Payment transactions. The payment-history view
maps them to Completed and combines them with `scheduledPayments` (an optional
array for older portfolios). The $50.00 scheduled record is a fixed demo entry
for Dec 15, 2026. It does not change balances and has no execution worker.
Failed payments and creation/cancellation of scheduled payments are unsupported.

Run `npm run test:studio` and `node --test auth.test.js` for fixture and
account-isolation regression checks. Run read-only scenarios first. The catalog
also specifies a separate $25.00 payment test with explicit before/after values
and a seed reset afterward.
