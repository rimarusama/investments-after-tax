# Investments after tax

A one-page calculator for Indian stocks and mutual funds. Add what you hold and it shows how much profit you actually keep once trading charges, capital gains tax and the fund's expense ratio have taken their share.

**Live:** https://rimarusama.github.io/investments-after-tax/

## What it shows

For every holding:

- **Profit**: sell (or current) value minus what you paid, with the % return
- **Charges**: STT, exchange fee, SEBI fee, stamp duty, GST, DP charge and exit load
- **Tax**: its share of your capital gains tax for that financial year
- **Expense ratio cost**: roughly how much the fund's yearly fee took out of your returns
- **You keep**: profit minus charges and tax
- whether the gain is **short term or long term**, and how long you've held it

For the whole portfolio:

- one bar that splits your profit before costs into **what you keep, tax, charges and expense ratio**
- a **tax table for each financial year**: gains by type, what's left after losses are set off, the rate, cess and total tax
- any **loss left over** to carry forward

## How to use it

1. Tap **Add stock** or **Add mutual fund**.
2. Fill in quantity (or units), buy price (or NAV), current or sell price, and the buy date.
3. Leave the **sell date blank** to see what you'd get if you sold today. Fill it in for a sale you've already made.
4. For funds, add the **expense ratio** and any **exit load** you'd pay.
5. At the top, pick your **income tax slab**. It's only used for debt fund gains and short-term gains on gold or international funds.
6. Change the **brokerage** and **DP charge** if your broker isn't Zerodha.

Your holdings are saved in your own browser (`localStorage`). Nothing is sent anywhere.

The page opens with an **example portfolio of real stocks and funds**: Reliance, HDFC Bank, Infosys, Parag Parikh Flexi Cap, SBI Gold Fund and HDFC Short Term Debt. Their current prices are the 18 Dec 2026 close. Buy prices are worked back from each one's published 6-month, 1-year, 3-year or 5-year return, so they're close to the real price on that date but not exact. The quantities are made up. Replace them with your own.

## Tax rules used (FY 2026-27)

| What you sold | Held | Tax |
| --- | --- | --- |
| Stocks, equity ETFs, equity mutual funds (65%+ Indian equity, incl. ELSS) | 12 months or less | 20% |
| Same | more than 12 months | 12.5% on gains above ₹1.25 lakh a year (the exemption is shared across all your equity sales that year) |
| Debt funds bought on or after 1 Apr 2023 | any | your slab rate |
| Debt funds bought before 1 Apr 2023 | more than 24 months | 12.5% |
| Gold and international fund of funds | more than 24 months | 12.5%, no exemption |
| Same | 24 months or less | your slab rate |

- **4% health and education cess** is added to all tax.
- **Losses:** short-term losses can cut any gain; long-term losses only cut long-term gains. Losses are used where they save the most tax. Anything left over is shown as carry-forward (8 years, if you file your return on time).
- **Financial year** is decided by the sell date (April to March).
- **STT is not deductible** from your gain. Brokerage, exchange and SEBI fees, GST, stamp duty, DP charge and exit load are.

Slab options follow the new regime: 0% up to ₹12 lakh total income (with the rebate), then 15%, 20%, 25% and 30%.

## Charges used

Stocks, delivery (Zerodha's published rates, Dec 2026):

| Charge | Rate |
| --- | --- |
| Brokerage | ₹0 (editable) |
| STT | 0.1% on buy and sell |
| NSE transaction fee | 0.00307% |
| SEBI fee | ₹10 per crore |
| Stamp duty | 0.015% on buy |
| GST | 18% on brokerage + exchange + SEBI fees |
| DP charge | ₹15.34 per stock sold (editable) |

Mutual funds:

| Charge | Rate |
| --- | --- |
| Stamp duty | 0.005% on purchase |
| STT | 0.001% when you redeem an equity fund |
| Exit load | whatever you enter |

## Expense ratio

A fund takes its expense ratio out of the NAV every day, so it's already inside the price you see. The page doesn't charge it a second time. It estimates what it cost you:

```
cost ≈ value ÷ (1 − expense ratio)^years − value
```

"Profit before costs" adds this back, so the bar at the top shows the expense ratio next to tax and charges.

## Not covered

- Intraday and F&O trades
- Shares bought before 1 Feb 2018 (grandfathered cost)
- Sales before 23 July 2024 (older 15% / 10% rates)
- Surcharge (income above ₹50 lakh)
- Dividends, buybacks, NRIs
- Listed gold ETFs: they turn long term after 12 months, but the gold option here uses the 24-month rule for funds of funds

This is an estimate to plan with, not tax advice.

## Files

| File | What it is |
| --- | --- |
| `index.html` | The whole app: HTML, CSS and JavaScript in one file, no build step |
| `test-calc.js` | Checks the tax and charge maths against hand-worked examples |

Run the checks with Node:

```
node test-calc.js
```

The calculation lives between the `// CALC START` and `// CALC END` comments in `index.html`. The test reads it straight from there, so the checks always run against the code the page uses.

## Run it locally

Open `index.html` in any browser. No install needed.
