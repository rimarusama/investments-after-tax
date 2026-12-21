# Investments after tax

A one-page calculator for Indian stocks and mutual funds. Add your holdings and it shows, for each one and in total:

- profit, trading charges (STT, exchange, SEBI, stamp duty, GST, DP, exit load)
- capital gains tax: 20% short term, 12.5% long term above the ₹1.25 lakh yearly exemption, slab rate for debt funds, 4% cess, loss set-off
- roughly how much the expense ratio took out of a fund's NAV
- what you actually keep

Rules are those in force for FY 2026-27. It's an estimate to plan with, not tax advice.

Open `index.html` in a browser, or use the GitHub Pages link. Holdings are saved in your browser only.

`node test-calc.js` checks the tax maths against hand-worked examples.
