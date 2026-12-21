// Self-check for the calc in profit-after-tax/index.html against hand-worked numbers.
const fs=require('fs'),assert=require('assert');
const src=fs.readFileSync(__dirname+'/index.html','utf8');
const code=src.slice(src.indexOf('// CALC START'),src.indexOf('// CALC END'));
const {calc}=new Function(code+';return {calc}')();
const o={slab:.3,brk:0,dp:15.34,today:new Date(2026,11,21)};
const near=(a,b,m)=>assert(Math.abs(a-b)<0.01,`${m}: got ${a}, want ${b}`);

// 1. Stock, long term, small gain: charges hand-worked, gain under ₹1.25L so no tax
let r=calc([{type:'stock',qty:100,buy:1000,sell:1500,bd:'2024-12-01',sd:'2026-12-01'}],o).rs[0];
const chg=250+7.675+0.25+15+0.18*(7.675+0.25)+15.34; // STT, NSE, SEBI, stamp, GST, DP
near(r.chg,chg,'stock charges');
near(r.gain,50000-(chg-250),'gain excludes STT deduction');
near(r.tax,0,'LTCG under exemption');
assert.equal(r.k,'ltE');

// 2. Same stock held exactly 12 months is still short term: 20% + 4% cess
r=calc([{type:'stock',qty:100,buy:1000,sell:1500,bd:'2025-12-01',sd:'2026-12-01'}],o).rs[0];
assert.equal(r.k,'stE');
near(r.tax,(50000-(chg-250))*.2*1.04,'STCG');

// 3. Equity fund LTCG above exemption
r=calc([{type:'eqmf',qty:1000,buy:100,sell:400,bd:'2023-01-01',sd:'2026-12-01'}],o).rs[0];
near(r.gain,300000-5,'mf gain (stamp deducted, STT not)');
near(r.tax,(299995-125000)*.125*1.04,'LTCG above 1.25L');

// 4. Short-term loss on a fund cuts long-term equity gain (no slab gains present)
let c=calc([{type:'eqmf',qty:1000,buy:100,sell:400,bd:'2023-01-01',sd:'2026-12-01'},
            {type:'eqmf',qty:1000,buy:100,sell:50,bd:'2026-06-01',sd:'2026-12-01'}],o);
near(c.fys[2026].net.ltE,299995-50005,'loss set off'); // 50,000 loss + ₹5 stamp duty
near(c.rs[1].tax,0,'loss row pays no tax');

// 5. Debt fund bought after Apr 2023: slab regardless of holding
r=calc([{type:'debt',qty:1000,buy:10,sell:20,bd:'2023-05-01',sd:'2026-12-01'}],o).rs[0];
assert.equal(r.k,'slab');
near(r.tax,(10000-0.5)*.3*1.04,'debt at slab');

// 6. Long-term loss cannot touch short-term gain → carried forward
c=calc([{type:'stock',qty:100,buy:1000,sell:900,bd:'2023-01-01',sd:'2026-12-01'},
        {type:'debt',qty:1000,buy:10,sell:20,bd:'2023-05-01',sd:'2026-12-01'}],o);
assert(c.fys[2026].cf>10000,'LT loss carried forward');
near(c.rs[1].tax,(10000-0.5)*.3*1.04,'slab gain untouched by LT loss');

// 7. Expense ratio cost: 1% over exactly 10 years on ₹1L ending value ≈ ₹10,573
r=calc([{type:'eqmf',qty:1000,buy:50,sell:100,er:1,bd:'2016-12-01',sd:'2026-12-01'}],o).rs[0];
assert(Math.abs(r.erCost-10573)<30,'er cost '+r.erCost);

// 8. FY split: sale in March counts in previous FY
c=calc([{type:'stock',qty:1,buy:1,sell:2,bd:'2020-01-01',sd:'2026-03-31'}],o);
assert(c.fys[2025],'March sale in FY 2025-26');
console.log('all checks pass');
