/* ============================================================================
   OPTIONS MASTERCLASS — script.js
   - Course data (9 modules, 36 lessons)
   - Navigation, rendering, progress tracking
   - Theme, toasts, modals
   - Quizzes, Risk Calculator, Decision Matrix
   - P&L Diagram Builder, Greeks Visualizer
   - Full mock trading simulator
   ============================================================================ */

/* ---------------------------------------------------------------------------
   1. COURSE DATA
   Each lesson: { id, title, subtitle, tag, body (HTML), checklist, quiz? }
   --------------------------------------------------------------------------- */

const COURSE = [

/* ===========================================================================
   MODULE 0 — FOUNDATIONS (Indispensable Knowledge)
   =========================================================================== */
{
  id: 'm0', title: 'Foundations', icon: '🎯', subtitle: 'Indispensable Knowledge',
  lessons: [

    {
      id: 'L01', title: 'What is an Option?', tag: 'foundations',
      subtitle: 'Rights vs obligations, calls vs puts, the foundational contract',
      body: `
<p class="lead">An option is a binding derivative contract granting the <strong>buyer</strong> the right — but not the obligation — to transact in 100 shares of an underlying asset at a pre-agreed <strong>strike price</strong>, on or before a pre-agreed <strong>expiration date</strong>. For that right, the buyer pays a <strong>premium</strong>. The seller (writer) receives the premium and assumes the corresponding obligation.</p>

<div class="callout info">
  <div class="callout-title">📞 The Two Flavors</div>
  <p><strong>Call option</strong> — the right to <em>buy</em> 100 shares at the strike. You buy a call when you are <strong>bullish</strong> (expect price up).</p>
  <p><strong>Put option</strong> — the right to <em>sell</em> 100 shares at the strike. You buy a put when you are <strong>bearish</strong> (expect price down) or want to insure a long position.</p>
</div>

<h3 class="block-title">The Asymmetry That Defines Options</h3>
<p>Unlike stocks — where a $1 move is a $1 P&L per share — options are <strong>non-linear</strong>. Their price is a function of underlying price, time, volatility, and rates. This non-linearity is what creates leverage, convexity, and the entire institutional discipline of "Greeks management."</p>

<div class="stats-grid">
  <div class="stat-card"><div class="stat-label">Contract multiplier</div><div class="stat-value">100 shares</div></div>
  <div class="stat-card"><div class="stat-label">Premium quote</div><div class="stat-value">Per-share $</div></div>
  <div class="stat-card"><div class="stat-label">1 contract @ $1.50</div><div class="stat-value">$150 debit</div></div>
  <div class="stat-card"><div class="stat-label">Exercise style (US)</div><div class="stat-value">American</div></div>
</div>

<h3 class="block-title">Buyer vs Seller — Who Has What</h3>
<table class="data">
  <thead><tr><th>Role</th><th>Right / Obligation</th><th>Pays / Receives</th><th>Max Loss</th><th>Max Gain</th></tr></thead>
  <tbody>
    <tr><td><strong>Call Buyer</strong></td><td>Right to buy</td><td>Pays premium</td><td class="neg">Premium</td><td class="pos">Unlimited</td></tr>
    <tr><td><strong>Call Seller</strong></td><td>Obligation to sell</td><td>Receives premium</td><td class="neg">Unlimited</td><td class="pos">Premium</td></tr>
    <tr><td><strong>Put Buyer</strong></td><td>Right to sell</td><td>Pays premium</td><td class="neg">Premium</td><td class="pos">Strike − Premium</td></tr>
    <tr><td><strong>Put Seller</strong></td><td>Obligation to buy</td><td>Receives premium</td><td class="neg">Strike − Premium</td><td class="pos">Premium</td></tr>
  </tbody>
</table>

<div class="callout pro">
  <div class="callout-title">🏛️ Institutional Insight</div>
  <p>Every option trade is fundamentally a <strong>volatility trade</strong>. Direction is the visible part; volatility is the engine. The professional reframes every trade as: "What am I paying (or being paid) for what implied volatility, over what time horizon, with what convexity?" Once you internalize this, retail "directional guessing" becomes obviously primitive.</p>
</div>

<h3 class="block-title">Why Trade Options at All?</h3>
<ul>
  <li><strong>Risk Management</strong> — hedge individual positions or entire portfolios with less capital than liquidating requires.</li>
  <li><strong>Yield Enhancement</strong> — covered calls and cash-secured puts generate income on holdings or cash positions.</li>
  <li><strong>Leverage</strong> — control 100 shares for the cost of one premium, freeing capital and creating convex exposure.</li>
  <li><strong>Customization</strong> — options give you "options": combine legs to express precise directional, volatility, and time views that stocks alone cannot.</li>
</ul>

<div class="callout danger">
  <div class="callout-title">⚠ The Trade-Off</div>
  <p>Options are <strong>decaying, finite-life instruments</strong>. Time works against buyers (Theta), and leverage cuts both ways — a 50% adverse move in the underlying can wipe out 100% of an option's value. There is no "buy and hold" in options.</p>
</div>
`,
      checklist: [
        'Define "call" and "put" out loud without notes',
        'Identify the four roles (call/put × buyer/seller) and their max loss',
        'Explain why options are non-linear while stocks are linear',
        'State the contract multiplier (100 shares) and exercise style (American)'
      ]
    },

    {
      id: 'L02', title: 'Contract Anatomy & Specifications', tag: 'foundations',
      subtitle: 'Option symbol structure, strike, expiration, multiplier, settlement',
      body: `
<p class="lead">A U.S. listed option's symbol encodes five pieces of information: the underlying, the expiration date, the call/put type, and the strike price. Reading the symbol fluently is the first literacy test of an options trader.</p>

<h3 class="block-title">Anatomy of an OCC Symbol</h3>
<div class="formula">SPY  22  01  21  C  208
 │   │  │   │   │   │
 │   │  │   │   │   └── Strike price ($208)
 │   │  │   │   └────── Type: C = Call, P = Put
 │   │  │   └────────── Day of expiration (21st)
 │   │  └────────────── Month of expiration (January)
 │   └───────────────── Year (2022)
 └───────────────────── Underlying ticker (SPY)</div>

<p class="example"><div class="example-label">Plain-English read</div><strong>"SPY Jan 21, 2022 Call 208"</strong> — the holder has the right to buy 100 shares of SPY at $208 per share at any time until January 21, 2022.</p>

<h3 class="block-title">Contract Specifications</h3>
<table class="data">
  <thead><tr><th>Spec</th><th>Standard</th><th>Notes</th></tr></thead>
  <tbody>
    <tr><td>Multiplier</td><td class="mono">100 shares</td><td>Index options (SPX) typically $100 cash multiplier</td></tr>
    <tr><td>Premium quote</td><td class="mono">Per share ($)</td><td>$1.50 quote = $150 total contract cost</td></tr>
    <tr><td>Expiration</td><td class="mono">Friday close</td><td>Standard monthly: 3rd Friday. Weeklys, quarterlies, dailies exist.</td></tr>
    <tr><td>Strike increments</td><td class="mono">$2.50 / $5 / $10</td><td>$2.50 below $25, $5 for $25–$200, $10 above $200 (varies by underlying)</td></tr>
    <tr><td>Settlement</td><td class="mono">Physical / Cash</td><td>Equities = physical delivery. Index (SPX, NDX) = cash settlement.</td></tr>
    <tr><td>Exercise style</td><td class="mono">American / European</td><td>US equities = American (anytime). Most indexes = European (expiration only).</td></tr>
  </tbody>
</table>

<div class="callout warning">
  <div class="callout-title">🪙 Adjusted Options</div>
  <p>Corporate actions (stock splits, special dividends, mergers) trigger <strong>adjusted options</strong> — the strike price and share count change to preserve notional value. <em>Example:</em> a 3-for-2 split converts a 100-share × $75 call into a 150-share × $50 call. Always check the OCC memo or option chain for adjusted terms.</p>
</div>

<h3 class="block-title">Expiration Cycle Conventions</h3>
<ul>
  <li><strong>Monthly</strong> — Third Friday of the month (most liquid).</li>
  <li><strong>Weeklys</strong> — Friday expirations every week (growing liquidity; ideal for short-volatility income).</li>
  <li><strong>Quarterlies</strong> — Last business day of quarter (used by institutions for quarterly hedges).</li>
  <li><strong>LEAPS</strong> — Long-Term Equity Anticipation Securities, expirations &gt; 1 year out (substitute for long stock).</li>
  <li><strong>Dailies / 0DTE</strong> — Zero days to expiration. Highest Gamma risk, fastest Theta decay.</li>
</ul>

<div class="callout pro">
  <div class="callout-title">🏛️ Institutional Insight</div>
  <p>Professionals do not trade "tickers" — they trade <strong>specific strike-expiration pairs</strong> chosen to express a precise exposure. The strike pinpoints the Delta (probability), the expiration pins the Theta, and the combination sets the Vega. Reading the symbol is the table stakes.</p>
</div>
`,
      checklist: [
        'Decode an OCC option symbol into its five components',
        'Identify when an option is European vs American exercise',
        'Explain how a 3-for-2 stock split adjusts an option contract',
        'List the standard monthly, weekly, and LEAPS expiration conventions'
      ]
    },

    {
      id: 'L03', title: 'The Market Ecosystem', tag: 'foundations',
      subtitle: 'Exchanges, OCC clearing, market makers, liquidity, bid-ask',
      body: `
<p class="lead">The U.S. options market is a multi-exchange, central-cleared structure. Trades execute on one of ~15 exchanges but clear through a single counterparty — the OCC — which eliminates counterparty risk via <strong>novation</strong>. Market makers provide continuous two-sided quotes and earn the bid-ask spread.</p>

<h3 class="block-title">The Trading Pipeline</h3>
<ol>
  <li><strong>Order routed</strong> via your broker (Webull, IBKR) to one of ~15 exchanges (CBOE, PHLX, AMEX, ISE, BATS, MIAX, etc.)</li>
  <li><strong>Best execution</strong> — NBBO (National Best Bid/Offer) guarantees the best quoted price across exchanges</li>
  <li><strong>Matched</strong> against a market maker or another customer</li>
  <li><strong>Novated by the OCC</strong> — OCC becomes buyer to every seller, seller to every buyer; counterparty risk eliminated</li>
  <li><strong>Cleared and settled</strong> — T+1 settlement; collateral managed daily via margin marks</li>
</ol>

<div class="callout info">
  <div class="callout-title">🏛️ The OCC (Options Clearing Corporation)</div>
  <p>The OCC is the world's largest equity derivatives clearinghouse. Its critical innovation is <strong>novation</strong>: when Alice sells a call to Bob, the OCC steps in between them. Alice now owes the OCC; Bob is owed by the OCC. Neither party faces the other's credit risk. The OCC maintains a mutualized guarantee fund and stress-tests daily.</p>
</div>

<h3 class="block-title">Market Makers — Who Is On The Other Side</h3>
<p>Market makers (Susquehanna, Citadel, IMC, Optiver, Wolverine, etc.) post continuous two-sided quotes. They do <strong>not</strong> take directional bets. Their business model:</p>
<ul>
  <li>Capture the bid-ask spread (e.g., buy at $1.40, sell at $1.50 = $0.10 edge per contract)</li>
  <li>Delta-hedge continuously so net directional exposure ≈ 0</li>
  <li>Earn the spread minus hedging costs and adverse selection</li>
</ul>

<div class="callout pro">
  <div class="callout-title">🏛️ Institutional Insight</div>
  <p>When you trade options, you are <strong>trading against the market maker's delta-hedging flow</strong>. They quote a bid-ask that builds in their hedging cost, the implied volatility surface, and an adverse-selection buffer. The spread is the price you pay for liquidity. Wide spreads signal illiquidity; tight spreads (&lt;$0.05) on highly liquid names (SPY, AAPL) signal institutional-grade conditions.</p>
</div>

<h3 class="block-title">Liquidity — The Trader's First Filter</h3>
<table class="data">
  <thead><tr><th>Metric</th><th>Good</th><th>Caution</th><th>Avoid</th></tr></thead>
  <tbody>
    <tr><td>Bid-ask spread</td><td class="pos">&lt; $0.05</td><td>$0.10 – $0.25</td><td class="neg">&gt; $0.50</td></tr>
    <tr><td>Daily volume</td><td class="pos">&gt; 1,000</td><td>100 – 1,000</td><td class="neg">&lt; 100</td></tr>
    <tr><td>Open interest</td><td class="pos">&gt; 500</td><td>100 – 500</td><td class="neg">&lt; 100</td></tr>
    <tr><td>Underlying ADV</td><td class="pos">&gt; 1M shares</td><td>100K – 1M</td><td class="neg">&lt; 100K</td></tr>
  </tbody>
</table>

<p><strong>Rule of thumb:</strong> trade options only where you can see tight spreads and meaningful open interest. The bid-ask on illiquid options can consume 10–30% of your premium — a hidden tax that wipes out any edge.</p>

<h3 class="block-title">Why Spreads and Open Interest Matter</h3>
<p><strong>Volume</strong> = today's trades. <strong>Open interest</strong> = total live contracts. High open interest signals deep, institutional involvement — your exit will be cleaner because there are real participants to absorb your closing order. Low open interest = trap; you may not be able to close at any reasonable price.</p>
`,
      checklist: [
        'Describe the OCC novation process in one sentence',
        'Identify a liquid option (spread, OI, volume) at a glance',
        'Explain how market makers profit without taking directional risk',
        'List the four liquidity thresholds to filter trade candidates'
      ]
    },

    {
      id: 'L04', title: 'Moneyness, Intrinsic & Extrinsic Value', tag: 'foundations',
      subtitle: 'ITM/ATM/OTM, premium decomposition, time value, in-the-money mechanics',
      body: `
<p class="lead">Every option's premium is the sum of two components: <strong>intrinsic value</strong> (what you'd get if exercised right now) and <strong>extrinsic value</strong> (everything else — time, volatility, rates). Moneyness describes the relationship between the strike and the current underlying price.</p>

<h3 class="block-title">Moneyness for Calls and Puts</h3>
<table class="data">
  <thead><tr><th></th><th>Call</th><th>Put</th></tr></thead>
  <tbody>
    <tr><td><strong>ITM</strong> (In-the-money)</td><td>Stock &gt; Strike</td><td>Stock &lt; Strike</td></tr>
    <tr><td><strong>ATM</strong> (At-the-money)</td><td>Stock ≈ Strike</td><td>Stock ≈ Strike</td></tr>
    <tr><td><strong>OTM</strong> (Out-of-the-money)</td><td>Stock &lt; Strike</td><td>Stock &gt; Strike</td></tr>
  </tbody>
</table>

<h3 class="block-title">Premium Decomposition</h3>
<div class="formula">Premium = Intrinsic Value + Extrinsic Value
         = (Stock − Strike)  [for ITM call]
         + Time Value + Volatility Value + Rate Value</div>

<p class="example"><div class="example-label">Worked example — AAPL Call</div>
AAPL trades at $190. The AAPL $185 call (30 DTE) trades at $8.50.<br>
<strong>Intrinsic value</strong> = $190 − $185 = <strong>$5.00</strong> (what you'd pocket exercising today)<br>
<strong>Extrinsic value</strong> = $8.50 − $5.00 = <strong>$3.50</strong> (the market's price for time + volatility)<br>
At expiration, the extrinsic value goes to zero. Only intrinsic remains.
</p>

<h3 class="block-title">Why Extrinsic Decays to Zero</h3>
<p>Extrinsic value is the market's expectation of how much further the option could move ITM before expiration. As time passes, that expectation shrinks — Theta decay. As implied volatility falls, extrinsic collapses — Vega decay. At expiration, the option is worth exactly max(0, intrinsic) and nothing more.</p>

<div class="callout warning">
  <div class="callout-title">⚠ The Extrinsic Trap</div>
  <p>Buying deep OTM options is buying <strong>pure extrinsic value</strong>. If the stock never reaches the strike, you lose 100% — there is no intrinsic to cushion. The lottery-ticket appeal of "$0.10 OTM calls" is precisely the trap: 90%+ expire worthless, and the implied volatility is typically elevated to price in retail demand.</p>
</div>

<h3 class="block-title">Moneyness and Probability</h3>
<p>Because Delta approximates the probability of expiring ITM:</p>
<ul>
  <li><strong>Deep ITM</strong> (Delta ±0.80+) — high probability but low extrinsic, low convexity</li>
  <li><strong>ATM</strong> (Delta ±0.50) — 50/50 probability, maximum Gamma and Vega</li>
  <li><strong>OTM</strong> (Delta ±0.20–0.30) — low probability, high convexity if it works</li>
  <li><strong>Far OTM</strong> (Delta ±0.05–0.10) — &lt;10% probability; pure convexity bet</li>
</ul>

<div class="callout pro">
  <div class="callout-title">🏛️ Institutional Insight</div>
  <p>Professionals think in <strong>probabilities, not strikes</strong>. Instead of "I'll buy the $200 call," the pro says "I'll buy the 30-Delta call" — that's a 30% probability of expiring ITM. This single mental shift forces you to think statistically and aligns strategy selection with the math of expected value.</p>
</div>

<h3 class="block-title">Intrinsic, Extrinsic, and Time — Summary</h3>
<table class="data">
  <thead><tr><th>Component</th><th>What it is</th><th>Direction</th><th>At Expiration</th></tr></thead>
  <tbody>
    <tr><td>Intrinsic</td><td>Stock − Strike (for ITM)</td><td>Always ≥ 0</td><td>Survives</td></tr>
    <tr><td>Time value</td><td>Extrinsic that decays with time</td><td>Decays (Theta)</td><td>→ 0</td></tr>
    <tr><td>Volatility value</td><td>Extrinsic tied to IV</td><td>Rises/falls with IV (Vega)</td><td>→ 0</td></tr>
    <tr><td>Rate value</td><td>Cost-of-carry effect</td><td>Small but non-zero (Rho)</td><td>→ 0</td></tr>
  </tbody>
</table>
`,
      checklist: [
        'Calculate intrinsic and extrinsic value for any option on the fly',
        'Identify ITM/ATM/OTM for both calls and puts from a single price',
        'Explain why far-OTM options are a negative-EV trade',
        'Translate a strike into a Delta-implied probability'
      ]
    },

    {
      id: 'L05', title: 'Exercise & Assignment Mechanics', tag: 'foundations',
      subtitle: 'Auto-exercise, early exercise risk, dividend-driven assignment, cash settlement',
      body: `
<p class="lead">Exercise is the buyer's act of invoking their right. Assignment is the seller's notification that they must fulfill the obligation. The mechanics differ between American and European styles, and the timing — particularly around dividends — creates the most common assignment traps retail traders fall into.</p>

<h3 class="block-title">Exercise Mechanics — American vs European</h3>
<table class="data">
  <thead><tr><th></th><th>American</th><th>European</th></tr></thead>
  <tbody>
    <tr><td>When exercisable</td><td>Anytime before expiration</td><td>Only at expiration</td></tr>
    <tr><td>Typical underlyings</td><td>US equities (AAPL, TSLA, SPY)</td><td>Index options (SPX, NDX, RUT)</td></tr>
    <tr><td>Settlement</td><td>Physical delivery of shares</td><td>Cash settlement</td></tr>
    <tr><td>Early assignment risk</td><td>Yes</td><td>No</td></tr>
  </tbody>
</table>

<div class="callout info">
  <div class="callout-title">⚙️ Auto-Exercise Rule</div>
  <p>At expiration, the OCC <strong>automatically exercises</strong> any option that is <strong>$0.01 or more in-the-money</strong>. You don't need to instruct your broker — it just happens. If you don't want to be exercised (e.g., you don't want to take delivery of shares), you must <strong>close the position</strong> before expiration.</p>
</div>

<h3 class="block-title">Long Call Exercise</h3>
<p class="example"><div class="example-label">Example 1 — Exercising an XYZ 146 call</div>
You own 1 XYZ Jan 146 call. XYZ is at $150. You exercise.<br>
<strong>You buy</strong> 100 shares of XYZ at $146 = $14,600 total.<br>
<strong>If you owned 10 contracts</strong>: 10 × 100 × $146 = $146,000 to buy 1,000 shares.
</p>

<h3 class="block-title">Short Call Assignment</h3>
<p class="example"><div class="example-label">Example 2 — Assigned on XYZ 146 call</div>
You sold 1 XYZ Jan 146 call (naked or covered). The buyer exercised.<br>
<strong>You must sell</strong> 100 shares of XYZ at $146 → you receive $14,600.<br>
<strong>If you didn't already own the shares</strong>: you must buy them at market ($150) and deliver at $146 → <strong>$400 loss per contract</strong>. This is why naked calls are catastrophic.
</p>

<h3 class="block-title">Long Put Exercise</h3>
<p class="example"><div class="example-label">Example 3 — Exercising an XYZ 146 put</div>
You own 1 XYZ Jan 146 put. XYZ is at $140. You exercise.<br>
<strong>You sell</strong> 100 shares of XYZ at $146 → you receive $14,600 in proceeds (delivering 100 shares you already own or short sell).
</p>

<h3 class="block-title">Short Put Assignment</h3>
<p class="example"><div class="example-label">Example 4 — Assigned on XYZ 146 put</div>
You sold 1 XYZ Jan 146 put. The buyer exercised (XYZ fell below 146).<br>
<strong>You must buy</strong> 100 shares of XYZ at $146 = $14,600 out of pocket (regardless of where XYZ now trades).<br>
<strong>If assigned 10 puts</strong>: 10 × 100 × $146 = $146,000 cash to buy 1,000 shares.
</p>

<div class="callout danger">
  <div class="callout-title">⚠ Dividend-Driven Early Assignment</div>
  <p>A short call is most likely to be exercised early <strong>the day before ex-dividend</strong> if the dividend exceeds the remaining time value of the option. <em>Logic:</em> the call holder would rather exercise today, capture the dividend tomorrow, than hold the option whose value will drop by the dividend amount.</p>
  <p><strong>Defensive rule:</strong> if you're short a call that is ITM or near-ITM going into ex-div, and the dividend &gt; remaining time value, expect assignment. Close the position or roll it the day before ex-div.</p>
</div>

<h3 class="block-title">European-Style Cash Settlement</h3>
<p class="example"><div class="example-label">Example 5 — SPX cash-settled call</div>
You own 1 SPX 4400 call. SPX closes at expiration at 4401.<br>
<strong>Intrinsic</strong> = $1 × $100 multiplier = <strong>$100 cash credited to your account</strong>.<br>
No shares change hands. The multiplier for SPX is $100 per index point.
</p>

<div class="callout warning">
  <div class="callout-title">⚠ The Penny Trap</div>
  <p>Allowing automatic exercise of an option that is barely ITM ($0.01–$0.50) can be a disaster if you don't actually want the underlying position. A long call auto-exercised into 100 shares of a $200 stock ties up $20,000 of buying power. <strong>Always close</strong> options you don't want exercised, even if they're "only" $0.05 ITM at expiration.</p>
</div>

<h3 class="block-title">Three Practical Rules</h3>
<ol>
  <li><strong>American short options can be assigned at any time</strong>, even OTM (rare but possible). Plan for it.</li>
  <li><strong>If you don't want shares, close the option</strong> — don't rely on "it's only $0.05 ITM, who would exercise?"</li>
  <li><strong>Track ex-dividend dates</strong> on stocks where you're short ITM calls — assignment risk spikes 24 hours before.</li>
</ol>
`,
      checklist: [
        'Distinguish American vs European exercise and identify which underlyings use each',
        'Describe the OCC auto-exercise rule ($0.01 ITM threshold)',
        'Explain why short ITM calls get assigned the day before ex-dividend',
        'State the practical defensive rules for managing assignment risk'
      ]
    }

  ]
},

/* ===========================================================================
   MODULE 1 — THE FOUR BASIC STRATEGIES
   =========================================================================== */
{
  id: 'm1', title: 'Four Basic Strategies', icon: '🃏', subtitle: 'The Foundation of All Options',
  lessons: [

    {
      id: 'L06', title: 'Long Call', tag: 'strategy',
      subtitle: 'Buy a call — bullish, capped risk, uncapped reward',
      body: `
<p class="lead">The Long Call is the most fundamental bullish option trade. You pay a premium for the right to buy 100 shares at the strike, on or before expiration. Risk is capped to the premium; reward is theoretically unlimited as the underlying rises.</p>

<div class="greek-pills">
  <span class="greek-pill positive"><span class="symbol">Δ</span> Delta +0 to +1</span>
  <span class="greek-pill positive"><span class="symbol">Γ</span> Gamma +</span>
  <span class="greek-pill negative"><span class="symbol">Θ</span> Theta −</span>
  <span class="greek-pill positive"><span class="symbol">ν</span> Vega +</span>
  <span class="greek-pill positive"><span class="symbol">ρ</span> Rho +</span>
</div>

<h3 class="block-title">Steps to Trade</h3>
<ol>
  <li>Buy the call option (1 contract = 100 shares; $1.00 quote = $100 paid).</li>
  <li><strong>Strike:</strong> ATM or slightly ITM (lower strike) for higher Delta.</li>
  <li><strong>Expiration:</strong> minimum 3 months out — ideally 6+ or LEAPS. Time decay accelerates exponentially in the final month, so avoid holding into that window.</li>
  <li><strong>Stop loss:</strong> use the underlying, not the option. Exit if the stock breaks support.</li>
</ol>

<h3 class="block-title">Risk Profile</h3>
<table class="data">
  <thead><tr><th>Metric</th><th>Value</th></tr></thead>
  <tbody>
    <tr><td>Max Risk</td><td class="neg mono">Premium paid</td></tr>
    <tr><td>Max Reward</td><td class="pos mono">Uncapped</td></tr>
    <tr><td>Breakeven</td><td class="mono">Strike + Premium</td></tr>
    <tr><td>Strategy Type</td><td class="mono">Capital gain</td></tr>
    <tr><td>Proficiency</td><td class="mono">Novice</td></tr>
  </tbody>
</table>

<p class="example"><div class="example-label">Worked Example — ABCD Long Call</div>
ABCD trades at $28.88 on Feb 19, 2004. Buy the Jan 2005 $27.50 strike call for <strong>$4.38</strong>.<br>
<strong>You pay</strong>: $4.38 × 100 = $438<br>
<strong>Max risk</strong>: $438 (100% of cost)<br>
<strong>Max reward</strong>: Unlimited as stock rises<br>
<strong>Breakeven</strong>: $27.50 + $4.38 = <strong>$31.88</strong>
</p>

<h3 class="block-title">Greeks Behavior</h3>
<ul>
  <li><strong>Delta</strong> rises from ~0 to +1 as stock rises; steepest at strike.</li>
  <li><strong>Gamma</strong> peaks at strike (Delta changes fastest there).</li>
  <li><strong>Theta</strong> negative — time decay hurts; accelerates in final 30 days.</li>
  <li><strong>Vega</strong> positive — rising IV helps; falling IV (post-earnings "IV crush") hurts.</li>
  <li><strong>Rho</strong> positive — higher rates help long calls (via put-call parity).</li>
</ul>

<div class="callout warning">
  <div class="callout-title">⚠ The False Economy of Cheap Short-Term Options</div>
  <p>A 1-month $1.00 option looks cheaper than a 12-month $5.00 option. But divide the 12-month price by 12: $0.42/month vs $1.00/month. The longer option is <strong>less than half the cost per unit of time</strong>. Always price options in $/month, not absolute $.</p>
</div>

<h3 class="block-title">Advantages & Disadvantages</h3>
<div class="callout success">
  <div class="callout-title">✓ Advantages</div>
  <p>Cheaper than buying the stock outright · Far greater leverage · Uncapped profit with capped risk · Lower break-even than LEAPS-style stock substitution.</p>
</div>
<div class="callout danger">
  <div class="callout-title">✗ Disadvantages</div>
  <p>Potential 100% loss if strike/expiration poorly chosen · Leverage cuts both ways — adverse moves amplify losses · Time decay erodes value if the thesis is slow to play out.</p>
</div>

<div class="callout pro">
  <div class="callout-title">🏛️ Institutional Insight</div>
  <p>Professionals rarely buy naked calls at high IV. They either (a) buy <strong>deep ITM calls</strong> with low extrinsic value and high Delta (substitute for stock), or (b) construct <strong>bull call spreads</strong> to finance the long leg with a short call. Naked ATM/OTM long calls are a retail trade — high Theta, high Vega risk, and the implied vol is almost always elevated to price in retail demand.</p>
</div>

<h3 class="block-title">When to Use vs Avoid</h3>
<table class="data">
  <thead><tr><th>Use when…</th><th>Avoid when…</th></tr></thead>
  <tbody>
    <tr><td>Strong bullish directional view</td><td>IV Rank &gt; 50 (options expensive)</td></tr>
    <tr><td>IV Rank &lt; 30 (options cheap)</td><td>Earnings within 2 weeks (IV crush risk)</td></tr>
    <tr><td>3+ months to expiration</td><td>&lt; 30 DTE (Theta acceleration)</td></tr>
    <tr><td>You have a defined stop on the underlying</td><td>No clear thesis — pure directional hope</td></tr>
  </tbody>
</table>
`,
      checklist: [
        'Calculate breakeven (strike + premium) for any long call',
        'Compare $/month cost between short-dated and long-dated options',
        'Identify the IV environment where long calls make sense (IV Rank < 30)',
        'List the five Greeks and their signs for a long call'
      ]
    },

    {
      id: 'L07', title: 'Short (Naked) Call', tag: 'strategy',
      subtitle: 'Sell a call — bearish/neutral, capped reward, UNCAPPED risk',
      body: `
<p class="lead">Selling a call <em>without</em> owning the underlying is the single most dangerous trade in options. You receive a premium, but your obligation to deliver 100 shares at the strike creates <strong>theoretically unlimited risk</strong> if the stock rises. Brokers restrict this strategy to advanced-tier accounts for good reason.</p>

<div class="greek-pills">
  <span class="greek-pill negative"><span class="symbol">Δ</span> Delta −1 to 0</span>
  <span class="greek-pill negative"><span class="symbol">Γ</span> Gamma −</span>
  <span class="greek-pill positive"><span class="symbol">Θ</span> Theta +</span>
  <span class="greek-pill negative"><span class="symbol">ν</span> Vega −</span>
  <span class="greek-pill negative"><span class="symbol">ρ</span> Rho −</span>
</div>

<h3 class="block-title">Steps to Trade</h3>
<ol>
  <li>Sell the call option with strike above current stock price (OTM).</li>
  <li><strong>Expiration:</strong> 1 month or less — maximize Theta decay in your favor, minimize time being wrong.</li>
  <li><strong>Stop loss:</strong> if stock rises above your stop, buy the call back immediately.</li>
  <li><strong>Never</strong> sell naked calls into earnings or events with binary outcomes.</li>
</ol>

<h3 class="block-title">Risk Profile</h3>
<table class="data">
  <thead><tr><th>Metric</th><th>Value</th></tr></thead>
  <tbody>
    <tr><td>Max Risk</td><td class="neg mono">UNCAPPED (theoretically unlimited)</td></tr>
    <tr><td>Max Reward</td><td class="pos mono">Premium received</td></tr>
    <tr><td>Breakeven</td><td class="mono">Strike + Premium</td></tr>
    <tr><td>Strategy Type</td><td class="mono">Income</td></tr>
    <tr><td>Proficiency</td><td class="mono">Advanced (with margin approval)</td></tr>
  </tbody>
</table>

<p class="example"><div class="example-label">Worked Example — ABCD Short Call</div>
ABCD trades at $28.20 on Feb 19, 2004. Sell the March 2004 $30.00 strike call for <strong>$0.90</strong>.<br>
<strong>You receive</strong>: $0.90 × 100 = $90<br>
<strong>Max reward</strong>: $90 (if ABCD stays below $30 through expiration)<br>
<strong>Max risk</strong>: Uncapped — if ABCD rises to $50, you must buy at $50 to deliver at $30 = $1,910 loss per contract<br>
<strong>Breakeven</strong>: $30 + $0.90 = <strong>$30.90</strong>
</p>

<h3 class="block-title">Greeks Behavior</h3>
<ul>
  <li><strong>Delta</strong> negative, moves from 0 to −1 as stock rises above strike.</li>
  <li><strong>Gamma</strong> negative — Delta accelerates against you near the strike (the killer).</li>
  <li><strong>Theta</strong> positive — time decay works in your favor.</li>
  <li><strong>Vega</strong> negative — rising IV hurts (your short option becomes more valuable).</li>
  <li><strong>Rho</strong> negative — higher rates hurt short calls.</li>
</ul>

<div class="callout danger">
  <div class="callout-title">⚠ Why This Trade Destroys Accounts</div>
  <p>The naked short call has <strong>negative Gamma and uncapped risk</strong>. As the stock rises, your Delta becomes more negative, requiring you to buy back at ever-higher prices. A short squeeze (TSLA 2020, GME 2021, VW 2008) can produce a 5–10× move that wipes out 100% of your account in a single session — margin call, forced liquidation at the worst price.</p>
</div>

<h3 class="block-title">When (Rarely) It Makes Sense</h3>
<ul>
  <li><strong>As part of a spread</strong> — Bear Call Spread caps the risk by buying a higher-strike call.</li>
  <li><strong>Covered Call</strong> — short call against 100 shares you own; risk is the stock falling, not the call (covered).</li>
  <li><strong>Ratio spreads</strong> — slight naked exposure as part of a defined-risk core.</li>
  <li><strong>NEVER standalone naked</strong> — full stop.</li>
</ul>

<div class="callout pro">
  <div class="callout-title">🏛️ Institutional Insight</div>
  <p>Professionals <strong>never</strong> hold naked short calls as a directional bet. If they want to be short volatility, they construct <strong>defined-risk structures</strong> — iron condors, credit spreads, butterflies — that cap the worst-case loss in advance. The naked short call is a retail style that occasionally produces a 100% gain and catastrophically produces a -1000% loss when it goes wrong.</p>
</div>

<h3 class="block-title">The Gamma Squeeze — How Disaster Multiplies</h3>
<p>When market makers are short large numbers of calls (negative dealer gamma), they must buy the underlying to delta-hedge as the stock rises. Their buying pushes the stock higher, which raises their Delta, which forces more buying. This <strong>positive feedback loop</strong> is the "gamma squeeze" — the math of why naked short calls can blow up 5× faster than the stock moves.</p>

<div class="callout danger">
  <div class="callout-title">✗ Hard Rule</div>
  <p>If your broker approves you for Level 4 options (naked shorts), <strong>do not use it</strong>. The expected value of naked short calls is dominated by rare catastrophic losses — negative skew that destroys accounts in one trade. Use credit spreads instead: same Theta, same directional view, capped risk.</p>
</div>
`,
      checklist: [
        'Articulate why naked short calls have theoretically unlimited risk',
        'Explain the gamma squeeze feedback loop in 3 sentences',
        'Identify the defined-risk alternative (bear call spread) for bearish/neutral premium selling',
        'Confirm broker approval level required and why you should decline to use it'
      ]
    },

    {
      id: 'L08', title: 'Long Put', tag: 'strategy',
      subtitle: 'Buy a put — bearish, capped risk, large (capped) reward',
      body: `
<p class="lead">The Long Put is the mirror of the Long Call. You pay a premium for the right to sell 100 shares at the strike. Risk is capped to the premium; reward is substantial — capped at the strike price less the premium (i.e., if the stock falls to zero).</p>

<div class="greek-pills">
  <span class="greek-pill negative"><span class="symbol">Δ</span> Delta −1 to 0</span>
  <span class="greek-pill positive"><span class="symbol">Γ</span> Gamma +</span>
  <span class="greek-pill negative"><span class="symbol">Θ</span> Theta −</span>
  <span class="greek-pill positive"><span class="symbol">ν</span> Vega +</span>
  <span class="greek-pill negative"><span class="symbol">ρ</span> Rho −</span>
</div>

<h3 class="block-title">Steps to Trade</h3>
<ol>
  <li>Buy the put option (1 contract = 100 shares; $1.00 quote = $100 paid).</li>
  <li><strong>Strike:</strong> ATM or slightly ITM (higher strike) for higher Delta.</li>
  <li><strong>Expiration:</strong> minimum 3 months out — ideally 6+ or LEAPS.</li>
  <li><strong>Stop loss:</strong> exit if stock breaks above resistance.</li>
</ol>

<h3 class="block-title">Risk Profile</h3>
<table class="data">
  <thead><tr><th>Metric</th><th>Value</th></tr></thead>
  <tbody>
    <tr><td>Max Risk</td><td class="neg mono">Premium paid</td></tr>
    <tr><td>Max Reward</td><td class="pos mono">Strike − Premium (stock → 0)</td></tr>
    <tr><td>Breakeven</td><td class="mono">Strike − Premium</td></tr>
    <tr><td>Strategy Type</td><td class="mono">Capital gain / hedge</td></tr>
    <tr><td>Proficiency</td><td class="mono">Novice</td></tr>
  </tbody>
</table>

<p class="example"><div class="example-label">Worked Example — ABCD Long Put</div>
ABCD trades at $28.88 on Feb 19, 2004. Buy the Jan 2005 $30.00 strike put for <strong>$4.38</strong>.<br>
<strong>You pay</strong>: $4.38 × 100 = $438<br>
<strong>Max risk</strong>: $438 (100% of cost)<br>
<strong>Max reward</strong>: ($30 − $4.38) × 100 = $2,562 (if ABCD → 0)<br>
<strong>Breakeven</strong>: $30 − $4.38 = <strong>$25.62</strong>
</p>

<h3 class="block-title">Two Use Cases</h3>
<div class="callout info">
  <div class="callout-title">① Directional Bearish Bet</div>
  <p>You believe the stock will fall. The long put provides leveraged downside exposure with defined risk — far cheaper than shorting stock, no borrow costs, no unlimited upside risk.</p>
</div>
<div class="callout info">
  <div class="callout-title">② Protective Put (Insurance)</div>
  <p>You own 100 shares of the stock and want to cap downside. Buy a put below the current price; if the stock crashes, the put gains offset equity losses. This is the "<strong>synthetic stop-loss</strong>" — better than a stop order because it survives gaps.</p>
</div>

<p class="example"><div class="example-label">Protective Put Example — QRS</div>
You own 100 QRS at $92. Buy 1 QRS Apr 90 put for $0.95 = $95 paid.<br>
<strong>If QRS falls to $80</strong>: Stock loss = ($92−$80) × 100 = −$1,200. Put gain = ($90−$80) × 100 − $95 = +$905. Net = −$295 (vs −$1,200 unhedged).<br>
<strong>Breakeven of combined position</strong>: $92 + $0.95 = $92.95<br>
<strong>Max downside</strong>: capped at $90 strike (−$2.95 vs uncapped without hedge).
</p>

<h3 class="block-title">Greeks Behavior</h3>
<ul>
  <li><strong>Delta</strong> negative, moves from 0 to −1 as stock falls below strike.</li>
  <li><strong>Gamma</strong> positive — Delta accelerates in your favor near the strike (convexity).</li>
  <li><strong>Theta</strong> negative — time decay hurts.</li>
  <li><strong>Vega</strong> positive — rising IV helps; IV crush hurts (especially post-earnings).</li>
  <li><strong>Rho</strong> negative — higher rates hurt puts (cost-of-carry).</li>
</ul>

<div class="callout warning">
  <div class="callout-title">⚠ The Long Put Trap</div>
  <p>Long puts are expensive when you need them most — before market crashes, IV is bid up. A long put bought at VIX = 30 needs the stock to fall <em>and</em> IV to stay elevated to profit. If the crash never materializes and VIX normalizes, you lose twice: Theta on the option and Vega collapse.</p>
</div>

<div class="callout pro">
  <div class="callout-title">🏛️ Institutional Insight</div>
  <p>Professionals buy puts in low-IV environments (VIX &lt; 15) as portfolio insurance — cheap, convex, gap-protected. In high-IV regimes, they switch to <strong>put spreads</strong> (buy a put, sell a lower put) to neutralize Vega while keeping directional exposure. The retail mistake is buying puts <em>after</em> the crash has already started, when IV is at 50+.</p>
</div>

<h3 class="block-title">Long Put vs Shorting Stock</h3>
<table class="data">
  <thead><tr><th>Dimension</th><th>Long Put</th><th>Short Stock</th></tr></thead>
  <tbody>
    <tr><td>Capital required</td><td>Premium only (~$500)</td><td>50% margin on notional (~$5,000)</td></tr>
    <tr><td>Max loss</td><td>Premium (defined)</td><td>Uncapped (stock rises)</td></tr>
    <tr><td>Borrow cost</td><td>None</td><td>Daily borrow fee</td></tr>
    <tr><td>Dividend exposure</td><td>None</td><td>Short seller pays dividend</td></tr>
    <tr><td>Time decay</td><td>Negative (Theta)</td><td>None</td></tr>
    <tr><td>Volatility exposure</td><td>Positive (Vega)</td><td>None</td></tr>
  </tbody>
</table>
`,
      checklist: [
        'Calculate breakeven (strike − premium) for any long put',
        'Identify the two use cases: directional bearish and protective put',
        'Compute the combined breakeven of a stock + protective put position',
        'Articulate why long puts bought at high IV often lose even when direction is right'
      ]
    },

    {
      id: 'L09', title: 'Short (Naked) Put', tag: 'strategy',
      subtitle: 'Sell a put — bullish/neutral, capped reward, large (capped) risk',
      body: `
<p class="lead">The naked short put is a bullish-to-neutral income strategy. You receive a premium and obligate yourself to buy 100 shares at the strike if assigned. Risk is substantial (strike − premium, down to zero), but unlike the naked short call, it is <strong>capped</strong> at the strike price.</p>

<div class="greek-pills">
  <span class="greek-pill positive"><span class="symbol">Δ</span> Delta +0 to +1</span>
  <span class="greek-pill negative"><span class="symbol">Γ</span> Gamma −</span>
  <span class="greek-pill positive"><span class="symbol">Θ</span> Theta +</span>
  <span class="greek-pill negative"><span class="symbol">ν</span> Vega −</span>
  <span class="greek-pill positive"><span class="symbol">ρ</span> Rho +</span>
</div>

<h3 class="block-title">Steps to Trade</h3>
<ol>
  <li>Sell the put with strike <strong>below</strong> current stock price (OTM) on a stock you'd be happy to own.</li>
  <li><strong>Expiration:</strong> 30–45 DTE — captures the accelerated Theta curve while limiting Gamma risk.</li>
  <li><strong>Sell only on stocks you genuinely want to own at the strike</strong> — assignment is a feature, not a bug.</li>
  <li><strong>Cash-secured</strong>: set aside strike × 100 in cash; this converts "naked" to "cash-secured put."</li>
</ol>

<h3 class="block-title">Risk Profile</h3>
<table class="data">
  <thead><tr><th>Metric</th><th>Value</th></tr></thead>
  <tbody>
    <tr><td>Max Risk</td><td class="neg mono">Strike − Premium (if stock → 0)</td></tr>
    <tr><td>Max Reward</td><td class="pos mono">Premium received</td></tr>
    <tr><td>Breakeven</td><td class="mono">Strike − Premium</td></tr>
    <tr><td>Strategy Type</td><td class="mono">Income</td></tr>
    <tr><td>Proficiency</td><td class="mono">Intermediate</td></tr>
  </tbody>
</table>

<p class="example"><div class="example-label">Worked Example — ABCD Short Put</div>
ABCD trades at $27.35 on May 12, 2004. Sell the June 2004 $25.00 strike put for <strong>$1.05</strong>.<br>
<strong>You receive</strong>: $1.05 × 100 = $105<br>
<strong>Max reward</strong>: $105 (if ABCD closes above $25 at expiration)<br>
<strong>Max risk</strong>: ($25 − $1.05) × 100 = $2,395 (if ABCD → 0)<br>
<strong>Breakeven</strong>: $25 − $1.05 = <strong>$23.95</strong><br>
<strong>Return on risk</strong>: $105 / $2,395 = <strong>4.38%</strong> (in ~30 days)<br>
<strong>Cushion</strong>: $3.40 below current price (12.43%)
</p>

<h3 class="block-title">Greeks Behavior</h3>
<ul>
  <li><strong>Delta</strong> positive (0 to +1) — bullish exposure.</li>
  <li><strong>Gamma</strong> negative — Delta accelerates against you near the strike.</li>
  <li><strong>Theta</strong> positive — time decay works in your favor.</li>
  <li><strong>Vega</strong> negative — rising IV hurts (you sold premium).</li>
  <li><strong>Rho</strong> positive — higher rates help short puts.</li>
</ul>

<h3 class="block-title">Why Naked Puts Are Different from Naked Calls</h3>
<table class="data">
  <thead><tr><th></th><th>Naked Short Put</th><th>Naked Short Call</th></tr></thead>
  <tbody>
    <tr><td>Max loss</td><td class="neg">Strike − Premium (capped)</td><td class="neg">Uncapped</td></tr>
    <tr><td>Directional view</td><td>Bullish/neutral</td><td>Bearish/neutral</td></tr>
    <tr><td>If assigned</td><td>Buy shares at strike (often desirable)</td><td>Sell shares at strike (often painful)</td></tr>
    <tr><td>Cash-secured version</td><td>Cash-secured put — common, safe</td><td>Covered call — common, safe</td></tr>
    <tr><td>Account-killing potential</td><td>High but recoverable</td><td>Account-ending</td></tr>
  </tbody>
</table>

<div class="callout success">
  <div class="callout-title">✓ The Cash-Secured Put — A Legitimate Income Strategy</div>
  <p>If you set aside the cash to fulfill assignment (strike × 100 per contract), the naked short put becomes a <strong>cash-secured put</strong> — a defined-risk income trade. You earn premium while waiting to buy a stock you wanted anyway, at a discount to today's price. This is one of the safest premium-selling strategies and a cornerstone of the Wheel.</p>
</div>

<h3 class="block-title">Selecting the Strike and Stock</h3>
<ul>
  <li><strong>Stock</strong>: high-quality name, ADV &gt; 500K, fundamental conviction to own.</li>
  <li><strong>Strike</strong>: below a strong support level (Fibonacci retracement, prior consolidation, technical floor). The strike should be a price where you'd actively want to buy the stock.</li>
  <li><strong>IV</strong>: target IV Rank &gt; 30 — sell premium when it's expensive.</li>
  <li><strong>DTE</strong>: 30–45 days. Captures the accelerated Theta decay (peak around 21 DTE) while limiting Gamma exposure.</li>
</ul>

<div class="callout warning">
  <div class="callout-title">⚠ The Naked Put Trap</div>
  <p>Selling a put <em>just</em> for the premium, on a stock you don't want to own, is a ticking bomb. If the stock crashes (think Lehman 2008, SVB 2023), you will be assigned at the strike and immediately underwater by 50%+. Always ask: <strong>"If assigned tomorrow at the strike, am I comfortable holding 100 shares for 2+ years?"</strong> If no, don't sell the put.</p>
</div>

<div class="callout pro">
  <div class="callout-title">🏛️ Institutional Insight</div>
  <p>The cash-secured put is the income trader's bread-and-butter. The institutional version adds a <strong>defined-risk spread</strong> wrapper: sell the $100 put, buy the $95 put (Bull Put Spread). This caps the max loss at $500 minus premium, freeing capital and removing the tail. Net Theta is slightly lower, but the defined-risk structure means you never face a margin call.</p>
</div>

<h3 class="block-title">Rolling a Short Put</h3>
<p>If the stock approaches your strike and your view hasn't changed, <strong>roll</strong> the put: buy to close the current put, sell to open a new put at the same strike (or lower) with a later expiration. This:</p>
<ul>
  <li>Extends time for the thesis to play out</li>
  <li>Collects additional premium (often a credit)</li>
  <li>Avoids assignment</li>
  <li><strong>But</strong> adds Gamma risk — rolling into a worse situation compounds losses</li>
</ul>
<p><strong>Rule:</strong> roll only if the new trade stands on its own merit. Don't roll to avoid realizing a loss.</p>
`,
      checklist: [
        'Calculate max risk (strike − premium) and breakeven for any short put',
        'Articulate why cash-secured puts are legitimate while naked puts are dangerous',
        'Identify the optimal DTE window (30-45) and explain why',
        'Determine the strike using technical support and personal willingness to own'
      ]
    }

  ]
}

,

/* ===========================================================================
   MODULE 2 — THE GREEKS DEEP DIVE (thorough treatment)
   =========================================================================== */
{
  id: 'm2', title: 'The Greeks Deep Dive', icon: 'Σ', subtitle: 'The Language of Options Risk',
  lessons: [

    {
      id: 'L10', title: 'Delta (Δ) — Direction & Probability', tag: 'greeks',
      subtitle: 'First-order Greek: how much your option moves per $1 of underlying',
      body: `
<p class="lead">Delta is the rate of change in an option's price for a $1 change in the underlying. It is the most-watched Greek because it captures directional risk in a single number. But Delta also serves a second role: it approximates the <strong>probability of expiring in-the-money</strong>, making it the hinge between directional and statistical thinking.</p>

<h3 class="block-title">The Formal Definition</h3>
<div class="formula">Δ = ∂V / ∂S   (change in option value per $1 change in underlying)</div>

<h3 class="block-title">Delta by Position Type</h3>
<table class="data">
  <thead><tr><th>Position</th><th>Delta Range</th><th>ATM Delta</th><th>Behavior</th></tr></thead>
  <tbody>
    <tr><td>Long Call</td><td class="pos">0 to +1</td><td class="mono">+0.50</td><td>Rises as stock rises</td></tr>
    <tr><td>Long Put</td><td class="neg">−1 to 0</td><td class="mono">−0.50</td><td>Falls (more negative) as stock falls</td></tr>
    <tr><td>Short Call</td><td class="neg">−1 to 0</td><td class="mono">−0.50</td><td>Opposite of long call</td></tr>
    <tr><td>Short Put</td><td class="pos">0 to +1</td><td class="mono">+0.50</td><td>Opposite of long put</td></tr>
  </tbody>
</table>

<h3 class="block-title">Delta as Probability</h3>
<p>The single most useful institutional interpretation: <strong>Delta ≈ probability of expiring ITM</strong>. A 30-Delta call has roughly a 30% chance of expiring in-the-money. A 70-Delta put has roughly a 70% chance. This is not a theorem — it's an empirical approximation derived from Black-Scholes risk-neutral pricing.</p>

<div class="callout info">
  <div class="callout-title">🎯 Why This Matters</div>
  <p>Once you internalize Delta-as-probability, your strategy selection becomes statistical. Instead of "I think the stock will go up," you ask: "Is a 30-Delta call at $1.50 worth $150 for a 30% chance of paying $400+?" You start computing <strong>expected value</strong>, not just directional conviction.</p>
</div>

<p class="example"><div class="example-label">Worked Example — Delta as direction</div>
You own 1 AAPL call (450 strike, 0.40 Delta) when AAPL is at $448.<br>
<strong>Stock rises $1</strong> → option gains ~$0.40 × 100 = <strong>$40</strong>.<br>
<strong>Stock falls $1</strong> → option loses ~<strong>$40</strong>.<br>
<strong>Portfolio Delta</strong> of 10 contracts: 10 × 0.40 × 100 = <strong>+400 shares equivalent</strong>. Your position behaves like long 400 AAPL shares.
</p>

<h3 class="block-title">Delta-Neutral Trading</h3>
<p>Market makers operate <strong>Delta-neutral</strong>: they continuously buy/sell the underlying to keep net Delta at zero. They don't bet on direction — they earn the bid-ask spread and the volatility risk premium while managing Gamma and Theta.</p>

<div class="formula">Portfolio Delta = Σ (contracts × Delta × 100)
If +400 → short 400 shares → net 0
If −300 → buy 300 shares long → net 0</div>

<div class="callout pro">
  <div class="callout-title">🏛️ Institutional Insight</div>
  <p>Professionals manage <strong>portfolio-level Delta</strong>, not position-level. A long call (+400 Delta) hedged with short 400 shares becomes a Delta-neutral long-volatility position. The pro earns Vega (volatility expansion) and Gamma (convexity) without directional risk. Retail traders, by contrast, take naked Delta and are mystified when they lose money on Vega.</p>
</div>

<h3 class="block-title">Position Delta vs. Underlying Shares</h3>
<table class="data">
  <thead><tr><th>Position</th><th>Delta per Contract</th><th>Shares Equivalent</th></tr></thead>
  <tbody>
    <tr><td>1 long call, 0.50 Delta</td><td class="mono">+50</td><td class="mono">Long 50 shares</td></tr>
    <tr><td>10 long calls, 0.30 Delta</td><td class="mono">+300</td><td class="mono">Long 300 shares</td></tr>
    <tr><td>5 short puts, 0.40 Delta</td><td class="mono">+200</td><td class="mono">Long 200 shares</td></tr>
    <tr><td>2 long puts, −0.60 Delta</td><td class="mono">−120</td><td class="mono">Short 120 shares</td></tr>
  </tbody>
</table>

<h3 class="block-title">Delta's Limitations</h3>
<ul>
  <li><strong>Linear approximation</strong> — Delta assumes $1 moves; for $10 moves, Gamma matters too.</li>
  <li><strong>Snapshot</strong> — Delta changes continuously as stock, time, and IV change.</li>
  <li><strong>Probability interpretation breaks down</strong> for deep OTM puts with high skew (crash protection puts).</li>
  <li><strong>Doesn't capture Vega or Theta</strong> — you need all five Greeks for a complete risk picture.</li>
</ul>

<div class="callout warning">
  <div class="callout-title">⚠ The Delta Trap</div>
  <p>A common retail error: "My call has 0.50 Delta, so I'm effectively long 50 shares." True — but you also have <strong>negative Theta</strong> (decaying daily) and <strong>positive Vega</strong> (exposed to IV crush). The 50-share equivalence is real but incomplete. The professional says "I have +50 Delta, −$8 Theta/day, +$25 Vega" — three numbers, not one.</p>
</div>

<h3 class="block-title">Practical Delta Anchors</h3>
<table class="data">
  <thead><tr><th>Strategy</th><th>Target Delta</th><th>Probability ITM</th><th>Use Case</th></tr></thead>
  <tbody>
    <tr><td>Speculative long call/put</td><td class="mono">0.30–0.40</td><td>~30–40%</td><td>Leveraged directional bet</td></tr>
    <tr><td>Conservative long (DITM)</td><td class="mono">0.70–0.80</td><td>~70–80%</td><td>Stock substitute (LEAPS)</td></tr>
    <tr><td>Short put (CSP)</td><td class="mono">0.20–0.30</td><td>~70–80% profit</td><td>Income, willing to own</td></tr>
    <tr><td>Short call (covered)</td><td class="mono">−0.20 to −0.30</td><td>~70–80% profit</td><td>Income on long stock</td></tr>
    <tr><td>Tail-risk hedge</td><td class="mono">−0.05 to −0.10</td><td>~5–10% ITM</td><td>Convexity insurance</td></tr>
  </tbody>
</table>
`,
      checklist: [
        'Calculate position Delta for any multi-leg structure',
        'Translate a strike into a Delta-implied probability of expiring ITM',
        'Identify the appropriate Delta for each strategy archetype (0.30 spec, 0.70 conservative, etc.)',
        'Explain why Delta alone is insufficient — Theta and Vega must accompany it'
      ]
    },

    {
      id: 'L11', title: 'Gamma (Γ) — Convexity & Acceleration', tag: 'greeks',
      subtitle: 'Second-order Greek: how fast Delta changes — the convexity engine',
      body: `
<p class="lead">Gamma is the rate of change of Delta — the second derivative of the option's price with respect to the underlying. It measures <strong>convexity</strong>: how your directional exposure accelerates as the stock moves. Long options have positive Gamma (good); short options have negative Gamma (the silent killer).</p>

<h3 class="block-title">The Formal Definition</h3>
<div class="formula">Γ = ∂Δ / ∂S = ∂²V / ∂S²   (change in Delta per $1 move in underlying)</div>

<h3 class="block-title">Gamma by Position Type</h3>
<table class="data">
  <thead><tr><th>Position</th><th>Gamma Sign</th><th>Effect</th></tr></thead>
  <tbody>
    <tr><td>Long Call / Long Put</td><td class="pos">Positive</td><td>Delta accelerates in your favor</td></tr>
    <tr><td>Short Call / Short Put</td><td class="neg">Negative</td><td>Delta accelerates against you</td></tr>
    <tr><td>Calendar / Diagonal</td><td class="mono">Mixed</td><td>Gamma varies by expiration leg</td></tr>
    <tr><td>Iron Condor</td><td class="neg">Slightly negative</td><td>Defined-risk short premium</td></tr>
  </tbody>
</table>

<h3 class="block-title">Where Gamma Lives</h3>
<ul>
  <li><strong>Highest at the ATM strike</strong> — Delta is changing most rapidly there.</li>
  <li><strong>Increases as expiration approaches</strong> for ATM options — the "Gamma risk" of 0DTE.</li>
  <li><strong>Lowest for deep ITM or deep OTM</strong> — Delta has saturated (near ±1 or 0).</li>
  <li><strong>Higher for low-priced underlyings</strong> — Gamma scales inversely with stock price.</li>
</ul>

<p class="example"><div class="example-label">Worked Example — Gamma in Action</div>
You own an ATM call with Delta = 0.50 and Gamma = 0.05.<br>
<strong>Stock rises $1</strong> → new Delta = 0.50 + 0.05 = <strong>0.55</strong>. Next $1 move gains $55 (not $50).<br>
<strong>Stock rises another $1</strong> → new Delta = 0.55 + 0.05 = <strong>0.60</strong>. Next $1 move gains $60.<br>
<strong>This is convexity</strong> — each favorable move makes you MORE directional. The opposite is also true on the downside.
</p>

<h3 class="block-title">The Convexity Asymmetry</h3>
<p>Positive Gamma means: <strong>when you're right, you get more right; when you're wrong, you get less wrong</strong>. Negative Gamma means the opposite: <strong>when you're wrong, you get more wrong; when you're right, you get less right</strong>. This is why long options have "lottery ticket" appeal (positive convexity) and why short options have catastrophic tail risk (negative convexity).</p>

<div class="callout success">
  <div class="callout-title">✓ Positive Gamma — Long Options</div>
  <p>Long calls and puts benefit from convexity. A favorable move accelerates gains; an adverse move decelerates losses. <strong>But</strong> you pay for this convexity in Theta (time decay). The trade-off is positive convexity vs. negative Theta — the central tension of long-volatility trades.</p>
</div>

<div class="callout danger">
  <div class="callout-title">✗ Negative Gamma — Short Options</div>
  <p>Naked short calls and naked short puts have negative Gamma. As the stock moves against you, Delta accelerates in the wrong direction. A short ATM put on a $50 stock with −0.10 Gamma: if the stock falls $5, your Delta goes from +0.40 to +0.90 (0.40 + (−0.10 × −5) = 0.90) — you've become <em>more</em> long, forcing you to <strong>sell stock into a falling market</strong> to re-hedge. This is the painful dynamic of negative gamma: you must trade against the trend.</p>
</div>

<h3 class="block-title">Gamma Squeeze — The Feedback Loop</h3>
<p>When dealers (market makers) are net short calls (negative dealer Gamma), a rising stock forces them to buy more stock to stay Delta-neutral. Their buying pushes the stock higher, which raises their Delta, which forces more buying — a <strong>positive feedback loop</strong>.</p>

<div class="callout pro">
  <div class="callout-title">🏛️ Case Study — GME January 2021</div>
  <p>Dealers were massively short GME calls. As the stock rose from $20 to $400, dealers' negative Gamma forced continuous buying to delta-hedge. The feedback loop produced a 20× move in two weeks. Anyone short those calls naked — even OTM — faced uncapped losses. <strong>This is why defined-risk structures are non-negotiable.</strong></p>
</div>

<h3 class="block-title">Gamma and Time to Expiration</h3>
<p>Gamma explodes for ATM options as expiration approaches. A 1-DTE ATM option can have Gamma of 0.20+ — meaning a $1 move shifts Delta by 0.20. This is why 0DTE options are so volatile: tiny stock moves produce enormous Delta swings, forcing constant re-hedging.</p>

<table class="data">
  <thead><tr><th>DTE</th><th>ATM Gamma (approx)</th><th>Practical Effect</th></tr></thead>
  <tbody>
    <tr><td>180</td><td class="mono">0.02</td><td>Gentle Delta drift</td></tr>
    <tr><td>90</td><td class="mono">0.03</td><td>Moderate acceleration</td></tr>
    <tr><td>45</td><td class="mono">0.05</td><td>Meaningful Gamma — start watching</td></tr>
    <tr><td>21</td><td class="mono">0.08</td><td>Gamma risk window opens</td></tr>
    <tr><td>7</td><td class="mono">0.15</td><td>Sharp Delta swings</td></tr>
    <tr><td>1 (0DTE)</td><td class="mono">0.25+</td><td>Extreme — pin risk dominates</td></tr>
  </tbody>
</table>

<div class="callout warning">
  <div class="callout-title">⚠ Why Pros Sell at 21 DTE</div>
  <p>Professional premium sellers close or roll positions around <strong>21 DTE</strong>. Why? Because that's when Gamma risk begins to outweigh Theta benefit. Beyond 21 DTE, Theta decay accelerates (good for sellers) and Gamma is moderate (manageable). Below 21 DTE, Gamma explodes (bad for sellers) while Theta acceleration is largely priced in. The 21-DTE mark is the sweet spot.</p>
</div>

<h3 class="block-title">Practical Gamma Management</h3>
<ul>
  <li><strong>Long premium</strong>: embrace Gamma. Pick ATM strikes for maximum convexity.</li>
  <li><strong>Short premium</strong>: fear Gamma. Avoid 0DTE; close at 21 DTE; use spreads to cap negative Gamma.</li>
  <li><strong>Portfolio level</strong>: track net Gamma across all positions. High absolute Gamma = high re-hedging cost.</li>
  <li><strong>Event risk</strong>: before earnings/FOMC, Gamma exposure is your biggest risk — define it via spreads.</li>
</ul>
`,
      checklist: [
        'Calculate new Delta after a $X stock move using Delta + (Gamma × X)',
        'Identify when Gamma explodes (ATM, short DTE) and the 21-DTE rule',
        'Explain the GME gamma squeeze feedback loop in 3 sentences',
        'Articulate the convexity trade-off: positive Gamma costs Theta, negative Gamma earns Theta'
      ]
    },

    {
      id: 'L12', title: 'Theta (Θ) — Time Decay Dynamics', tag: 'greeks',
      subtitle: 'The clock — how much value bleeds away each day',
      body: `
<p class="lead">Theta measures the rate of decline in an option's value due to the passage of time, holding all else constant. Long options have negative Theta (you bleed daily); short options have positive Theta (you earn daily). Theta is the engine of income strategies and the silent killer of long-option trades.</p>

<h3 class="block-title">The Formal Definition</h3>
<div class="formula">Θ = ∂V / ∂t   (change in option value per 1 day passage)</div>

<h3 class="block-title">Theta by Position Type</h3>
<table class="data">
  <thead><tr><th>Position</th><th>Theta Sign</th><th>Direction</th></tr></thead>
  <tbody>
    <tr><td>Long Call / Long Put</td><td class="neg">Negative</td><td>You pay to hold</td></tr>
    <tr><td>Short Call / Short Put</td><td class="pos">Positive</td><td>You're paid to hold</td></tr>
    <tr><td>Calendar Spread (short front-month, long back-month)</td><td class="pos">Positive</td><td>Front leg decays faster</td></tr>
    <tr><td>Iron Condor / Butterfly</td><td class="pos">Net positive</td><td>Short premium dominates</td></tr>
  </tbody>
</table>

<h3 class="block-title">The Theta Curve — Non-Linear Decay</h3>
<p>Time decay is <strong>not linear</strong>. An option loses more value in the last 7 days than in the previous 30 days combined. The decay curve is exponential, accelerating sharply in the final month.</p>

<table class="data">
  <thead><tr><th>DTE</th><th>Daily Theta (ATM, $5 premium)</th><th>Cumulative decay</th></tr></thead>
  <tbody>
    <tr><td>180</td><td class="mono">−$0.02</td><td class="mono">~3% of premium</td></tr>
    <tr><td>90</td><td class="mono">−$0.04</td><td class="mono">~7%</td></tr>
    <tr><td>45</td><td class="mono">−$0.07</td><td class="mono">~12%</td></tr>
    <tr><td>21</td><td class="mono">−$0.12</td><td class="mono">~25%</td></tr>
    <tr><td>7</td><td class="mono">−$0.25</td><td class="mono">~50%</td></tr>
    <tr><td>1</td><td class="mono">−$0.50</td><td class="mono">~90%</td></tr>
  </tbody>
</table>

<p class="example"><div class="example-label">Worked Example — Theta eating a long call</div>
You own an ATM call with 30 DTE, Theta = −$0.10.<br>
<strong>Each day</strong>: option loses $0.10 × 100 = <strong>$10</strong>, even if the stock doesn't move.<br>
<strong>At 7 DTE</strong>: Theta might be −$0.25. You're losing <strong>$25/day</strong>.<br>
<strong>At 1 DTE</strong>: Theta might be −$0.50. You're losing <strong>$50 on the final day</strong>.<br>
<strong>Over 30 days</strong>: total Theta loss ≈ $300+ on a $500 initial premium — 60% gone.
</p>

<h3 class="block-title">Why This Matters for Strategy Selection</h3>

<div class="callout success">
  <div class="callout-title">✓ Sell Premium at 30-45 DTE</div>
  <p>Professional premium sellers enter short positions at <strong>30–45 DTE</strong> and exit at <strong>~21 DTE</strong>. They capture the steepest portion of the Theta curve while avoiding the Gamma explosion of the final weeks. This is the institutional sweet spot.</p>
</div>

<div class="callout danger">
  <div class="callout-title">✗ Don't Hold Long Options into 30 DTE</div>
  <p>If you're long options for a directional or volatility thesis, exit (or roll) before 30 DTE. The Theta acceleration will eat your thesis alive. <strong>Rule:</strong> long options need time to be right; the last 30 days give you no time at all.</p>
</div>

<h3 class="block-title">Theta's Subtle Behaviors</h3>
<ul>
  <li><strong>ATM options have the highest absolute Theta</strong> — they have the most extrinsic value to lose.</li>
  <li><strong>Weekends count</strong> — Theta decay is technically continuous, though brokers often mark it over the weekend.</li>
  <li><strong>Theta is muted for deep ITM</strong> — these options are mostly intrinsic value, which doesn't decay.</li>
  <li><strong>Theta is muted for far OTM</strong> — already near zero, can't decay much more.</li>
  <li><strong>Theta rises as IV rises</strong> — high IV means more extrinsic value, which means more to decay.</li>
</ul>

<h3 class="block-title">Theta vs. Vega — The Volatility Risk Premium</h3>
<p>Theta is the price you pay for Vega exposure. Long options: you're long Vega (volatility expansion helps) but you pay Theta (time decay). Short options: you're short Vega (volatility crush hurts) but you earn Theta. The <strong>volatility risk premium (VRP)</strong> is the empirical observation that implied volatility systematically exceeds realized volatility — meaning option sellers, on average, earn more Theta than they pay in Vega losses.</p>

<div class="callout pro">
  <div class="callout-title">🏛️ The VRP Edge</div>
  <p>Historically, S&P 500 implied volatility exceeds realized volatility by 1–3 volatility points per year. This is the structural edge that premium sellers harvest. It exists because option buyers (hedgers, retail speculators) systematically overpay for protection. The institutional premium-selling business is built on harvesting this gap systematically, with defined risk.</p>
</div>

<h3 class="block-title">Theta in Multi-Leg Structures</h3>
<table class="data">
  <thead><tr><th>Strategy</th><th>Net Theta</th><th>Notes</th></tr></thead>
  <tbody>
    <tr><td>Long Straddle</td><td class="neg">Negative (−)</td><td>Pays both legs — high Theta bleed</td></tr>
    <tr><td>Short Straddle</td><td class="pos">Positive (+)</td><td>Earns both — but uncapped risk</td></tr>
    <tr><td>Iron Condor</td><td class="pos">Positive (+)</td><td>Net short premium — defined risk</td></tr>
    <tr><td>Calendar Spread</td><td class="pos">Positive (+)</td><td>Short front leg decays faster than long back leg</td></tr>
    <tr><td>Bull Call Spread</td><td class="mono">Near zero</td><td>Long leg Theta offset by short leg Theta</td></tr>
  </tbody>
</table>

<h3 class="block-title">Theta's Practical Rules</h3>
<ol>
  <li><strong>For buyers</strong>: minimum 60–90 DTE; exit by 30 DTE.</li>
  <li><strong>For sellers</strong>: enter 30–45 DTE; exit by 21 DTE.</li>
  <li><strong>For hedgers</strong>: buy LEAPS puts (low Theta, long protection horizon).</li>
  <li><strong>For income</strong>: 30–45 DTE is the institutional sweet spot.</li>
  <li><strong>Avoid 0DTE</strong> unless you are an experienced market maker — Gamma dominates Theta.</li>
</ol>
`,
      checklist: [
        'Identify the exponential Theta curve and the 30/21 DTE rule',
        'Distinguish Theta sign for each position archetype',
        'Explain the volatility risk premium (VRP) as the structural edge of premium sellers',
        'Calculate the dollar Theta bleed per day from Theta × 100'
      ]
    },

    {
      id: 'L13', title: 'Vega (ν) — Volatility Sensitivity & IV Crush', tag: 'greeks',
      subtitle: 'The "fear premium" — sensitivity to implied volatility changes',
      body: `
<p class="lead">Vega measures an option's price sensitivity to a 1 percentage point change in implied volatility. It is the Greek that captures the "fear premium" — the market's expectation of future stock volatility. Vega is why you can be "right on direction" but still lose money on a long option.</p>

<h3 class="block-title">The Formal Definition</h3>
<div class="formula">ν = ∂V / ∂σ   (change in option value per 1% change in IV)</div>

<h3 class="block-title">Vega by Position Type</h3>
<table class="data">
  <thead><tr><th>Position</th><th>Vega Sign</th><th>Behavior</th></tr></thead>
  <tbody>
    <tr><td>Long Call / Long Put</td><td class="pos">Positive</td><td>Rising IV helps</td></tr>
    <tr><td>Short Call / Short Put</td><td class="neg">Negative</td><td>Rising IV hurts</td></tr>
    <tr><td>Long Straddle</td><td class="pos">Strongly positive</td><td>Volatility expansion play</td></tr>
    <tr><td>Iron Condor</td><td class="neg">Negative</td><td>Short vol with defined risk</td></tr>
  </tbody>
</table>

<h3 class="block-title">Where Vega Lives</h3>
<ul>
  <li><strong>Highest for ATM options</strong> — most extrinsic value exposed to IV changes.</li>
  <li><strong>Higher for longer-dated options</strong> — more time for volatility to matter. LEAPS have massive Vega.</li>
  <li><strong>Lower for short-dated deep ITM/OTM</strong> — most value is intrinsic or near-zero.</li>
  <li><strong>Scales linearly</strong> with IV — 30 IV options have less Vega than 60 IV options at the same strike/DTE.</li>
</ul>

<p class="example"><div class="example-label">Worked Example — Vega on a long call</div>
You own 1 AAPL call (ATM, 60 DTE) with Vega = 0.25. IV is 30%.<br>
<strong>IV rises to 35% (+5 points)</strong> → option gains 0.25 × 5 × 100 = <strong>$125</strong>, even if stock doesn't move.<br>
<strong>IV falls to 25% (−5 points)</strong> → option loses <strong>$125</strong>.
</p>

<h3 class="block-title">IV Crush — The Earnings Trap</h3>
<p>The single most predictable Vega event in options: <strong>earnings IV crush</strong>. Before earnings, IV is bid up to price in the expected post-announcement move. After earnings, the uncertainty resolves and IV collapses — often 20–50% in a single session. Long options held through earnings face massive Vega losses even if the directional move is correct.</p>

<p class="example"><div class="example-label">IV Crush Math</div>
Before earnings: AAPL IV = 50%. Long call Vega = $0.40 per IV point.<br>
After earnings: AAPL IV = 25%. IV crush = −25 points.<br>
<strong>Vega loss</strong> = 0.40 × 25 × 100 = <strong>−$1,000 per contract</strong>.<br>
Even if the stock rose 4% and your Delta gain was +$600, your net is <strong>−$400</strong>. You were "right" and still lost money.
</p>

<div class="callout danger">
  <div class="callout-title">⚠ The Single Most Common Retail Mistake</div>
  <p>Buying options the day before earnings, expecting the post-announcement move. IV is at peak elevation; the move is largely priced in; even a correct directional call loses to IV crush. <strong>Rule:</strong> if you must trade earnings, sell the IV (credit spreads, iron condors) or trade the day after the crush.</p>
</div>

<h3 class="block-title">IV Rank and IV Percentile — The Pro's First Filter</h3>
<p>Before entering any volatility trade, professionals check <strong>IV Rank</strong> or <strong>IV Percentile</strong>:</p>
<ul>
  <li><strong>IV Rank</strong> = (current IV − 52-week low IV) / (52-week high IV − 52-week low IV). Ranges 0–100.</li>
  <li><strong>IV Percentile</strong> = % of trading days over the past year with IV lower than today.</li>
</ul>

<table class="data">
  <thead><tr><th>IV Rank</th><th>IV Environment</th><th>Strategic Action</th></tr></thead>
  <tbody>
    <tr><td>&lt; 30</td><td class="mono">Low IV — options cheap</td><td class="pos">Buy premium (long calls/puts, long straddles)</td></tr>
    <tr><td>30–50</td><td class="mono">Moderate IV</td><td class="mono">Either side — pick by thesis</td></tr>
    <tr><td>&gt; 50</td><td class="mono">High IV — options expensive</td><td class="pos">Sell premium (credit spreads, iron condors, cash-secured puts)</td></tr>
    <tr><td>&gt; 80</td><td class="mono">Extreme IV — event-driven</td><td class="pos">Aggressive premium selling with defined risk</td></tr>
  </tbody>
</table>

<div class="callout pro">
  <div class="callout-title">🏛️ The Mantra</div>
  <p>"Sell high IV, buy low IV." When IV Rank &gt; 50%, the implied volatility is historically elevated — sell premium. When IV Rank &lt; 30%, options are cheap — buy premium. This single rule, applied systematically, captures most of the volatility risk premium.</p>
</div>

<h3 class="block-title">Vega and Term Structure</h3>
<p>Implied volatility differs across expirations — the <strong>IV term structure</strong>. In calm markets, near-term IV is lower than far-term (contango). In stress, near-term IV spikes above far-term (backwardation) — the VIX futures curve inverts.</p>

<ul>
  <li><strong>Contango</strong>: normal state. Front-month IV &lt; back-month IV. Sell front, buy back (calendar spreads).</li>
  <li><strong>Backwardation</strong>: stress state. Front-month IV &gt; back-month. Sell back, buy front — or simply wait for normalization.</li>
</ul>

<h3 class="block-title">Vega Practical Rules</h3>
<ol>
  <li><strong>Check IV Rank before any trade</strong> — &lt; 30 favors buying, &gt; 50 favors selling.</li>
  <li><strong>Avoid buying options into earnings</strong> — IV crush is a known, exploitable loss.</li>
  <li><strong>For long-volatility plays</strong>, use calendar spreads to neutralize Vega while keeping Theta.</li>
  <li><strong>For short-volatility plays</strong>, always use defined-risk structures (spreads, iron condors).</li>
  <li><strong>Monitor VIX term structure</strong> via vixcentral.com — contango vs backwardation is your regime indicator.</li>
</ol>
`,
      checklist: [
        'Identify IV Rank thresholds for buy vs sell premium',
        'Calculate Vega P&L impact from IV changes',
        'Explain IV crush math and why earnings long options lose even when right',
        'Distinguish contango vs backwardation in the VIX term structure'
      ]
    },

    {
      id: 'L14', title: 'Rho (ρ) — Interest Rate Sensitivity', tag: 'greeks',
      subtitle: 'The cost-of-carry Greek — why rates matter for LEAPS',
      body: `
<p class="lead">Rho measures an option's sensitivity to a 1 percentage point change in the risk-free interest rate. It is the least-watched Greek for short-term traders but critical for LEAPS, synthetic positions, and macro-driven portfolios. In a rising-rate environment, Rho becomes a real consideration.</p>

<h3 class="block-title">The Formal Definition</h3>
<div class="formula">ρ = ∂V / ∂r   (change in option value per 1% change in interest rates)</div>

<h3 class="block-title">Rho by Position Type</h3>
<table class="data">
  <thead><tr><th>Position</th><th>Rho Sign</th><th>Logic</th></tr></thead>
  <tbody>
    <tr><td>Long Call</td><td class="pos">Positive</td><td>Higher rates raise forward price → call more valuable (put-call parity)</td></tr>
    <tr><td>Long Put</td><td class="neg">Negative</td><td>Higher rates raise forward price → put less valuable</td></tr>
    <tr><td>Short Call</td><td class="neg">Negative</td><td>Opposite of long call</td></tr>
    <tr><td>Short Put</td><td class="pos">Positive</td><td>Opposite of long put</td></tr>
  </tbody>
</table>

<h3 class="block-title">Why Rates Affect Options — Put-Call Parity</h3>
<div class="formula">C − P = S − PV(K) = S − K·e^(−rT)
Where: C = call price, P = put price, S = stock, K = strike, r = rate, T = time</div>

<p>As <strong>r</strong> rises, the present value of the strike <strong>PV(K)</strong> falls, so <strong>C − P</strong> rises — calls become relatively more expensive, puts cheaper. This is the cost-of-carry made visible.</p>

<p class="example"><div class="example-label">Worked Example — Rho on a LEAPS call</div>
You own a 1-year SPY LEAPS call with Rho = 0.30.<br>
<strong>If the Fed raises rates 1%</strong> → call gains 0.30 × 1 × 100 = <strong>$30</strong>.<br>
<strong>If the Fed cuts rates 1%</strong> → call loses <strong>$30</strong>.
</p>

<h3 class="block-title">When Rho Matters</h3>
<ul>
  <li><strong>LEAPS</strong> — long-dated options have substantial Rho. A 2-year ATM call on SPY might have Rho of 0.50+.</li>
  <li><strong>Synthetic positions</strong> — synthetic long stock (long call + short put) has Rho exposure by construction.</li>
  <li><strong>Rising-rate regimes</strong> — 2022–2024 saw 5%+ rate hikes. LEAPS pricing shifted materially.</li>
  <li><strong>Index options</strong> — SPX/NDX LEAPS have larger Rho than equity LEAPS due to dividend yield interactions.</li>
</ul>

<h3 class="block-title">When Rho Doesn't Matter</h3>
<ul>
  <li><strong>Short-dated options (&lt; 60 DTE)</strong> — Rho is typically &lt; $0.05 per contract.</li>
  <li><strong>Day trades and scalps</strong> — rate moves are negligible over hours.</li>
  <li><strong>Defined-risk spreads</strong> — long and short legs partially offset Rho.</li>
</ul>

<div class="callout pro">
  <div class="callout-title">🏛️ Institutional Insight</div>
  <p>In 2022, when the Fed raised rates from 0% to 5%+, long-dated call options became systematically more expensive. Professionals adjusted by shifting from outright long calls to <strong>defined-risk spreads</strong> (bull call spreads) to neutralize Rho and reduce Theta. The macro trader's Greeks dashboard always includes Rho for long-dated structures.</p>
</div>

<h3 class="block-title">Rho and Dividend Yield</h3>
<p>For dividend-paying stocks, the relevant rate is the <strong>cost of carry = r − q</strong> (risk-free rate minus dividend yield). High-dividend stocks have effectively lower carry costs, which depresses call Rho and elevates put Rho.</p>

<h3 class="block-title">Practical Rho Rules</h3>
<ol>
  <li><strong>Ignore Rho for &lt; 60 DTE options</strong> unless you're doing arbitrage.</li>
  <li><strong>Track Rho for LEAPS</strong> — particularly in changing-rate regimes.</li>
  <li><strong>Use put-call parity checks</strong> to detect mispricings — large Rho gaps signal arbitrage opportunities.</li>
  <li><strong>Hedge macro Rho</strong> by combining long and short LEAPS legs into spreads.</li>
</ol>
`,
      checklist: [
        'Identify when Rho matters (LEAPS, rising-rate regimes) and when it does not (short DTE)',
        'Apply put-call parity to explain why calls gain and puts lose when rates rise',
        'Calculate Rho P&L impact for a 1% rate change',
        'Recognize the cost-of-carry (r − q) interaction with dividend yields'
      ]
    },

    {
      id: 'L15', title: 'Second-Order Greeks — Vanna, Volga, Charm, Color', tag: 'greeks',
      subtitle: 'The professional\'s edge — beyond Delta, Gamma, Theta, Vega, Rho',
      body: `
<p class="lead">Retail traders stop at the five first-order Greeks. Institutional desks use second-order Greeks to understand how their primary Greeks themselves change in complex conditions. These are the Greeks that explain volatility feedback loops, dealer hedging flows, and why markets move faster than fundamentals suggest.</p>

<h3 class="block-title">Vanna — ∂Δ/∂σ</h3>
<p><strong>Definition:</strong> How Delta changes as implied volatility changes (equivalently, how Vega changes as the underlying moves).</p>
<div class="formula">Vanna = ∂Δ / ∂σ = ∂ν / ∂S</div>

<ul>
  <li>Highest for ATM options.</li>
  <li>Long calls and long puts have negative Vanna — as IV rises, their Delta moves toward zero.</li>
  <li>Drives "dealer hedging flows" during volatility events.</li>
</ul>

<div class="callout pro">
  <div class="callout-title">🏛️ Why Vanna Explains Crashes</div>
  <p>When VIX spikes, market makers who are short OTM puts (positive Vanna) see their negative Delta increase. They must sell more stock to re-hedge. This creates a <strong>volatility feedback loop</strong> that amplifies crashes. The October 1987 crash, August 2015 flash crash, and March 2020 COVID crash all exhibited this Vanna-driven feedback.</p>
</div>

<h3 class="block-title">Volga (Vomma) — ∂ν/∂σ</h3>
<p><strong>Definition:</strong> How Vega changes as implied volatility changes — the "convexity of Vega."</p>
<div class="formula">Volga = ∂ν / ∂σ = ∂²V / ∂σ²</div>

<ul>
  <li>Long options = positive Volga (Vega increases as IV rises).</li>
  <li>Highest for ATM options.</li>
  <li>Creates convexity in volatility trades.</li>
</ul>

<div class="callout pro">
  <div class="callout-title">🏛️ Buying Volatility Convexity</div>
  <p>Professional volatility traders buy Volga when they expect a volatility regime change. A long straddle with high Volga gains <em>more</em> Vega exposure as IV rises — a positive feedback loop during crises. This is why tail-risk hedges (long OTM puts) become exponentially more valuable during crashes: their Volga delivers convex protection.</p>
</div>

<h3 class="block-title">Charm — ∂Δ/∂t</h3>
<p><strong>Definition:</strong> How Delta changes as time passes — "Delta bleed."</p>
<div class="formula">Charm = ∂Δ / ∂t</div>

<ul>
  <li>Long calls have negative Charm — Delta decays toward 0 as expiration approaches (for OTM) or toward 1 (for ITM).</li>
  <li>Critical for Delta-hedging frequency: high Charm requires more frequent rebalancing.</li>
  <li>Weekend effect: Charm accumulates over the weekend; Monday opens show Delta drift.</li>
</ul>

<h3 class="block-title">Color — ∂Γ/∂t</h3>
<p><strong>Definition:</strong> How Gamma changes as time passes.</p>
<div class="formula">Color = ∂Γ / ∂t</div>

<ul>
  <li>For ATM options, Color is strongly negative — Gamma increases as expiration approaches (we saw this in Lesson 11).</li>
  <li>For ITM and OTM, Color is more complex — Gamma actually decreases near expiration.</li>
  <li>Drives the "Gamma squeeze" intensity near expiration.</li>
</ul>

<h3 class="block-title">Speed — ∂Γ/∂S</h3>
<p><strong>Definition:</strong> How Gamma changes as the underlying moves — third-order Greek.</p>
<div class="formula">Speed = ∂Γ / ∂S = ∂³V / ∂S³</div>
<p>Rarely used directly, but explains why Gamma "spikes" near ATM strikes — Speed peaks at the strike, meaning Gamma itself is most sensitive to stock moves right at the money.</p>

<h3 class="block-title">Summary — The Second-Order Greeks</h3>
<table class="data">
  <thead><tr><th>Greek</th><th>Formula</th><th>Captures</th><th>Why Pro Care</th></tr></thead>
  <tbody>
    <tr><td>Vanna</td><td class="mono">∂Δ/∂σ</td><td>Delta vs IV change</td><td>Explains dealer flows in vol events</td></tr>
    <tr><td>Volga (Vomma)</td><td class="mono">∂ν/∂σ</td><td>Vega convexity</td><td>Convex vol hedges</td></tr>
    <tr><td>Charm</td><td class="mono">∂Δ/∂t</td><td>Delta vs time</td><td>Re-hedging frequency</td></tr>
    <tr><td>Color</td><td class="mono">∂Γ/∂t</td><td>Gamma vs time</td><td>Gamma squeeze intensity</td></tr>
    <tr><td>Speed</td><td class="mono">∂Γ/∂S</td><td>Gamma vs underlying</td><td>ATM Gamma sensitivity</td></tr>
    <tr><td>Ultima</td><td class="mono">∂Volga/∂σ</td><td>Volga convexity</td><td>Extreme vol-of-vol</td></tr>
  </tbody>
</table>

<div class="callout pro">
  <div class="callout-title">🏛️ The Practitioner's Use</div>
  <p>You don't need to compute these by hand — any institutional analytics tool (Bloomberg OSA, IBKR TWS Risk Navigator, OptionStrat, OptionAlpha's analytics) reports them. But understanding their <em>meaning</em> tells you why markets behave the way they do: Vanna explains volatility feedback, Charm explains Delta drift, Color explains Gamma squeeze. These are the "why" behind the price action.</p>
</div>

<h3 class="block-title">Practical Takeaways</h3>
<ol>
  <li><strong>For directional traders</strong>: monitor Charm on long-dated positions — your Delta is drifting.</li>
  <li><strong>For volatility traders</strong>: Vanna and Volga tell you how your Vega exposure will change in stress.</li>
  <li><strong>For premium sellers</strong>: Color warns you when Gamma risk is accelerating near expiration.</li>
  <li><strong>For market structure</strong>: Vanna explains why dealers' hedging amplifies crashes — a critical macro understanding.</li>
</ol>
`,
      checklist: [
        'Define Vanna, Volga, Charm, and Color in one sentence each',
        'Explain why Vanna amplifies market crashes through dealer hedging',
        'Articulate why Volga makes tail-risk hedges convex during crises',
        'Identify when each second-order Greek matters most for your position archetype'
      ]
    }

  ]
},

/* ===========================================================================
   MODULE 3 — INCOME STRATEGIES
   =========================================================================== */
{
  id: 'm3', title: 'Income Strategies', icon: '💰', subtitle: 'Covered Calls, Cash-Secured Puts, Wheel',
  lessons: [

    {
      id: 'L16', title: 'Covered Calls', tag: 'income',
      subtitle: 'Own stock + sell calls — generate income on long holdings',
      body: `
<p class="lead">The covered call is the most common income strategy in options. You own 100 shares of a stock and sell 1 call against them, on a share-for-share basis. The premium you receive is yours to keep regardless of outcome; in exchange, you cap your upside at the strike.</p>

<div class="greek-pills">
  <span class="greek-pill positive"><span class="symbol">Δ</span> Delta + (long stock) − (short call) = net +</span>
  <span class="greek-pill negative"><span class="symbol">Γ</span> Gamma −</span>
  <span class="greek-pill positive"><span class="symbol">Θ</span> Theta +</span>
  <span class="greek-pill negative"><span class="symbol">ν</span> Vega −</span>
</div>

<h3 class="block-title">Strategy Construction</h3>
<ol>
  <li><strong>Own 100 shares</strong> of the underlying (long stock).</li>
  <li><strong>Sell 1 call</strong> at a strike above the current stock price (OTM).</li>
  <li><strong>Receive premium</strong> — income you keep regardless of outcome.</li>
  <li><strong>If assigned</strong>: deliver your 100 shares at the strike — you sell your stock at the strike price.</li>
</ol>

<h3 class="block-title">Risk Profile</h3>
<table class="data">
  <thead><tr><th>Metric</th><th>Value</th></tr></thead>
  <tbody>
    <tr><td>Max Risk</td><td class="neg mono">Stock cost basis − premium (stock → 0)</td></tr>
    <tr><td>Max Reward</td><td class="pos mono">(Strike − cost basis) + premium</td></tr>
    <tr><td>Breakeven</td><td class="mono">Cost basis − premium</td></tr>
    <tr><td>Strategy Type</td><td class="mono">Income / yield enhancement</td></tr>
  </tbody>
</table>

<p class="example"><div class="example-label">Worked Example — QRS Covered Call</div>
You own 100 QRS at $92. Sell 1 QRS Apr 95 call for $1.00 = $100 received.<br>
<strong>If QRS stays at $92 at expiration</strong>: call expires worthless. You keep the $100 + your stock.<br>
<strong>If QRS rises to $100</strong>: called away at $95. Total = ($95 − $92) × 100 + $100 = <strong>$400</strong> (vs $800 unhedged).<br>
<strong>If QRS falls to $80</strong>: stock loss = −$1,200, premium income = +$100. Net = <strong>−$1,100</strong> (vs −$1,200 unhedged).<br>
<strong>Breakeven</strong>: $92 − $1.00 = <strong>$91.00</strong>
</p>

<h3 class="block-title">When to Sell Covered Calls</h3>
<ul>
  <li><strong>Neutral to moderately bullish</strong> on the stock — you don't expect a parabolic move.</li>
  <li><strong>You'd be happy to sell at the strike</strong> — assignment is a feature, not a bug.</li>
  <li><strong>High IV environment</strong> — premiums are richer.</li>
  <li><strong>Long-term holdings</strong> you want to monetize while waiting for a thesis to play out.</li>
</ul>

<h3 class="block-title">Strike Selection</h3>
<table class="data">
  <thead><tr><th>Strike Choice</th><th>Premium</th><th>Upside Cap</th><th>Assignment Probability</th><th>Best When…</th></tr></thead>
  <tbody>
    <tr><td>ATM</td><td class="pos">Highest</td><td class="mono">Low</td><td class="mono">~50%</td><td>Neutral, want max income</td></tr>
    <tr><td>Slightly OTM (5%)</td><td class="mono">Moderate</td><td class="mono">+5% + premium</td><td class="mono">~30%</td><td>Mildly bullish, balanced</td></tr>
    <tr><td>Far OTM (10%+)</td><td class="neg">Low</td><td class="mono">+10% + premium</td><td class="mono">~15%</td><td>Bullish, want upside room</td></tr>
  </tbody>
</table>

<h3 class="block-title">Covered Call Management</h3>
<ol>
  <li><strong>Let it expire</strong> — if the stock stays below strike, premium is yours.</li>
  <li><strong>Buy to close</strong> — if you want to keep the stock and exit the obligation. Often done at $0.05 or less.</li>
  <li><strong>Roll up and out</strong> — close current call, sell a new higher-strike, later-expiration call. Locks in gains, defers assignment, collects more premium.</li>
</ol>

<div class="callout warning">
  <div class="callout-title">⚠ The Upside Cap You Accept</div>
  <p>Covered calls <strong>cap your upside</strong>. If QRS jumps from $92 to $120, you still sell at $95. The $25/share gain above the strike goes to the call buyer. This is the trade-off: income now, capped upside forever. <strong>Never</strong> sell covered calls on stocks you expect to rocket.</p>
</div>

<div class="callout pro">
  <div class="callout-title">🏛️ Institutional Insight</div>
  <p>Professionals run covered calls as a <strong>systematic yield overlay</strong> on equity portfolios — sell 30–45 DTE calls at 0.20–0.30 Delta on holdings, roll monthly. Annualized, this typically adds 4–8% to total return, with capped upside. The strategy is the foundation of "buy-write" ETFs like JEPI, JEPQ, QYLD.</p>
</div>

<h3 class="block-title">Covered Calls vs. Just Holding Stock</h3>
<table class="data">
  <thead><tr><th>Dimension</th><th>Stock Only</th><th>Stock + Covered Call</th></tr></thead>
  <tbody>
    <tr><td>Income</td><td class="neg">Dividends only</td><td class="pos">Dividends + option premium</td></tr>
    <tr><td>Downside protection</td><td class="neg">None</td><td class="pos">Premium cushion</td></tr>
    <tr><td>Upside</td><td class="pos">Uncapped</td><td class="neg">Capped at strike + premium</td></tr>
    <tr><td>Breakeven</td><td class="mono">Purchase price</td><td class="pos">Purchase price − premium</td></tr>
    <tr><td>Voting rights / dividends</td><td>Yes (while held)</td><td>Yes (until assignment)</td></tr>
  </tbody>
</table>
`,
      checklist: [
        'Construct a covered call: 100 shares + 1 short call',
        'Calculate breakeven (cost basis − premium) and max reward',
        'Identify when to use ATM vs OTM strikes based on view',
        'Execute the three management actions: expire, buy-to-close, roll'
      ]
    },

    {
      id: 'L17', title: 'Cash-Secured Puts', tag: 'income',
      subtitle: 'Sell puts + set aside cash — income while targeting an entry',
      body: `
<p class="lead">The cash-secured put (CSP) is the income-strategy mirror of the covered call. You sell a put and simultaneously set aside the cash to fulfill the assignment (strike × 100). If assigned, you buy 100 shares at the strike — a target you've already pre-committed to.</p>

<div class="greek-pills">
  <span class="greek-pill positive"><span class="symbol">Δ</span> Delta +</span>
  <span class="greek-pill negative"><span class="symbol">Γ</span> Gamma −</span>
  <span class="greek-pill positive"><span class="symbol">Θ</span> Theta +</span>
  <span class="greek-pill negative"><span class="symbol">ν</span> Vega −</span>
</div>

<h3 class="block-title">Strategy Construction</h3>
<ol>
  <li><strong>Identify a stock you want to own</strong> at a target price below current.</li>
  <li><strong>Set aside cash</strong> = strike × 100 in your account (the "cash-secured" part).</li>
  <li><strong>Sell 1 put</strong> at your target strike, 30–45 DTE.</li>
  <li><strong>Receive premium</strong> — income you keep regardless.</li>
  <li><strong>If assigned</strong>: use the set-aside cash to buy 100 shares at the strike.</li>
</ol>

<h3 class="block-title">Risk Profile</h3>
<table class="data">
  <thead><tr><th>Metric</th><th>Value</th></tr></thead>
  <tbody>
    <tr><td>Max Risk</td><td class="neg mono">Strike − Premium (stock → 0)</td></tr>
    <tr><td>Max Reward</td><td class="pos mono">Premium received</td></tr>
    <tr><td>Breakeven</td><td class="mono">Strike − Premium</td></tr>
    <tr><td>Strategy Type</td><td class="mono">Income + acquisition</td></tr>
  </tbody>
</table>

<p class="example"><div class="example-label">Worked Example — QRS Cash-Secured Put</div>
QRS at $92. You have $9,000 cash. Sell 1 QRS Apr 90 put for $1.00 = $100 received.<br>
<strong>If QRS stays above $90</strong>: put expires worthless. You keep $100 + earn interest on $9,000 cash.<br>
<strong>If QRS falls below $90</strong>: assigned at $90. Buy 100 shares at $90 (cost basis $89 after premium).<br>
<strong>If QRS falls to $80</strong>: assigned at $90 → effective cost basis = $90 − $1 premium = $89/share. Stock at $80 → loss = ($89 − $80) × 100 = <strong>−$900</strong> (vs −$1,200 if you'd bought at $92 market without selling the put). The $1 premium cushioned the entry by $100.<br>
<strong>Breakeven</strong>: $90 − $1.00 = <strong>$89.00</strong> (vs $92 market — $3 discount)
</p>

<h3 class="block-title">Three Reasons to Sell Cash-Secured Puts</h3>
<div class="callout info">
  <div class="callout-title">① Target a Buying Price</div>
  <p>You want to own QRS but only at $90, not $92. Selling the 90 put pays you to wait. If QRS never drops, you keep the premium. If it does, you buy at your target <em>and</em> keep the premium.</p>
</div>
<div class="callout info">
  <div class="callout-title">② Earn Income</div>
  <p>Premium income annualized can hit 10–20% on the cash secured, particularly in high-IV environments. This rivals or exceeds dividend yields on the underlying.</p>
</div>
<div class="callout info">
  <div class="callout-title">③ Earn Interest on Cash</div>
  <p>The cash securing the put sits in your brokerage earning money-market rates (4–5% in 2024–2026 environments). You earn option premium <em>plus</em> interest on the cash.</p>
</div>

<h3 class="block-title">Strike and DTE Selection</h3>
<ul>
  <li><strong>Strike</strong>: below strong support, at a price you'd actively want to buy. 0.20–0.30 Delta is the institutional sweet spot (70–80% probability of profit).</li>
  <li><strong>DTE</strong>: 30–45 days. Captures Theta acceleration; manageable Gamma risk; ~21 DTE exit window.</li>
  <li><strong>IV</strong>: target IV Rank &gt; 30 — sell when premiums are rich.</li>
  <li><strong>Underlying</strong>: high-quality, liquid, fundamental conviction to own long-term.</li>
</ul>

<div class="callout warning">
  <div class="callout-title">⚠ The CSP Trap</div>
  <p>Selling CSPs on stocks you <em>don't</em> want to own is naked put speculation with extra steps. If the stock crashes for fundamental reasons (accounting fraud, regulatory action, bankruptcy risk), you'll be assigned at the strike on a falling knife. <strong>Always ask: "If assigned tomorrow, am I happy to hold this stock for 2+ years?"</strong></p>
</div>

<h3 class="block-title">CSP Management</h3>
<ol>
  <li><strong>Let it expire</strong> — stock stays above strike, premium is yours.</li>
  <li><strong>Buy to close</strong> — when premium decays to $0.05 or less, lock in the gain and free capital.</li>
  <li><strong>Roll down and out</strong> — close current put, sell a new lower-strike, later-expiration put. Captures more premium, lowers the target entry, defers assignment.</li>
  <li><strong>Take assignment</strong> — if you genuinely want the shares at the strike, let it happen and transition to a covered call (the Wheel).</li>
</ol>

<div class="callout pro">
  <div class="callout-title">🏛️ Institutional Insight</div>
  <p>The CSP is the income-strategy cornerstone. Annualized returns of 10–15% on secured cash are realistic in normal IV environments; 20–30% in high-IV. The institutional upgrade is the <strong>bull put spread</strong> — sell the 90 put, buy the 85 put — which caps the max loss at $500 minus premium, freeing capital and removing the tail.</p>
</div>

<h3 class="block-title">Covered Call vs Cash-Secured Put — Symmetry</h3>
<table class="data">
  <thead><tr><th></th><th>Covered Call</th><th>Cash-Secured Put</th></tr></thead>
  <tbody>
    <tr><td>You hold</td><td>100 shares long</td><td>Cash = strike × 100</td></tr>
    <tr><td>You sell</td><td>1 OTM call</td><td>1 OTM put</td></tr>
    <tr><td>Outlook</td><td>Neutral to mildly bullish</td><td>Neutral to mildly bullish</td></tr>
    <tr><td>If assigned</td><td>Sell your shares at strike</td><td>Buy shares at strike</td></tr>
    <tr><td>Income</td><td>Call premium + dividends</td><td>Put premium + interest on cash</td></tr>
    <tr><td>Downside risk</td><td>Stock falls (cushioned by premium)</td><td>Stock falls (cushioned by premium)</td></tr>
  </tbody>
</table>

<p class="callout pro"><div class="callout-title">Synthesis</div>By put-call parity, covered calls and cash-secured puts at the same strike are economically equivalent. The difference is operational: covered calls require owning the stock; CSPs require holding the cash. Choose based on which you currently hold.</p>
`,
      checklist: [
        'Construct a cash-secured put: cash set-aside + short put',
        'Calculate max risk, breakeven, and the effective cost basis if assigned',
        'List the three reasons to sell CSPs (target price, income, interest)',
        'Apply the "happy to hold for 2+ years" filter before every CSP'
      ]
    },

    {
      id: 'L18', title: 'The Wheel Strategy', tag: 'income',
      subtitle: 'Systematic CSP → assignment → covered call → exercise → repeat',
      body: `
<p class="lead">The Wheel is a systematic income strategy that chains cash-secured puts and covered calls into a continuous cycle. It is the most popular retail income strategy because it is mechanical, defined-risk (per leg), and generates consistent premium income on stocks you genuinely want to own.</p>

<h3 class="block-title">The Wheel Cycle</h3>
<ol>
  <li><strong>Step 1 — Sell cash-secured puts</strong> on a stock you want to own, below the current price, 30–45 DTE.</li>
  <li><strong>Step 2 — Collect premium</strong> as the put decays. If it expires worthless, repeat Step 1.</li>
  <li><strong>Step 3 — If assigned</strong>, take delivery of 100 shares at the strike. Your cost basis = strike − premiums collected.</li>
  <li><strong>Step 4 — Sell covered calls</strong> against your 100 shares, above your cost basis, 30–45 DTE.</li>
  <li><strong>Step 5 — Collect premium</strong> as the call decays. If it expires worthless, repeat Step 4.</li>
  <li><strong>Step 6 — If called away</strong>, sell your 100 shares at the strike. Realized gain = (strike − cost basis) × 100 + all premiums.</li>
  <li><strong>Step 7 — Repeat from Step 1</strong> with the freed cash.</li>
</ol>

<h3 class="block-title">Why the Wheel Works</h3>
<div class="callout success">
  <div class="callout-title">✓ Structural Advantages</div>
  <p>You are <strong>always</strong> paid to wait — either put premium (waiting to buy) or call premium (waiting to sell). You only own the stock at your pre-selected price. The cycle compounds premium income while cycling capital between cash and shares.</p>
</div>

<h3 class="block-title">Realistic Wheel Returns</h3>
<table class="data">
  <thead><tr><th>Underlying Type</th><th>IV Environment</th><th>Annualized Return on Cash</th></tr></thead>
  <tbody>
    <tr><td>Blue-chip (SPY, AAPL, MSFT)</td><td class="mono">Low IV (VIX &lt; 15)</td><td class="pos mono">8–12%</td></tr>
    <tr><td>Blue-chip</td><td class="mono">Normal IV (VIX 15–25)</td><td class="pos mono">12–18%</td></tr>
    <tr><td>Blue-chip</td><td class="mono">High IV (VIX &gt; 25)</td><td class="pos mono">18–30%</td></tr>
    <tr><td>High-beta (TSLA, NVDA)</td><td class="mono">Normal IV</td><td class="pos mono">20–40%</td></tr>
    <tr><td>High-beta</td><td class="mono">High IV</td><td class="pos mono">30–60%</td></tr>
  </tbody>
</table>

<div class="callout warning">
  <div class="callout-title">⚠ The Wheel Is Not Free Money</div>
  <p>The Wheel is <strong>short volatility</strong> — you are systematically selling premium. In a trending bull market, you'll underperform buy-and-hold (capped upside on covered calls). In a crash, you'll be assigned at strikes well above the new market price and underwater until recovery. The Wheel works best in <strong>sideways to mildly bullish</strong> markets.</p>
</div>

<h3 class="block-title">Stock Selection for the Wheel</h3>
<ul>
  <li><strong>Fundamental quality</strong>: you must be willing to hold through 30–50% drawdowns.</li>
  <li><strong>Liquidity</strong>: tight bid-asks (&lt; $0.05), high open interest (&gt; 500).</li>
  <li><strong>IV Rank &gt; 30</strong>: premiums must be worth the risk.</li>
  <li><strong>No imminent binary events</strong>: avoid earnings weeks, FDA approvals, lawsuit verdicts.</li>
  <li><strong>Dividend aristocrats</strong> are classic Wheel candidates — JNJ, PG, KO, AAPL, MSFT.</li>
</ul>

<h3 class="block-title">Strike Selection Through the Cycle</h3>
<table class="data">
  <thead><tr><th>Phase</th><th>Strike</th><th>Delta Target</th><th>Rationale</th></tr></thead>
  <tbody>
    <tr><td>Selling put (Phase 1)</td><td class="mono">Below support, 5–10% OTM</td><td class="mono">−0.20 to −0.30</td><td>High prob of profit, willing to own</td></tr>
    <tr><td>Selling call (Phase 2)</td><td class="mono">Above cost basis, 5–10% OTM</td><td class="mono">+0.20 to +0.30</td><td>Income + room for capital gain</td></tr>
    <tr><td>Rolling puts</td><td class="mono">Same strike or lower</td><td class="mono">Maintain ~0.25</td><td>Defer assignment, capture premium</td></tr>
    <tr><td>Rolling calls</td><td class="mono">Higher strike, later DTE</td><td class="mono">Maintain ~0.25</td><td>Lock in gains, defer assignment</td></tr>
  </tbody>
</table>

<div class="callout pro">
  <div class="callout-title">🏛️ Institutional Insight</div>
  <p>The Wheel is the retail version of the institutional <strong>buy-write strategy</strong>. The pro upgrade: instead of single-strike CSPs and CCs, use <strong>put spreads</strong> and <strong>call spreads</strong> to define risk on both sides. This sacrifices a small amount of premium for defined maximum loss — critical for capital efficiency when running the Wheel on a $100K+ portfolio.</p>
</div>

<h3 class="block-title">When to Pause or Stop the Wheel</h3>
<ul>
  <li><strong>Market regime shift</strong> — if the underlying's fundamentals deteriorate, stop selling puts.</li>
  <li><strong>IV collapse</strong> — premiums no longer justify risk. Switch to long-volatility plays.</li>
  <li><strong>Strong directional move</strong> — if the stock is in a clear uptrend, holding shares and skipping covered calls outperforms.</li>
  <li><strong>Drawdown discipline</strong> — if you've lost more than 10% of allocated capital, pause and reassess.</li>
</ul>

<h3 class="block-title">Wheel Performance Tracking</h3>
<p>Maintain a spreadsheet with: underlying, entry date, premiums collected (puts + calls), assignment events, called-away events, realized P&L, annualized return on allocated cash. Without tracking, you'll overestimate your edge — the Wheel's slow premium grind looks deceptively safe.</p>
`,
      checklist: [
        'Describe the seven-step Wheel cycle in order',
        'Identify the optimal stock candidates (quality, liquidity, IV Rank > 30)',
        'Set the appropriate Delta (0.20-0.30) for both put and call legs',
        'Articulate when to pause or stop the Wheel (regime shift, IV collapse, drawdown)'
      ]
    }

  ]
},

/* ===========================================================================
   MODULE 4 — SPREADS (Vertical & Time)
   =========================================================================== */
{
  id: 'm4', title: 'Spreads', icon: '📐', subtitle: 'Vertical, Calendar, Diagonal',
  lessons: [

    {
      id: 'L19', title: 'Debit Spreads — Bull Call & Bear Put', tag: 'spread',
      subtitle: 'Buy an option, sell a further option — capped risk, capped reward, lower cost',
      body: `
<p class="lead">A debit spread is a defined-risk directional trade: buy an option and sell a further-out option of the same type and expiration. The short leg <strong>finances</strong> the long leg, reducing net cost. Risk is capped to the net debit; reward is capped to the spread width minus the debit.</p>

<h3 class="block-title">Bull Call Spread (Call Debit Spread)</h3>
<p><strong>Construction:</strong> Buy a lower-strike call + sell a higher-strike call, same expiration. Net debit. Bullish.</p>

<div class="greek-pills">
  <span class="greek-pill positive"><span class="symbol">Δ</span> Delta +</span>
  <span class="greek-pill mono"><span class="symbol">Γ</span> Gamma ~0</span>
  <span class="greek-pill mono"><span class="symbol">Θ</span> Theta ~0</span>
  <span class="greek-pill mono"><span class="symbol">ν</span> Vega ~0</span>
</div>

<p class="example"><div class="example-label">Bull Call Spread Example</div>
XYZ at $50. Buy 1 XYZ Apr 50 call @ $3.00, sell 1 XYZ Apr 55 call @ $1.00.<br>
<strong>Net debit</strong>: $3.00 − $1.00 = <strong>$2.00 × 100 = $200</strong><br>
<strong>Max loss</strong>: $200 (the net debit)<br>
<strong>Max gain</strong>: ($55 − $50) × 100 − $200 = <strong>$300</strong><br>
<strong>Breakeven</strong>: $50 + $2.00 = <strong>$52.00</strong><br>
<strong>Max ROI</strong>: $300 / $200 = <strong>150%</strong>
</p>

<h3 class="block-title">Bear Put Spread (Put Debit Spread)</h3>
<p><strong>Construction:</strong> Buy a higher-strike put + sell a lower-strike put, same expiration. Net debit. Bearish.</p>

<p class="example"><div class="example-label">Bear Put Spread Example</div>
XYZ at $50. Buy 1 XYZ Apr 50 put @ $2.50, sell 1 XYZ Apr 45 put @ $0.80.<br>
<strong>Net debit</strong>: $2.50 − $0.80 = <strong>$1.70 × 100 = $170</strong><br>
<strong>Max loss</strong>: $170<br>
<strong>Max gain</strong>: ($50 − $45) × 100 − $170 = <strong>$330</strong><br>
<strong>Breakeven</strong>: $50 − $1.70 = <strong>$48.30</strong><br>
<strong>Max ROI</strong>: $330 / $170 = <strong>194%</strong>
</p>

<h3 class="block-title">Why Debit Spreads Beat Naked Long Options</h3>
<table class="data">
  <thead><tr><th>Dimension</th><th>Naked Long Call</th><th>Bull Call Spread</th></tr></thead>
  <tbody>
    <tr><td>Cost</td><td class="mono">$300</td><td class="pos">$200 (33% cheaper)</td></tr>
    <tr><td>Max loss</td><td class="mono">$300</td><td class="pos">$200 (33% less risk)</td></tr>
    <tr><td>Max gain</td><td class="pos">Uncapped</td><td class="mono">$300 (capped)</td></tr>
    <tr><td>Breakeven</td><td class="mono">$53.00</td><td class="pos">$52.00 (lower)</td></tr>
    <tr><td>Theta exposure</td><td class="neg">High (full premium decays)</td><td class="pos">Low (short leg offsets)</td></tr>
    <tr><td>Vega exposure</td><td class="neg">High</td><td class="pos">Low (short leg offsets)</td></tr>
    <tr><td>Max ROI</td><td class="mono">Uncapped but &lt; 50% probability</td><td class="pos">150% with higher probability</td></tr>
  </tbody>
</table>

<div class="callout pro">
  <div class="callout-title">🏛️ Institutional Insight</div>
  <p>Professionals prefer debit spreads over naked long options because they <strong>neutralize Vega and Theta</strong>. The short leg's Theta and Vega offset the long leg's, leaving you with pure directional Delta at lower cost. You give up the uncapped upside — which rarely materializes statistically — for a defined-risk, ROI-optimized structure.</p>
</div>

<h3 class="block-title">Strike Selection for Debit Spreads</h3>
<ul>
  <li><strong>Spread width</strong>: $5 is common. Wider = higher max gain but higher cost. Narrower = lower cost but lower max gain.</li>
  <li><strong>Long leg</strong>: ATM or slightly ITM (Delta 0.40–0.50).</li>
  <li><strong>Short leg</strong>: one strike OTM (Delta 0.20–0.30).</li>
  <li><strong>DTE</strong>: 30–60 days. Long enough for the thesis to play out, short enough to avoid excessive Theta.</li>
</ul>

<h3 class="block-title">When to Use Debit Spreads</h3>
<ul>
  <li><strong>Low IV environment</strong> — options are cheap; buying is favored.</li>
  <li><strong>Directional conviction</strong> — you expect a specific price move.</li>
  <li><strong>Defined risk required</strong> — you cannot afford uncapped loss.</li>
  <li><strong>Capital efficiency</strong> — spreads free up capital vs. naked long options.</li>
</ul>

<div class="callout warning">
  <div class="callout-title">⚠ The Spread Trap — Early Assignment</div>
  <p>Debit spreads have a hidden risk: <strong>early assignment on the short leg</strong> if it goes deep ITM. If your short call is exercised (e.g., into ex-dividend), you must deliver shares while your long call is still live. <strong>Mitigation:</strong> close the spread before expiration if either leg is ITM; never hold a spread into expiration weekend.</p>
</div>

<h3 class="block-title">Exiting Debit Spreads</h3>
<ol>
  <li><strong>Take profit</strong> at 50% of max gain — don't wait for the last dollar.</li>
  <li><strong>Cut loss</strong> at 50% of max loss — preserve capital for the next trade.</li>
  <li><strong>Close before expiration</strong> if ITM — avoid exercise/assignment complications.</li>
  <li><strong>Roll up</strong> if winning — close current spread, open a higher-strike spread.</li>
</ol>
`,
      checklist: [
        'Construct a bull call spread and a bear put spread',
        'Calculate net debit, max loss, max gain, breakeven, and max ROI',
        'Articulate why debit spreads neutralize Theta and Vega vs naked longs',
        'Manage the early assignment risk on the short leg'
      ]
    },

    {
      id: 'L20', title: 'Credit Spreads — Bull Put & Bear Call', tag: 'spread',
      subtitle: 'Sell an option, buy a further option — collect premium, defined risk',
      body: `
<p class="lead">A credit spread is the mirror of a debit spread: sell an option and buy a further-out option of the same type and expiration. You <strong>receive</strong> a net credit. The long leg caps the risk of the short leg. Risk is capped to spread width minus credit; reward is capped to the credit received.</p>

<h3 class="block-title">Bull Put Spread (Put Credit Spread)</h3>
<p><strong>Construction:</strong> Sell a higher-strike put + buy a lower-strike put, same expiration. Net credit. Bullish/neutral.</p>

<div class="greek-pills">
  <span class="greek-pill positive"><span class="symbol">Δ</span> Delta +</span>
  <span class="greek-pill negative"><span class="symbol">Γ</span> Gamma −</span>
  <span class="greek-pill positive"><span class="symbol">Θ</span> Theta +</span>
  <span class="greek-pill negative"><span class="symbol">ν</span> Vega −</span>
</div>

<p class="example"><div class="example-label">Bull Put Spread Example</div>
XYZ at $50. Sell 1 XYZ Apr 45 put @ $1.00, buy 1 XYZ Apr 40 put @ $0.30.<br>
<strong>Net credit</strong>: $1.00 − $0.30 = <strong>$0.70 × 100 = $70</strong><br>
<strong>Max gain</strong>: $70 (the credit, if XYZ closes above $45)<br>
<strong>Max loss</strong>: ($45 − $40) × 100 − $70 = <strong>$430</strong><br>
<strong>Breakeven</strong>: $45 − $0.70 = <strong>$44.30</strong><br>
<strong>Max ROI</strong>: $70 / $430 = <strong>16% (in 30 days)</strong>
</p>

<h3 class="block-title">Bear Call Spread (Call Credit Spread)</h3>
<p><strong>Construction:</strong> Sell a lower-strike call + buy a higher-strike call, same expiration. Net credit. Bearish/neutral.</p>

<p class="example"><div class="example-label">Bear Call Spread Example</div>
XYZ at $50. Sell 1 XYZ Apr 55 call @ $1.00, buy 1 XYZ Apr 60 call @ $0.30.<br>
<strong>Net credit</strong>: $1.00 − $0.30 = <strong>$0.70 × 100 = $70</strong><br>
<strong>Max gain</strong>: $70 (if XYZ closes below $55)<br>
<strong>Max loss</strong>: ($60 − $55) × 100 − $70 = <strong>$430</strong><br>
<strong>Breakeven</strong>: $55 + $0.70 = <strong>$55.70</strong>
</p>

<h3 class="block-title">Credit Spreads vs Naked Premium Selling</h3>
<table class="data">
  <thead><tr><th>Dimension</th><th>Naked Short Put</th><th>Bull Put Spread</th></tr></thead>
  <tbody>
    <tr><td>Premium received</td><td class="pos">$100</td><td class="mono">$70</td></tr>
    <tr><td>Max loss</td><td class="neg">Strike − Premium (e.g., $4,400)</td><td class="pos">$430 (capped)</td></tr>
    <tr><td>Capital required</td><td class="neg">$4,400 (cash-secured)</td><td class="pos">$430 (margin)</td></tr>
    <tr><td>Return on capital</td><td class="mono">2.3%</td><td class="pos">16%</td></tr>
    <tr><td>Tail risk</td><td class="neg">Yes — gap risk</td><td class="pos">Defined</td></tr>
    <tr><td>Gamma risk</td><td class="neg">High (single leg)</td><td class="pos">Lower (long leg offsets)</td></tr>
  </tbody>
</table>

<div class="callout success">
  <div class="callout-title">✓ Why Credit Spreads Are the Pro's Tool</div>
  <p>You give up ~30% of the premium to cap risk by 90%. Return on capital increases 5–10× because margin requirement drops from full strike to spread width. <strong>This is the single most important upgrade</strong> from retail premium selling to institutional premium selling.</p>
</div>

<h3 class="block-title">Strike Selection for Credit Spreads</h3>
<ul>
  <li><strong>Short leg</strong>: OTM, 0.20–0.30 Delta. 70–80% probability of profit.</li>
  <li><strong>Long leg</strong>: $5 below (puts) or above (calls) the short leg.</li>
  <li><strong>DTE</strong>: 30–45 days. Theta acceleration window.</li>
  <li><strong>IV</strong>: target IV Rank &gt; 30 — sell rich premium.</li>
</ul>

<h3 class="block-title">Credit Spread Management</h3>
<ol>
  <li><strong>Take profit at 50%</strong> of credit received — the easiest, safest exit.</li>
  <li><strong>Hold to expiration</strong> only if both legs are safely OTM and you're willing to accept Gamma risk in the final week.</li>
  <li><strong>Cut loss at 200% of credit</strong> — i.e., if you received $70, exit if the spread costs $140 to close.</li>
  <li><strong>Roll the spread</strong> if approached — close, open a new one at a safer strike or later DTE.</li>
</ol>

<div class="callout warning">
  <div class="callout-title">⚠ The Credit Spread Trap</div>
  <p>Credit spreads have <strong>negative skew</strong>: you win 70% of the time for $70, lose 30% of the time for $430. One loss wipes out six wins. <strong>Position sizing is critical</strong> — never allocate more than 2% of account to a single credit spread, even though the defined-risk cap seems small.</p>
</div>

<div class="callout pro">
  <div class="callout-title">🏛️ Institutional Insight</div>
  <p>Credit spreads are the building block of <strong>iron condors</strong> (bull put spread + bear call spread = neutral premium collection) and <strong>iron butterflies</strong> (ATM short straddle + wings). Master the single credit spread first; the multi-leg structures are just combinations.</p>
</div>

<h3 class="block-title">When to Use Credit Spreads</h3>
<ul>
  <li><strong>High IV environment</strong> — sell rich premium.</li>
  <li><strong>Neutral to mildly directional view</strong> — you have a range, not a target.</li>
  <li><strong>Defined risk required</strong> — you cannot accept uncapped loss.</li>
  <li><strong>Capital efficiency</strong> — you want high return on margin.</li>
  <li><strong>Systematic income</strong> — running monthly spreads for yield.</li>
</ul>
`,
      checklist: [
        'Construct bull put and bear call credit spreads',
        'Calculate net credit, max gain, max loss, breakeven, and max ROI',
        'Articulate the negative-skew profile (70% win / 30% loss ratio)',
        'Apply position sizing: max 2% of account per credit spread'
      ]
    },

    {
      id: 'L21', title: 'Calendar Spreads', tag: 'spread',
      subtitle: 'Sell front-month, buy back-month — Theta and volatility skew play',
      body: `
<p class="lead">A calendar spread (time spread) sells a near-term option and buys a longer-term option at the same strike. It profits from the <strong>accelerated Theta decay</strong> of the front leg relative to the back leg, and from <strong>Vega expansion</strong> if IV rises. It is a neutral-volatility, time-decay play.</p>

<h3 class="block-title">Construction</h3>
<ol>
  <li><strong>Sell 1 front-month option</strong> (e.g., 30 DTE) at strike K.</li>
  <li><strong>Buy 1 back-month option</strong> (e.g., 60 DTE) at the same strike K.</li>
  <li><strong>Net debit</strong> — back-month costs more than front-month credit.</li>
</ol>

<div class="greek-pills">
  <span class="greek-pill mono"><span class="symbol">Δ</span> Delta ~0 (ATM)</span>
  <span class="greek-pill positive"><span class="symbol">Γ</span> Gamma + front (short Gamma)</span>
  <span class="greek-pill positive"><span class="symbol">Θ</span> Theta + (net positive)</span>
  <span class="greek-pill positive"><span class="symbol">ν</span> Vega + (net long vol)</span>
</div>

<h3 class="block-title">Risk Profile</h3>
<table class="data">
  <thead><tr><th>Metric</th><th>Value</th></tr></thead>
  <tbody>
    <tr><td>Max Risk</td><td class="neg mono">Net debit paid</td></tr>
    <tr><td>Max Reward</td><td class="pos mono">Variable — maximized if stock pins at strike at front expiration</td></tr>
    <tr><td>Breakeven</td><td class="mono">Two breakevens (above and below strike) — varies with IV</td></tr>
    <tr><td>Strategy Type</td><td class="mono">Theta / Vega play</td></tr>
  </tbody>
</table>

<h3 class="block-title">Why Calendar Spreads Work</h3>
<p>The front-month option decays faster than the back-month option (Theta is non-linear — see Lesson 12). At front expiration, the short leg is gone; you keep the long leg with most of its value intact. The ideal scenario: stock pins at the strike on front expiration, maximizing the differential decay.</p>

<p class="example"><div class="example-label">Calendar Spread Example</div>
XYZ at $50. Sell 1 XYZ 30-DTE 50 call @ $1.50, buy 1 XYZ 60-DTE 50 call @ $2.50.<br>
<strong>Net debit</strong>: $2.50 − $1.50 = <strong>$1.00 × 100 = $100</strong><br>
<strong>If XYZ is at $50 at front expiration</strong>: short call = $0, long call still has ~$1.80 of value. Profit = ($1.80 − $1.00) × 100 = <strong>$80</strong>.<br>
<strong>If XYZ moves away from $50</strong>: both legs lose value, but the long leg retains more. Max loss ≈ $100 (the debit).
</p>

<h3 class="block-title">Calendar Spread Variants</h3>
<ul>
  <li><strong>Single calendar</strong>: 1 front vs 1 back. Standard.</li>
  <li><strong>Double calendar</strong>: two strikes (e.g., 45 and 55) to widen the profit zone.</li>
  <li><strong>Diagonal calendar</strong>: different strikes as well as expirations.</li>
  <li><strong>Reverse calendar</strong>: buy front, sell back — long Gamma, short Vega (rare; for IV crush plays).</li>
</ul>

<h3 class="block-title">Calendar Spread Greeks</h3>
<table class="data">
  <thead><tr><th>Greek</th><th>Sign</th><th>Behavior</th></tr></thead>
  <tbody>
    <tr><td>Delta</td><td class="mono">~0 (ATM)</td><td>Neutral at strike; tilts with stock move</td></tr>
    <tr><td>Gamma</td><td class="mono">Mixed</td><td>Short front Gamma, long back Gamma — net near zero</td></tr>
    <tr><td>Theta</td><td class="pos">Positive</td><td>Front decays faster than back</td></tr>
    <tr><td>Vega</td><td class="pos">Positive</td><td>Long back-month = long volatility</td></tr>
  </tbody>
</table>

<div class="callout pro">
  <div class="callout-title">🏛️ Institutional Insight</div>
  <p>Calendar spreads are the professional's <strong>low-IV income play</strong>. When IV Rank is &lt; 30 and you want to sell premium but options are cheap, calendars let you collect Theta while being long Vega (in case IV rises). It's the mirror of credit spreads: credit spreads are short Vega in high IV; calendars are long Vega in low IV.</p>
</div>

<h3 class="block-title">When to Use Calendar Spreads</h3>
<ul>
  <li><strong>Low IV environment</strong> — front-month premium is thin, but you're long back-month Vega.</li>
  <li><strong>Neutral view on the underlying</strong> — you expect price pinning near the strike.</li>
  <li><strong>Earnings cycle</strong> — sell the front-month (post-earnings) call, buy the back-month to capture IV crush differentially.</li>
  <li><strong>Term-structure dislocation</strong> — when front IV is unusually high vs back IV.</li>
</ul>

<div class="callout warning">
  <div class="callout-title">⚠ Calendar Spread Risks</div>
  <p>Three risks to monitor: (1) <strong>Directional move</strong> — if the stock moves away from the strike, both legs lose value. (2) <strong>IV collapse</strong> — even though you're net long Vega, a sharp IV drop hurts the back leg more. (3) <strong>Pin risk</strong> — if you hold through front expiration and the stock is exactly at the strike, exercise/assignment mechanics get messy. Close before expiration.</p>
</div>

<h3 class="block-title">Calendar Spread Management</h3>
<ol>
  <li><strong>Close at front expiration</strong> — never hold through the front-leg expiration weekend.</li>
  <li><strong>Take profit at 50% of debit</strong> — typical target.</li>
  <li><strong>Roll the long leg</strong> if the thesis is intact — close front, sell a new front, keep the long as the new back.</li>
  <li><strong>Cut loss if stock moves more than ±5%</strong> — the pinning thesis has failed.</li>
</ol>
`,
      checklist: [
        'Construct a calendar spread (sell front, buy back at same strike)',
        'Articulate why front-month decays faster than back-month',
        'Identify the optimal environment (low IV, neutral view)',
        'Manage the three risks: directional, IV collapse, pin'
      ]
    },

    {
      id: 'L22', title: 'Diagonal Spreads', tag: 'spread',
      subtitle: 'Different strike + different expiration — directional Theta play',
      body: `
<p class="lead">A diagonal spread combines elements of vertical and calendar spreads: the legs differ in <strong>both strike and expiration</strong>. The classic diagonal: long a longer-dated ITM option, short a shorter-dated OTM option. It captures Theta decay while maintaining directional exposure.</p>

<h3 class="block-title">Bull Call Diagonal</h3>
<p><strong>Construction:</strong> Buy a longer-dated ITM call + sell a shorter-dated OTM call. Net debit. Bullish.</p>

<p class="example"><div class="example-label">Bull Call Diagonal Example</div>
XYZ at $50. Buy 1 XYZ 90-DTE 45 call @ $7.00, sell 1 XYZ 30-DTE 55 call @ $0.80.<br>
<strong>Net debit</strong>: $7.00 − $0.80 = <strong>$6.20 × 100 = $620</strong><br>
<strong>Behavior</strong>: short call decays in 30 days; long call retains most value.<br>
<strong>After 30 days</strong>: if XYZ is below $55, short expires worthless, you keep premium + long call.<br>
<strong>Then sell another 30-DTE call</strong> against the same long leg — generating monthly income.
</p>

<h3 class="block-title">Greeks of a Diagonal</h3>
<table class="data">
  <thead><tr><th>Greek</th><th>Sign</th><th>Notes</th></tr></thead>
  <tbody>
    <tr><td>Delta</td><td class="pos">Positive</td><td>Net bullish — long leg dominates</td></tr>
    <tr><td>Gamma</td><td class="mono">Mixed</td><td>Short front Gamma, long back Gamma</td></tr>
    <tr><td>Theta</td><td class="pos">Positive</td><td>Front decays faster than back</td></tr>
    <tr><td>Vega</td><td class="pos">Positive</td><td>Long back-month = net long vol</td></tr>
  </tbody>
</table>

<h3 class="block-title">Why Diagonals Are Powerful</h3>
<ul>
  <li><strong>Directional Theta</strong> — you earn Theta (like a covered call) while being long Delta.</li>
  <li><strong>Capital efficiency</strong> — the long ITM call substitutes for 100 shares at a fraction of the cost.</li>
  <li><strong>Roll-able</strong> — after each short leg expires, sell another. Like a covered call on a LEAPS proxy.</li>
  <li><strong>Defined risk</strong> — max loss is the net debit.</li>
</ul>

<div class="callout pro">
  <div class="callout-title">🏛️ Institutional Insight</div>
  <p>The diagonal is the professional's <strong>"poor man's covered call."</strong> Instead of buying 100 shares of AAPL for $19,000, buy a deep ITM 1-year LEAPS call for $5,000 — high Delta (0.80+), low extrinsic value — and sell monthly OTM calls against it. You capture most of the covered-call income with 1/4 the capital. The trade-off: LEAPS Theta (small but non-zero) and LEAPS Vega (real exposure).</p>
</div>

<h3 class="block-title">Diagonal Variants</h3>
<ul>
  <li><strong>Bull call diagonal</strong> — long ITM call + short OTM call. Bullish.</li>
  <li><strong>Bear put diagonal</strong> — long ITM put + short OTM put. Bearish.</li>
  <li><strong>Double diagonal</strong> — two diagonals at different strikes (like a double calendar but with vertical component).</li>
  <li><strong>Reverse diagonal</strong> — short long-dated, buy short-dated. For IV crush or specific term-structure trades.</li>
</ul>

<h3 class="block-title">Strike Selection for Diagonals</h3>
<ul>
  <li><strong>Long leg</strong>: deep ITM, 0.70+ Delta, 90+ DTE. High intrinsic, low extrinsic (substitute for stock).</li>
  <li><strong>Short leg</strong>: OTM, 0.20–0.30 Delta, 30 DTE. Standard covered-call-like premium.</li>
  <li><strong>Width</strong>: as wide as feasible to give the short leg room to stay OTM.</li>
</ul>

<h3 class="block-title">Diagonal Management</h3>
<ol>
  <li><strong>Let short expire worthless</strong> — standard outcome, then sell the next month's call.</li>
  <li><strong>Roll the short</strong> if approached — close, sell a new later-DTE OTM call.</li>
  <li><strong>Close the long</strong> when its Theta starts to accelerate (~60 DTE remaining) or thesis changes.</li>
  <li><strong>Take profits on the long</strong> — the LEAPS will gain value if the stock rises; don't hold to expiration.</li>
</ol>

<div class="callout warning">
  <div class="callout-title">⚠ Diagonal Risks</div>
  <p>Three risks: (1) <strong>Stock moves below long leg's strike</strong> — Delta collapses,Theta accelerates on the long. (2) <strong>IV crush</strong> — the long LEAPS has substantial Vega; an IV drop hurts. (3) <strong>Deep ITM long leg early exercise</strong> — if the long call is deep ITM near a dividend, you may want to exercise to capture the dividend. Manage actively.</p>
</div>

<h3 class="block-title">Comparison: Covered Call vs Diagonal</h3>
<table class="data">
  <thead><tr><th>Dimension</th><th>Covered Call</th><th>Diagonal</th></tr></thead>
  <tbody>
    <tr><td>Capital required</td><td class="neg">Full stock value ($19K for AAPL)</td><td class="pos">LEAPS premium ($5K)</td></tr>
    <tr><td>Income</td><td class="pos">Full call premium</td><td class="mono">Slightly less (LEAPS Theta drag)</td></tr>
    <tr><td>Dividends</td><td class="pos">Yes</td><td class="neg">No (call holder doesn't receive dividends)</td></tr>
    <tr><td>Voting rights</td><td class="pos">Yes</td><td class="neg">No</td></tr>
    <tr><td>Vega exposure</td><td class="pos">None</td><td class="neg">Yes — long Vega</td></tr>
    <tr><td>Max loss</td><td class="neg">Stock cost − premium</td><td class="pos">LEAPS debit</td></tr>
    <tr><td>Capital efficiency</td><td class="mono">1×</td><td class="pos">~4×</td></tr>
  </tbody>
</table>
`,
      checklist: [
        'Construct a bull call diagonal (long ITM LEAPS + short OTM monthly)',
        'Identify the "poor man\'s covered call" use case',
        'Calculate the capital efficiency vs. traditional covered call',
        'Manage the three risks: deep ITM collapse, IV crush, dividend exercise'
      ]
    }

  ]
}
,

/* ===========================================================================
   MODULE 5 — ADVANCED MULTI-LEG STRATEGIES
   =========================================================================== */
{
  id: 'm5', title: 'Advanced Multi-Leg', icon: '🦅', subtitle: 'Condors, Butterflies, Straddles, Collars',
  lessons: [

    {
      id: 'L23', title: 'Long Straddle & Long Strangle', tag: 'advanced',
      subtitle: 'Buy call + buy put — profit from big moves in either direction',
      body: `
<p class="lead">A long straddle buys an ATM call and an ATM put at the same strike and expiration. A long strangle is the cheaper variant: OTM call + OTM put. Both are <strong>long volatility</strong> plays — you profit from a big move in either direction, regardless of sign.</p>

<h3 class="block-title">Long Straddle Construction</h3>
<ol>
  <li><strong>Buy 1 ATM call</strong> at strike K.</li>
  <li><strong>Buy 1 ATM put</strong> at strike K, same expiration.</li>
  <li><strong>Net debit</strong> — pay both premiums.</li>
</ol>

<div class="greek-pills">
  <span class="greek-pill mono"><span class="symbol">Δ</span> Delta ~0 (call + put cancel)</span>
  <span class="greek-pill positive"><span class="symbol">Γ</span> Gamma + (both legs long)</span>
  <span class="greek-pill negative"><span class="symbol">Θ</span> Theta − (both legs decay)</span>
  <span class="greek-pill positive"><span class="symbol">ν</span> Vega ++ (both legs long vol)</span>
</div>

<h3 class="block-title">Risk Profile</h3>
<table class="data">
  <thead><tr><th>Metric</th><th>Straddle</th><th>Strangle</th></tr></thead>
  <tbody>
    <tr><td>Max Risk</td><td class="neg mono">Sum of both premiums</td><td class="neg mono">Sum of both premiums (lower)</td></tr>
    <tr><td>Max Reward</td><td class="pos mono">Uncapped (either direction)</td><td class="pos mono">Uncapped (either direction)</td></tr>
    <tr><td>Breakeven</td><td class="mono">K ± total premium</td><td class="mono">Call strike + total / Put strike − total</td></tr>
    <tr><td>Best Environment</td><td class="mono">Low IV, expecting vol expansion</td><td class="mono">Low IV, expecting larger move</td></tr>
  </tbody>
</table>

<p class="example"><div class="example-label">Long Straddle Example</div>
XYZ at $50. Buy 1 XYZ Apr 50 call @ $3.00, buy 1 XYZ Apr 50 put @ $2.50.<br>
<strong>Net debit</strong>: $3.00 + $2.50 = <strong>$5.50 × 100 = $550</strong><br>
<strong>Breakevens</strong>: $50 ± $5.50 = <strong>$44.50 and $55.50</strong><br>
<strong>If XYZ rises to $60</strong>: call = $10, put = $0. Profit = ($10 − $3) × 100 − $250 = <strong>$450</strong>.<br>
<strong>If XYZ stays at $50</strong>: both expire worthless. Loss = <strong>−$550</strong>.
</p>

<h3 class="block-title">When to Use Long Straddles</h3>
<ul>
  <li><strong>Low IV environment</strong> — options are cheap; Vega expansion probable.</li>
  <li><strong>Binary event expected</strong> — earnings, FDA, lawsuit verdict, Fed decision. (But see IV Crush warning below.)</li>
  <li><strong>Range breakout anticipated</strong> — technical compression (Bollinger Band squeeze) preceding expansion.</li>
  <li><strong>Directional uncertainty</strong> — you expect a big move but don't know which way.</li>
</ul>

<div class="callout warning">
  <div class="callout-title">⚠ The Straddle Trap — IV Crush</div>
  <p>Long straddles into earnings are the classic retail trap. IV is at peak pre-announcement; even a 5% stock move may not breach the breakevens after IV crush. <strong>Rule:</strong> if buying a straddle for earnings, do it 4–6 weeks <em>before</em> the announcement, when IV is still normal. Or buy a straddle <em>after</em> earnings IV crush, betting on mean reversion of volatility.</p>
</div>

<div class="callout pro">
  <div class="callout-title">🏛️ Institutional Insight</div>
  <p>The professional straddle is the <strong>gamma scalping</strong> trade. Buy an ATM straddle, then trade the underlying against it: when the stock rises, sell some shares (capture Gamma gain); when it falls, buy back. Each oscillation locks in a small profit. This converts Gamma into cash, paying for Theta. The math works when realized volatility &gt; implied volatility — i.e., when the market moves more than the option price implied.</p>
</div>

<h3 class="block-title">Long Strangle — The Cheaper Variant</h3>
<p>Same logic, but legs are OTM instead of ATM:</p>
<ul>
  <li><strong>Lower cost</strong> — both premiums are smaller.</li>
  <li><strong>Wider breakevens</strong> — needs a bigger move to profit.</li>
  <li><strong>Lower Gamma</strong> — OTM options have less convexity.</li>
  <li><strong>Higher breakeven requirement</strong> — typically needs ±7–10% move vs ±5% for straddle.</li>
</ul>

<h3 class="block-title">Exiting Long Straddles</h3>
<ol>
  <li><strong>Close both legs</strong> when the move materializes — don't wait for expiration.</li>
  <li><strong>Sell the winning leg</strong>, keep the losing leg if you expect a reversal.</li>
  <li><strong>Cut losses</strong> at 50% of debit if the move doesn't happen by ~21 DTE.</li>
  <li><strong>Avoid expiration</strong> — Theta acceleration in final week will kill residual value.</li>
</ol>
`,
      checklist: [
        'Construct a long straddle (ATM call + ATM put) and long strangle (OTM call + OTM put)',
        'Calculate net debit, breakevens, and max loss',
        'Identify the IV crush trap when buying straddles into earnings',
        'Describe gamma scalping as the institutional use of long straddles'
      ]
    },

    {
      id: 'L24', title: 'Short Straddle & Short Strangle', tag: 'advanced',
      subtitle: 'Sell ATM call + sell ATM put — income, but UNCAPPED risk',
      body: `
<p class="lead">The short straddle sells an ATM call and an ATM put at the same strike. The short strangle is the OTM variant. Both collect double premium but expose you to <strong>uncapped risk in either direction</strong>. This is a high-income, high-risk strategy that should only be done as part of a defined-risk structure (iron butterfly, iron condor).</p>

<h3 class="block-title">Short Straddle Construction</h3>
<ol>
  <li><strong>Sell 1 ATM call</strong> at strike K.</li>
  <li><strong>Sell 1 ATM put</strong> at strike K, same expiration.</li>
  <li><strong>Net credit</strong> — receive both premiums.</li>
</ol>

<div class="greek-pills">
  <span class="greek-pill mono"><span class="symbol">Δ</span> Delta ~0</span>
  <span class="greek-pill negative"><span class="symbol">Γ</span> Gamma − − (double negative)</span>
  <span class="greek-pill positive"><span class="symbol">Θ</span> Theta ++ (double positive)</span>
  <span class="greek-pill negative"><span class="symbol">ν</span> Vega − − (double negative)</span>
</div>

<h3 class="block-title">Risk Profile</h3>
<table class="data">
  <thead><tr><th>Metric</th><th>Short Straddle</th><th>Short Strangle</th></tr></thead>
  <tbody>
    <tr><td>Max Risk</td><td class="neg mono">UNCAPPED (either direction)</td><td class="neg mono">UNCAPPED (either direction)</td></tr>
    <tr><td>Max Reward</td><td class="pos mono">Both premiums (highest)</td><td class="pos mono">Both premiums (lower)</td></tr>
    <tr><td>Breakeven</td><td class="mono">K ± total premium</td><td class="mono">Call strike + total / Put strike − total</td></tr>
    <tr><td>Best Environment</td><td class="mono">High IV, expecting pinning</td><td class="mono">High IV, expecting range</td></tr>
  </tbody>
</table>

<div class="callout danger">
  <div class="callout-title">⚠ NEVER Trade Naked Short Straddles</div>
  <p>The naked short straddle is the strategy that destroyed Long-Term Capital Management in 1998 and has destroyed countless retail accounts since. Uncapped risk in <em>both</em> directions. A single earnings gap, FDA rejection, or geopolitical event can produce a 500%+ loss. <strong>If you want to sell a straddle, do it as an iron butterfly</strong> — buy wings to cap risk.</p>
</div>

<h3 class="block-title">The Defined-Risk Version: Iron Butterfly</h3>
<p>An <strong>iron butterfly</strong> is a short straddle + protective wings:</p>
<ol>
  <li>Sell ATM straddle (sell ATM call + sell ATM put) — collect credit.</li>
  <li>Buy OTM call (higher strike) — caps upside risk.</li>
  <li>Buy OTM put (lower strike) — caps downside risk.</li>
</ol>
<p>Net credit is lower than naked straddle, but max loss is <strong>defined</strong> at wing width minus credit.</p>

<p class="example"><div class="example-label">Iron Butterfly Example</div>
XYZ at $50. Sell 50 call @ $3, sell 50 put @ $2.50, buy 55 call @ $1, buy 45 put @ $0.80.<br>
<strong>Net credit</strong>: $3 + $2.50 − $1 − $0.80 = <strong>$3.70 × 100 = $370</strong><br>
<strong>Max gain</strong>: $370 (if XYZ pins at $50)<br>
<strong>Max loss</strong>: ($55 − $50) × 100 − $370 = <strong>$130</strong> (defined!)<br>
<strong>Breakevens</strong>: $50 ± $3.70 = $46.30 and $53.70
</p>

<h3 class="block-title">When (Defined-Risk) Short Volatility Makes Sense</h3>
<ul>
  <li><strong>High IV environment</strong> — IV Rank &gt; 50, sell rich premium.</li>
  <li><strong>Neutral directional view</strong> — expect range-bound trading.</li>
  <li><strong>Event has passed</strong> — sell post-earnings IV crush.</li>
  <li><strong>Pinning expectation</strong> — stock gravitating to a strike near expiration (max pain).</li>
</ul>

<div class="callout pro">
  <div class="callout-title">🏛️ Institutional Insight</div>
  <p>Professionals <em>always</em> pair short straddles with protective wings. The iron butterfly captures ~70% of the straddle's premium for 10% of the risk. The unprotected short straddle is a retail ego trade — "I'm brave enough to do it" — that statistically blows up accounts within 5 years.</p>
</div>

<h3 class="block-title">Pin Risk and Max Pain</h3>
<p>Near expiration, stocks tend to <strong>pin</strong> at strikes with large open interest — the "max pain" point where option buyers collectively lose the most. This phenomenon, driven by dealer hedging, makes short straddles/strangles attractive in the final week if you can identify the pin strike. But pin risk cuts both ways: if the stock doesn't pin, the short straddle's Gamma explodes in the final days.</p>
`,
      checklist: [
        'Construct a short straddle and short strangle',
        'Identify the uncapped risk and why naked short straddles are forbidden',
        'Build the iron butterfly as the defined-risk alternative',
        'Apply the max-pain / pin-strike concept in the final week'
      ]
    },

    {
      id: 'L25', title: 'Iron Condor', tag: 'advanced',
      subtitle: 'Bull put spread + bear call spread — defined-risk neutral premium selling',
      body: `
<p class="lead">The iron condor is the institutional workhorse of neutral premium selling. It combines a <strong>bull put spread</strong> (below) and a <strong>bear call spread</strong> (above) at the same expiration. You collect double credit, risk is defined on both sides, and you profit if the stock stays within your range.</p>

<h3 class="block-title">Construction</h3>
<ol>
  <li><strong>Buy 1 OTM put</strong> (lowest strike, P1) — protective put wing.</li>
  <li><strong>Sell 1 OTM put</strong> (P2, above P1) — short put leg.</li>
  <li><strong>Sell 1 OTM call</strong> (C2, above current stock) — short call leg.</li>
  <li><strong>Buy 1 OTM call</strong> (C1, above C2) — protective call wing.</li>
</ol>
<p>All four legs same expiration. Net credit received.</p>

<div class="greek-pills">
  <span class="greek-pill mono"><span class="symbol">Δ</span> Delta ~0</span>
  <span class="greek-pill negative"><span class="symbol">Γ</span> Gamma −</span>
  <span class="greek-pill positive"><span class="symbol">Θ</span> Theta +</span>
  <span class="greek-pill negative"><span class="symbol">ν</span> Vega −</span>
</div>

<h3 class="block-title">Risk Profile</h3>
<table class="data">
  <thead><tr><th>Metric</th><th>Value</th></tr></thead>
  <tbody>
    <tr><td>Max Risk</td><td class="neg mono">Wing width − net credit (defined)</td></tr>
    <tr><td>Max Reward</td><td class="pos mono">Net credit received</td></tr>
    <tr><td>Breakevens</td><td class="mono">P2 − credit / C2 + credit</td></tr>
    <tr><td>Strategy Type</td><td class="mono">Defined-risk premium collection</td></tr>
  </tbody>
</table>

<p class="example"><div class="example-label">Iron Condor Example — SPX</div>
SPX at 4500. IV Rank 60%. Sell 30-DTE condor:<br>
Buy 4400 put @ $1.50, sell 4450 put @ $3.00, sell 4550 call @ $3.00, buy 4600 call @ $1.50.<br>
<strong>Net credit</strong>: $3 + $3 − $1.50 − $1.50 = <strong>$3.00 × 100 = $300</strong><br>
<strong>Max gain</strong>: $300 (if SPX stays 4450–4550)<br>
<strong>Max loss</strong>: (wing width − credit) × 100 = ($50 − $3) × 100 = <strong>$4,700</strong> (defined)<br>
<strong>Breakevens</strong>: 4450 − $3 = 4447 / 4550 + $3 = 4553<br>
<strong>POP (probability of profit)</strong>: ~70% (full) / ~85% (partial)
</p>

<h3 class="block-title">Why Iron Condors Are the Pro's Default</h3>
<div class="callout success">
  <div class="callout-title">✓ Institutional Properties</div>
  <p>Defined risk on both sides · Delta-neutral · Positive Theta · Negative Vega (great for high IV) · Capital-efficient (margin = max loss) · Statistical edge (volatility risk premium) · Symmetric risk/reward.</p>
</div>

<h3 class="block-title">Strike Selection</h3>
<table class="data">
  <thead><tr><th>Style</th><th>Short Strikes</th><th>Credit</th><th>POP</th><th>Best When</th></tr></thead>
  <tbody>
    <tr><td>Conservative</td><td class="mono">10 Delta</td><td class="mono">Lower</td><td class="pos mono">~80%</td><td>Want high win rate</td></tr>
    <tr><td>Balanced</td><td class="mono">16 Delta (1 stdev)</td><td class="mono">Moderate</td><td class="mono">~70%</td><td>Standard institutional</td></tr>
    <tr><td>Aggressive</td><td class="mono">30 Delta</td><td class="pos mono">Higher</td><td class="neg mono">~50%</td><td>Want more income</td></tr>
  </tbody>
</table>

<div class="callout pro">
  <div class="callout-title">🏛️ The 16-Delta / 1 Standard Deviation Rule</div>
  <p>The institutional default is to place short strikes at the <strong>16-Delta level</strong> — 1 standard deviation away from current price. Statistically, this gives ~68% probability the stock stays within the range (within 1 stdev). Combined with the credit, POP is ~70–75%. This is the sweet spot between premium income and win rate.</p>
</div>

<h3 class="block-title">Iron Condor Management</h3>
<ol>
  <li><strong>Take profit at 50% of credit</strong> — standard exit. Don't wait for the last dollar; the Gamma risk in the final weeks isn't worth it.</li>
  <li><strong>Stop-loss at 200% of credit</strong> — if you collected $300, exit if it costs $600 to close. Defined risk doesn't mean hold to max loss.</li>
  <li><strong>Roll the losing side</strong> — if the stock approaches one short strike, roll that side down/up and out. Converts the condor into an iron butterfly or calendar-like structure.</li>
  <li><strong>Close at 21 DTE</strong> — exit before Gamma explodes in the final 3 weeks.</li>
</ol>

<div class="callout warning">
  <div class="callout-title">⚠ The Iron Condor Trap</div>
  <p>Iron condors have <strong>negative skew</strong>: win 70% of the time for $300, lose 30% of the time for $4,700 (15× the win). One loss wipes out 15 wins. <strong>Position sizing is non-negotiable</strong>: max 2–3% of account per condor. A $100K account should risk no more than $2,000–$3,000 per condor.</p>
</div>

<h3 class="block-title">Iron Condor vs. Iron Butterfly</h3>
<table class="data">
  <thead><tr><th></th><th>Iron Condor</th><th>Iron Butterfly</th></tr></thead>
  <tbody>
    <tr><td>Short strikes</td><td class="mono">OTM (two different)</td><td class="mono">ATM (same strike)</td></tr>
    <tr><td>Credit</td><td class="mono">Moderate</td><td class="pos">Higher</td></tr>
    <tr><td>Max gain probability</td><td class="pos">Higher (wider zone)</td><td class="neg">Lower (must pin exactly)</td></tr>
    <tr><td>Breakevens</td><td class="mono">Wider apart</td><td class="mono">Narrower</td></tr>
    <tr><td>Best environment</td><td class="mono">Range-bound, neutral</td><td class="mono">Pinning expectation, high IV</td></tr>
  </tbody>
</table>

<h3 class="block-title">When to Use Iron Condors</h3>
<ul>
  <li><strong>High IV environment</strong> — IV Rank &gt; 50, premium is rich.</li>
  <li><strong>Neutral view</strong> — no strong directional bias.</li>
  <li><strong>Index underlyings</strong> — SPX, RUT, NDX (European-style, no early assignment, cash-settled).</li>
  <li><strong>30–45 DTE</strong> — institutional Theta/Gamma sweet spot.</li>
  <li><strong>Systematic monthly income</strong> — repeat with mechanical rules.</li>
</ul>
`,
      checklist: [
        'Construct an iron condor: 4 legs, defined risk, net credit',
        'Calculate max loss (wing width − credit), max gain (credit), and breakevens',
        'Apply the 16-Delta / 1 standard deviation strike selection rule',
        'Manage: 50% profit take, 200% stop-loss, 21 DTE exit'
      ]
    },

    {
      id: 'L26', title: 'Iron Butterfly', tag: 'advanced',
      subtitle: 'Short ATM straddle + protective wings — maximum credit, narrow profit zone',
      body: `
<p class="lead">The iron butterfly is the high-income variant of the iron condor. Instead of two OTM short strikes, the iron fly sells an ATM straddle (single strike) and protects with OTM wings on both sides. Higher credit, narrower profit zone, ideal for high-IV environments with pinning expectation.</p>

<h3 class="block-title">Construction</h3>
<ol>
  <li><strong>Buy 1 OTM put</strong> (lowest strike, P1) — downside wing.</li>
  <li><strong>Sell 1 ATM put + sell 1 ATM call</strong> (same strike K) — short straddle body.</li>
  <li><strong>Buy 1 OTM call</strong> (highest strike, C1) — upside wing.</li>
</ol>
<p>Net credit (higher than equivalent iron condor).</p>

<h3 class="block-title">Risk Profile</h3>
<table class="data">
  <thead><tr><th>Metric</th><th>Value</th></tr></thead>
  <tbody>
    <tr><td>Max Risk</td><td class="neg mono">Wing width − net credit (defined)</td></tr>
    <tr><td>Max Reward</td><td class="pos mono">Net credit (highest of defined-risk strategies)</td></tr>
    <tr><td>Breakevens</td><td class="mono">K ± net credit (narrow)</td></tr>
    <tr><td>Max gain condition</td><td class="mono">Stock pins exactly at strike K at expiration</td></tr>
  </tbody>
</table>

<p class="example"><div class="example-label">Iron Butterfly Example</div>
XYZ at $50. Sell 50 straddle (call $3 + put $2.50 = $5.50), buy 55 call @ $1, buy 45 put @ $0.80.<br>
<strong>Net credit</strong>: $5.50 − $1 − $0.80 = <strong>$3.70 × 100 = $370</strong><br>
<strong>Max gain</strong>: $370 (if XYZ = $50 at expiration)<br>
<strong>Max loss</strong>: ($55 − $50) × 100 − $370 = <strong>$130</strong><br>
<strong>Breakevens</strong>: $50 ± $3.70 = $46.30 and $53.70
</p>

<h3 class="block-title">Iron Fly vs Iron Condor — Trade-Off</h3>
<table class="data">
  <thead><tr><th></th><th>Iron Condor</th><th>Iron Butterfly</th></tr></thead>
  <tbody>
    <tr><td>Credit</td><td class="mono">Moderate</td><td class="pos">Higher</td></tr>
    <tr><td>POP</td><td class="pos">~70%</td><td class="mono">~50%</td></tr>
    <tr><td>Profit zone</td><td class="pos">Wider (between shorts)</td><td class="neg">Narrow (must pin)</td></tr>
    <tr><td>Breakevens</td><td class="pos">Wider apart</td><td class="neg">Tight</td></tr>
    <tr><td>Best when</td><td class="mono">Range, neutral</td><td class="mono">Pinning, max pain</td></tr>
  </tbody>
</table>

<h3 class="block-title">When to Use Iron Butterflies</h3>
<ul>
  <li><strong>High IV environment</strong> — sell maximum premium.</li>
  <li><strong>Pinning expectation</strong> — stock near a high-open-interest strike, max pain convergence.</li>
  <li><strong>Short DTE</strong> — 7–21 DTE for maximum pin effect.</li>
  <li><strong>Index options</strong> — SPX, RUT, NDX (no assignment risk, cash-settled).</li>
</ul>

<div class="callout pro">
  <div class="callout-title">🏛️ Institutional Insight</div>
  <p>The iron fly at 0DTE on SPX has become a staple institutional trade. The combination of max pin probability at expiration, defined risk, and European exercise makes it ideal for short-term premium collection on indices. Risk: extreme Gamma in the final hours — tiny moves can swing P&L by hundreds of dollars per contract.</p>
</div>

<h3 class="block-title">Iron Fly Management</h3>
<ol>
  <li><strong>Take profit fast</strong> — 25–50% of credit. Iron fly profits can evaporate in one swing.</li>
  <li><strong>Defend by rolling</strong> — if the stock breaks one wing, roll the broken side out and adjust.</li>
  <li><strong>Close before expiration</strong> — pin risk is real; assignment/exercise at the strike is messy.</li>
  <li><strong>Cut losses at 200% of credit</strong> — same as iron condor.</li>
</ol>
`,
      checklist: [
        'Construct an iron butterfly (short ATM straddle + protective wings)',
        'Compare iron fly vs iron condor credit/POP/profit zone',
        'Identify the pinning/max-pain use case',
        'Manage with fast profit-taking and 200% stop-loss'
      ]
    },

    {
      id: 'L27', title: 'Collar', tag: 'advanced',
      subtitle: 'Long stock + protective put + short call — zero-cost insurance',
      body: `
<p class="lead">A collar is a three-leg strategy: own 100 shares, buy a protective put (downside protection), and sell an OTM call (to finance the put). The result: <strong>zero-cost or low-cost downside insurance</strong> with capped upside. It is the institutional hedging workhorse for long-term equity holdings.</p>

<h3 class="block-title">Construction</h3>
<ol>
  <li><strong>Long 100 shares</strong> of the underlying.</li>
  <li><strong>Buy 1 OTM put</strong> (below current price) — downside protection.</li>
  <li><strong>Sell 1 OTM call</strong> (above current price) — finances the put.</li>
</ol>
<p>Same expiration on both options. Premium paid for put ≈ premium received for call → "zero-cost collar."</p>

<h3 class="block-title">Risk Profile</h3>
<table class="data">
  <thead><tr><th>Metric</th><th>Value</th></tr></thead>
  <tbody>
    <tr><td>Max Risk</td><td class="neg mono">Cost basis − put strike − (call premium − put premium)</td></tr>
    <tr><td>Max Reward</td><td class="pos mono">Call strike − cost basis + net credit</td></tr>
    <tr><td>Breakeven</td><td class="mono">Cost basis − net debit (or + net credit)</td></tr>
    <tr><td>Strategy Type</td><td class="mono">Hedged long stock</td></tr>
  </tbody>
</table>

<p class="example"><div class="example-label">Collar Example</div>
You own 100 AAPL at $190. Buy 180 put @ $2.50, sell 200 call @ $2.50.<br>
<strong>Net cost</strong>: $0 (zero-cost collar)<br>
<strong>If AAPL falls to $170</strong>: stock loss = −$2,000; put gain = ($180 − $170) × 100 − $250 = $750; call premium −$250 cancels put cost. Net loss = −$2,000 + $750 = <strong>−$1,000</strong> (vs −$2,000 unhedged).<br>
<strong>If AAPL rises to $210</strong>: stock gain = +$2,000; called away at $200 = $1,000 max gain. Net gain = <strong>$1,000</strong> (vs $2,000 unhedged).<br>
<strong>Breakeven</strong>: $190 (no net debit/credit)
</p>

<h3 class="block-title">Why Use a Collar</h3>
<ul>
  <li><strong>Zero-cost insurance</strong> — the call finances the put, eliminating the Theta drag of a standalone protective put.</li>
  <li><strong>Defined downside</strong> — worst-case is the put strike.</li>
  <li><strong>Concentrated stock position hedging</strong> — for executives with restricted stock, founders post-IPO lockup expiry, anyone over-concentrated.</li>
  <li><strong>Tax-efficient hedging</strong> — no need to sell the stock (avoiding capital gains) while capping downside.</li>
</ul>

<div class="callout pro">
  <div class="callout-title">🏛️ Institutional Insight</div>
  <p>Collars are the cornerstone of <strong>concentrated equity risk management</strong>. An executive with $5M in company stock can't easily sell (tax, lockup, fiduciary). A zero-cost collar: buy the 20% OTM put, sell the 20% OTM call. Worst case becomes −20%; upside capped at +20%. The position is now a defined-risk equity exposure, often required by lenders as collateral enhancement.</p>
</div>

<h3 class="block-title">Collar Variants</h3>
<ul>
  <li><strong>Zero-cost collar</strong> — put premium = call premium. Most common.</li>
  <li><strong>Debit collar</strong> — wider put protection, narrower call cap. Pay a small net debit.</li>
  <li><strong>Credit collar</strong> — narrower put protection, wider call cap. Receive a small net credit.</li>
  <li><strong>Three-way collar</strong> — add a further-OTM put sale to finance a closer put. Adds some downside risk back but cheaper.</li>
</ul>

<h3 class="block-title">Collar Strike Selection</h3>
<table class="data">
  <thead><tr><th>Goal</th><th>Put Strike</th><th>Call Strike</th><th>Net Cost</th></tr></thead>
  <tbody>
    <tr><td>Maximum protection</td><td class="mono">ATM or slightly OTM</td><td class="mono">Close to ATM</td><td class="neg">Net debit</td></tr>
    <tr><td>Balanced (typical)</td><td class="mono">10% OTM</td><td class="mono">10% OTM</td><td class="mono">~Zero</td></tr>
    <tr><td>Keep upside room</td><td class="mono">15-20% OTM</td><td class="mono">20-30% OTM</td><td class="mono">Small debit</td></tr>
    <tr><td>Income collar</td><td class="mono">Far OTM</td><td class="mono">Close OTM</td><td class="pos">Net credit</td></tr>
  </tbody>
</table>

<h3 class="block-title">Collar Management</h3>
<ol>
  <li><strong>Hold to expiration</strong> — typical for long-term hedging.</li>
  <li><strong>Roll both legs</strong> forward as expiration approaches.</li>
  <li><strong>If called away</strong> — accept the sale; you've hedged your exit.</li>
  <li><strong>If put assigned</strong> — sell shares at strike; the hedge did its job.</li>
</ol>

<div class="callout warning">
  <div class="callout-title">⚠ The Collar Trap</div>
  <p>Aggressive collars (tight call strike) cap your upside so tightly that you effectively convert a stock position into a fixed-income-like instrument. In bull markets, collared stock dramatically underperforms uncollared. <strong>Use collars when you genuinely need downside protection</strong>, not as a yield enhancement.</p>
</div>

<h3 class="block-title">When to Use a Collar</h3>
<ul>
  <li><strong>Concentrated stock position</strong> — $100K+ in a single stock, can't or won't sell.</li>
  <li><strong>Pre-event protection</strong> — earnings, FDA, lawsuit, regulatory decision.</li>
  <li><strong>Long-term holding with low cost basis</strong> — selling triggers large capital gains.</li>
  <li><strong>Market environment uncertain</strong> — bullish long-term but cautious near-term.</li>
  <li><strong>Lender requirement</strong> — banks often require collars on pledged stock.</li>
</ul>
`,
      checklist: [
        'Construct a zero-cost collar (long stock + long put + short call)',
        'Calculate max loss, max gain, and breakeven',
        'Identify the concentrated equity use case (executives, founders)',
        'Choose between zero-cost, debit, and credit collar variants'
      ]
    }

  ]
},

/* ===========================================================================
   MODULE 6 — TAIL-RISK HEDGING
   =========================================================================== */
{
  id: 'm6', title: 'Tail-Risk Hedging', icon: '🛡️', subtitle: 'Protecting capital from black swans',
  lessons: [

    {
      id: 'L28', title: 'Protective Puts on Individual Positions', tag: 'hedging',
      subtitle: 'Insure individual stock positions against gap risk',
      body: `
<p class="lead">A protective put is insurance on a long stock position: buy a put below the current price to cap downside at the strike. Unlike a stop-loss order, the protective put survives gaps — it pays off even if the stock opens down 30% on bad news overnight.</p>

<h3 class="block-title">Construction</h3>
<ol>
  <li><strong>Own 100 shares</strong> of the underlying.</li>
  <li><strong>Buy 1 put</strong> at a strike below the current price (OTM).</li>
  <li><strong>Pay premium</strong> — the "insurance premium."</li>
</ol>

<h3 class="block-title">Risk Profile</h3>
<table class="data">
  <thead><tr><th>Metric</th><th>Value</th></tr></thead>
  <tbody>
    <tr><td>Max Risk</td><td class="neg mono">Cost basis − put strike + put premium</td></tr>
    <tr><td>Max Reward</td><td class="pos mono">Uncapped (stock rises, put expires worthless)</td></tr>
    <tr><td>Breakeven</td><td class="mono">Cost basis + put premium</td></tr>
    <tr><td>Strategy Type</td><td class="mono">Hedged long stock</td></tr>
  </tbody>
</table>

<p class="example"><div class="example-label">Protective Put Example</div>
You own 100 QRS at $92. Buy 1 QRS Apr 90 put for $0.95 = $95 paid.<br>
<strong>If QRS rises to $100</strong>: stock gain +$800; put expires worthless; net = +$800 − $95 = <strong>+$705</strong>.<br>
<strong>If QRS falls to $80</strong>: stock loss −$1,200; put gain ($90 − $80) × 100 − $95 = +$905; net = <strong>−$295</strong> (vs −$1,200 unhedged).<br>
<strong>Max downside</strong>: $92 − $90 + $0.95 = $2.95 per share = <strong>$295</strong> (capped!)<br>
<strong>Breakeven</strong>: $92 + $0.95 = $92.95
</p>

<h3 class="block-title">Protective Put vs Stop-Loss Order</h3>
<table class="data">
  <thead><tr><th>Dimension</th><th>Stop-Loss Order</th><th>Protective Put</th></tr></thead>
  <tbody>
    <tr><td>Gap protection</td><td class="neg">No — fills at next available price</td><td class="pos">Yes — strike is guaranteed</td></tr>
    <tr><td>Cost</td><td class="pos">Free (no premium)</td><td class="neg">Put premium paid</td></tr>
    <tr><td>Time horizon</td><td class="pos">Permanent until triggered</td><td class="neg">Expires</td></tr>
    <tr><td>Upside participation</td><td class="pos">Full (until stopped out)</td><td class="pos">Full (uncapped)</td></tr>
    <tr><td>Whipsaw protection</td><td class="neg">None — gets stopped on noise</td><td class="pos">Survives volatility</td></tr>
    <tr><td>Binary event protection</td><td class="neg">None</td><td class="pos">Yes — survives overnight gaps</td></tr>
  </tbody>
</table>

<div class="callout success">
  <div class="callout-title">✓ Why Puts Beat Stop Orders</div>
  <p>The 2010 Flash Crash saw stocks stop out at absurd prices ($0.01 in some cases) before recovering. Stop orders don't protect against gaps; puts do. For any position where a binary event (earnings, FDA, lawsuit) could trigger a 10–30% gap, the protective put is the only reliable insurance.</p>
</div>

<h3 class="block-title">Strike and DTE Selection</h3>
<ul>
  <li><strong>5–10% OTM</strong>: typical for catastrophic insurance. Cheaper, larger protection zone but bigger deductible.</li>
  <li><strong>ATM</strong>: maximum protection, higher premium. Like a low-deductible policy.</li>
  <li><strong>90+ DTE</strong>: longer protection horizon, lower per-day Theta cost.</li>
  <li><strong>LEAPS puts (180+ DTE)</strong>: substitute for long-term insurance. Roll annually.</li>
</ul>

<div class="callout pro">
  <div class="callout-title">🏛️ Institutional Insight</div>
  <p>The institutional practice is to buy <strong>far-OTM puts</strong> with long DTE as structural portfolio insurance — accept a small annual premium cost (1–2% of portfolio) in exchange for catastrophic gap protection. The 1987 crash, 2008 GFC, March 2020 COVID, and August 2024 Yen carry unwind all demonstrated why stop-loss orders fail exactly when you need them most.</p>
</div>

<h3 class="block-title">The Cost of Insurance</h3>
<p>Annual protective put cost varies with IV and protection level:</p>
<table class="data">
  <thead><tr><th>Protection</th><th>Annual Cost (low IV)</th><th>Annual Cost (high IV)</th></tr></thead>
  <tbody>
    <tr><td>10% OTM put, rolling quarterly</td><td class="mono">0.5–1% of notional</td><td class="mono">2–3%</td></tr>
    <tr><td>5% OTM put</td><td class="mono">1–2%</td><td class="mono">3–5%</td></tr>
    <tr><td>ATM put</td><td class="mono">3–5%</td><td class="mono">7–10%</td></tr>
    <tr><td>LEAPS 20% OTM</td><td class="mono">0.3–0.5%</td><td class="mono">1–2%</td></tr>
  </tbody>
</table>
`,
      checklist: [
        'Construct a protective put: long stock + long OTM put',
        'Calculate max loss, max gain, and breakeven',
        'Articulate why puts beat stop-loss orders for gap protection',
        'Select appropriate strike (5-10% OTM) and DTE (90+) for cost-effective insurance'
      ]
    },

    {
      id: 'L29', title: 'Portfolio-Level Hedging with Index Puts', tag: 'hedging',
      subtitle: 'SPX/SPY puts to hedge entire equity portfolios',
      body: `
<p class="lead">For diversified equity portfolios, hedging each position with individual puts is impractical. The institutional solution: buy <strong>index puts</strong> (SPX, SPY, RUT, NDX) to hedge the systematic risk of the entire portfolio in one trade.</p>

<h3 class="block-title">Portfolio Hedge Sizing</h3>
<p>To hedge a $100,000 equity portfolio against a 15% market correction using SPX puts:</p>
<ol>
  <li><strong>Target protection</strong>: 15% × $100K = $15,000 of downside protection.</li>
  <li><strong>Choose strike</strong>: 15% OTM SPX put (e.g., SPX at 5000 → buy 4250 put).</li>
  <li><strong>Choose DTE</strong>: 60–90 days. Long enough to weather the event.</li>
  <li><strong>SPX sizing</strong>: SPX = $100/point multiplier. A 15% OTM put (SPX 5000 → 4250 strike) protects 750 index points × $100 = <strong>$75,000 per contract</strong>. To protect $15K, you'd need 1/5 of a contract — fractional contracts don't exist. <strong>Solution:</strong> use SPY (smaller notional per contract) or accept basis risk by hedging only every 5th portfolio dollar.</li>
  <li><strong>SPY sizing</strong>: SPY = 100 shares per contract. SPY at $500, 15% OTM put = $425 strike, protects $75 per share × 100 = <strong>$7,500 per contract</strong>. Need $15,000 / $7,500 = <strong>2 SPY puts</strong>.</li>
</ol>

<h3 class="block-title">SPX vs SPY vs RUT vs NDX</h3>
<table class="data">
  <thead><tr><th>Index</th><th>Multiplier</th><th>Exercise</th><th>Best For</th></tr></thead>
  <tbody>
    <tr><td>SPX (S&P 500 index)</td><td class="mono">$100/point</td><td class="mono">European, cash</td><td class="mono">Large portfolios, no assignment risk</td></tr>
    <tr><td>SPY (S&P 500 ETF)</td><td class="mono">100 shares</td><td class="mono">American, physical</td><td class="mono">Smaller portfolios, flexible</td></tr>
    <tr><td>RUT (Russell 2000)</td><td class="mono">$100/point</td><td class="mono">European, cash</td><td class="mono">Small-cap tilt portfolios</td></tr>
    <tr><td>NDX (Nasdaq 100)</td><td class="mono">$100/point</td><td class="mono">European, cash</td><td class="mono">Tech-heavy portfolios</td></tr>
  </tbody>
</table>

<h3 class="block-title">The Cost of Portfolio Insurance</h3>
<p>Portfolio hedging is expensive. Annual cost of rolling 10% OTM SPX puts quarterly:</p>
<ul>
  <li><strong>Low VIX environment (VIX &lt; 15)</strong>: 0.5–1% of portfolio per year.</li>
  <li><strong>Normal VIX (15–25)</strong>: 1.5–2.5% per year.</li>
  <li><strong>High VIX (&gt; 25)</strong>: 3–6% per year — prohibitive for most.</li>
</ul>

<div class="callout warning">
  <div class="callout-title">⚠ The Hedging Cost Drag</div>
  <p>Continuous portfolio hedging can cost 1–3% annually — a permanent drag on returns. Over 20 years, this compounds to a 20–60% total return drag. <strong>Many institutions do not hedge continuously</strong>; instead, they buy insurance only when their models signal elevated tail risk, or use dynamic hedging strategies that scale exposure.</p>
</div>

<h3 class="block-title">Tail-Risk Hedge Allocation Strategy</h3>
<p>The institutional best practice for tail-risk hedging:</p>
<ol>
  <li><strong>Allocate 1–2% of portfolio annually</strong> to far-OTM puts.</li>
  <li><strong>Buy 90+ DTE</strong> puts, 20–30% OTM.</li>
  <li><strong>Roll quarterly</strong> — sell before Theta accelerates, buy new puts.</li>
  <li><strong>Scale up in low-IV regimes</strong> — when VIX &lt; 15, insurance is cheap; load up.</li>
  <li><strong>Scale down in high-IV regimes</strong> — when VIX &gt; 30, insurance is expensive; rely on diversification.</li>
</ol>

<div class="callout pro">
  <div class="callout-title">🏛️ Institutional Insight — The Convex Hedge</div>
  <p>Far-OTM puts are <strong>convex</strong>: they cost little, mostly expire worthless, but during a crash, their value can rise 5,000%+. The convexity means a 1% portfolio allocation can offset 30%+ of crash losses. This is the Mark Spitznagel / Universa approach: pay small recurring insurance premiums for catastrophic protection that pays off non-linearly in tail events.</p>
</div>

<h3 class="block-title">Why Most Retail Traders Don't Hedge (And Why They Should)</h3>
<ul>
  <li><strong>Cost seems high</strong> — 1–2% annual drag feels painful in normal years.</li>
  <li><strong>Crashes seem rare</strong> — but a 30%+ drawdown happens every 7–10 years on average.</li>
  <li><strong>Recovery takes years</strong> — a 50% drawdown requires a 100% gain to recover.</li>
  <li><strong>Sequence-of-returns risk</strong> — for those near or in retirement, an early crash is catastrophic.</li>
  <li><strong>The put is positive convexity</strong> — small steady cost, large payoff in tail events.</li>
</ul>

<h3 class="block-title">Alternatives to Direct Put Hedging</h3>
<table class="data">
  <thead><tr><th>Method</th><th>Cost</th><th>Pros</th><th>Cons</th></tr></thead>
  <tbody>
    <tr><td>Direct index puts</td><td class="neg">1–2% annual</td><td class="pos">Pure convex hedge</td><td class="neg">Permanent drag</td></tr>
    <tr><td>Put spreads (collar-like)</td><td class="pos">0–0.5%</td><td class="pos">Cheap</td><td class="neg">Caps hedge value</td></tr>
    <tr><td>VIX call options</td><td class="neg">0.5–1%</td><td class="pos">Direct vol hedge</td><td class="neg">VIX mean-reverts fast</td></tr>
    <tr><td>Short equity / long bonds</td><td class="pos">None</td><td class="pos">Free</td><td class="neg">Reduces expected return</td></tr>
    <tr><td>Long cash (T-bills)</td><td class="pos">Earns yield</td><td class="pos">No cost</td><td class="neg">Inflation drag</td></tr>
  </tbody>
</table>
`,
      checklist: [
        'Calculate the contract count needed to hedge a portfolio with SPX or SPY puts',
        'Compare SPX vs SPY for hedging use cases',
        'Articulate the convex hedge argument (Universa/Spitznagel approach)',
        'Apply the 1-2% annual allocation rule for tail-risk insurance'
      ]
    },

    {
      id: 'L30', title: 'VIX Hedges & Ratio Spreads', tag: 'hedging',
      subtitle: 'Volatility-of-volatility hedging and asymmetric spread structures',
      body: `
<p class="lead">Beyond direct put hedging, professionals use VIX derivatives and ratio spreads to gain <strong>convex volatility exposure</strong> or to construct <strong>asymmetric payoff profiles</strong> that cap funding cost while preserving tail protection.</p>

<h3 class="block-title">VIX Call Options — Hedging the Hedger</h3>
<p>The VIX index measures implied volatility of SPX options. In market crashes, VIX typically spikes 50–200% (March 2020: VIX 15 → 82). Buying VIX calls provides direct volatility convexity:</p>
<ul>
  <li><strong>Long VIX calls</strong>: profit when VIX rises. Cheap, convex, uncorrelated to equity direction.</li>
  <li><strong>Cost</strong>: 0.5–1% annual allocation, similar to OTM index puts.</li>
  <li><strong>Behavior</strong>: in calm markets, VIX calls decay (negative Theta). In a crash, they explode (positive Vega + vol of vol).</li>
</ul>

<h3 class="block-title">VIX Futures — The Term Structure Trap</h3>
<p>VIX futures have a unique property: they <strong>roll down</strong> to the spot VIX at expiration. In contango (normal markets), holding VIX futures costs 5–10% per month in roll yield. <strong>Buying VIX futures as a hedge is expensive</strong> unless the market crashes within your holding window.</p>
<table class="data">
  <thead><tr><th>Instrument</th><th>Cost</th><th>Convexity</th><th>Best For</th></tr></thead>
  <tbody>
    <tr><td>VIX calls</td><td class="neg">Moderate (decay)</td><td class="pos">High</td><td class="mono">Disaster hedge</td></tr>
    <tr><td>VIX futures</td><td class="neg">High (roll decay)</td><td class="pos">High</td><td class="mono">Short-term hedge</td></tr>
    <tr><td>VXX (ETN)</td><td class="neg">Very high (roll + fees)</td><td class="pos">High</td><td class="mono">Avoid long-term</td></tr>
    <tr><td>UVXY (2x VIX futures)</td><td class="neg">Decays to zero</td><td class="pos">Very high</td><td class="mono">Day trading only</td></tr>
  </tbody>
</table>

<div class="callout danger">
  <div class="callout-title">⚠ The UVXY Trap</div>
  <p>UVXY (2x VIX futures ETN) has decayed from $1,000,000+ (split-adjusted) to ~$30 over 12 years. It is structurally designed to lose money via contango roll yield. <strong>Never hold UVXY long-term</strong>; it is a short-term trading vehicle for hedging known events.</p>
</div>

<h3 class="block-title">Ratio Spreads — Asymmetric Protection</h3>
<p>A ratio spread buys N options and sells M options (M &gt; N) of the same type and expiration, typically at different strikes. The classic protective structure: <strong>1×2 put ratio spread</strong>.</p>
<ol>
  <li><strong>Buy 1 ATM put</strong> (strike K1) — main protection.</li>
  <li><strong>Sell 2 OTM puts</strong> (strike K2, lower) — finance the long put.</li>
</ol>
<p>Net cost is low or zero. But the structure has <strong>naked downside below K2</strong> — a defined region of risk.</p>

<p class="example"><div class="example-label">1×2 Put Ratio Spread Example</div>
XYZ at $100. Buy 1 XYZ 100 put @ $3, sell 2 XYZ 90 puts @ $1.50 each.<br>
<strong>Net cost</strong>: $3 − $1.50 × 2 = <strong>$0 (zero-cost)</strong><br>
<strong>If XYZ stays above $100</strong>: all expire worthless. Net = $0.<br>
<strong>If XYZ falls to $90</strong>: long put = $10 × 100 = $1,000 gain. Short puts = $0. Net = <strong>+$1,000</strong>.<br>
<strong>If XYZ falls to $80</strong>: long put = $20 × 100 = $2,000. Short puts = $10 × 200 = $2,000 loss. Net = <strong>$0</strong>.<br>
<strong>If XYZ falls to $70</strong>: long put = $30 × 100 = $3,000. Short puts = $20 × 200 = $4,000 loss. Net = <strong>−$1,000</strong> (unhedgeed below $90).
</p>

<h3 class="block-title">Risk Skipping Ratio Spread — The "Free" Insurance Trap</h3>
<p>The 1×2 ratio spread looks like free protection between K1 and K2 (the long put's strike and the short puts' strike). But below K2, you become <strong>net short puts</strong> — unhedged exposure. This is the trap: the structure pays for normal corrections but goes <em>underwater</em> in a crash, exactly when you need protection most.</p>

<div class="callout warning">
  <div class="callout-title">⚠ When Ratio Spreads Make Sense</div>
  <p>Ratio spreads are appropriate when you have a <strong>specific view on the magnitude</strong> of a decline: "the stock will fall 10% but not 20%." If you're right, the ratio spread pays off beautifully. If you're wrong on the magnitude (deeper than expected), the structure becomes a liability. <strong>Never use ratio spreads as portfolio insurance</strong> — they don't hedge the tail.</p>
</div>

<h3 class="block-title">The Institutional Tail-Risk Toolkit</h3>
<table class="data">
  <thead><tr><th>Tool</th><th>Cost</th><th>Tail Protection</th><th>Convexity</th></tr></thead>
  <tbody>
    <tr><td>Direct SPX OTM puts</td><td class="neg">1–2% annual</td><td class="pos">Full</td><td class="pos">High</td></tr>
    <tr><td>VIX calls</td><td class="neg">0.5–1% annual</td><td class="pos">Indirect (vol spike)</td><td class="pos">Very high</td></tr>
    <tr><td>Put spreads (long ATM, short OTM)</td><td class="pos">0–0.5%</td><td class="neg">Capped</td><td class="mono">Limited</td></tr>
    <tr><td>1×2 Ratio put spread</td><td class="pos">0</td><td class="neg">Capped, then short</td><td class="neg">Negative in tail</td></tr>
    <tr><td>Collars</td><td class="pos">0 (self-financing)</td><td class="pos">Capped at put strike</td><td class="mono">Limited</td></tr>
    <tr><td>Trend-following (CTA)</td><td class="pos">None</td><td class="pos">Indirect</td><td class="pos">High</td></tr>
  </tbody>
</table>

<div class="callout pro">
  <div class="callout-title">🏛️ The Universa Approach</div>
  <p>Universa Investments (Mark Spitznagel, advised by Nassim Taleb) runs the canonical tail-risk hedge fund: systematically buy far-OTM SPX puts, accept ~1% annual cost, deliver 50–100%+ returns in crash quarters. The strategy is convex, mechanical, and uncorrelated to traditional hedge fund returns. The key insight: <strong>don't try to time crashes</strong> — pay the recurring premium and let convexity do the work.</p>
</div>

<h3 class="block-title">Practical Tail-Risk Hedging Rules</h3>
<ol>
  <li><strong>Allocate 1–2% of portfolio annually</strong> to tail-risk hedges.</li>
  <li><strong>Buy far-OTM puts or VIX calls</strong> — emphasize convexity over delta.</li>
  <li><strong>Roll quarterly</strong> — sell before Theta accelerates.</li>
  <li><strong>Scale up in low-IV regimes</strong> — insurance is cheapest when least needed.</li>
  <li><strong>Avoid ratio spreads for protection</strong> — they don't hedge the tail.</li>
  <li><strong>Don't time crashes</strong> — pay the recurring premium; convexity pays off non-linearly.</li>
</ol>
`,
      checklist: [
        'Identify VIX calls vs VIX futures vs UVXY for hedging use cases',
        'Construct a 1×2 put ratio spread and identify its unhedged tail',
        'Apply the Universa approach: 1-2% annual allocation to far-OTM puts',
        'Distinguish tools that hedge the tail (puts, VIX calls) from those that do not (ratio spreads)'
      ]
    }

  ]
},

/* ===========================================================================
   MODULE 7 — WHAT TO AVOID ABSOLUTELY
   =========================================================================== */
{
  id: 'm7', title: 'What to Avoid Absolutely', icon: '🚫', subtitle: 'Account-killing trades and behaviors',
  lessons: [

    {
      id: 'L31', title: 'The Seven Deadly Sins of Options Trading', tag: 'avoid',
      subtitle: 'The seven behaviors that destroy most retail accounts',
      body: `
<p class="lead">Decades of options trading data and broker loss statistics reveal that a small number of behaviors account for the vast majority of catastrophic account losses. These are the seven deadly sins — each is preventable with discipline.</p>

<h3 class="block-title">① Naked Short Calls</h3>
<div class="callout danger">
  <div class="callout-title">✗ Sin #1</div>
  <p><strong>Risk:</strong> theoretically unlimited. <strong>Cause of death:</strong> short squeeze, earnings gap, gamma explosion. <strong>Famous victims:</strong> GME 2021 shorts, VW 2008 shorts, anyone short TSLA calls 2018–2020. <strong>Always</strong> use a defined-risk alternative: bear call spread, or hold the underlying (covered call).</p>
</div>

<h3 class="block-title">② Buying 0DTE or 1-DTE OTM Options</h3>
<div class="callout danger">
  <div class="callout-title">✗ Sin #2</div>
  <p><strong>Risk:</strong> 90%+ probability of 100% loss. <strong>Cause of death:</strong> Theta acceleration in the final 24 hours is brutal. The option needs a multi-standard-deviation move just to break even. <strong>Always</strong> buy options with 60+ DTE; never buy 0DTE unless you are an experienced market maker.</p>
</div>

<h3 class="block-title">③ Buying Options Into Earnings</h3>
<div class="callout danger">
  <div class="callout-title">✗ Sin #3</div>
  <p><strong>Risk:</strong> IV crush destroys value even when direction is right. <strong>Cause of death:</strong> implied volatility is at peak pre-earnings, collapses 20–50% post-earnings. Even a 5% favorable move can lose money. <strong>Always</strong> avoid long premium into earnings; sell premium (credit spreads, iron condors) or wait until post-earnings IV crush.</p>
</div>

<h3 class="block-title">④ Trading Illiquid Options</h3>
<div class="callout danger">
  <div class="callout-title">✗ Sin #4</div>
  <p><strong>Risk:</strong> 10–30% hidden spread cost. <strong>Cause of death:</strong> wide bid-asks on illiquid options consume a huge fraction of premium. You're filled at the bid (selling) or ask (buying), losing 20%+ to spread before any price move. <strong>Always</strong> check open interest (&gt; 500), volume (&gt; 1,000), and spread (&lt; $0.05) before trading.</p>
</div>

<h3 class="block-title">⑤ Over-Leveraging Position Size</h3>
<div class="callout danger">
  <div class="callout-title">✗ Sin #5</div>
  <p><strong>Risk:</strong> account-killing drawdowns from a single trade. <strong>Cause of death:</strong> allocating 20–50% of account to one position because the option was "cheap." $500 of premium can become $50,000 of risk in a defined-risk structure if the spread is wide. <strong>Always</strong> risk max 1–3% of account per trade; size by max loss, not premium paid.</p>
</div>

<h3 class="block-title">⑥ No Exit Plan</h3>
<div class="callout danger">
  <div class="callout-title">✗ Sin #6</div>
  <p><strong>Risk:</strong> hold losing positions to expiration, hoping for reversal. <strong>Cause of death:</strong> emotional paralysis when a trade goes against you. No stop-loss, no take-profit, no time stop. The position deteriorates to max loss while you wait for a recovery that never comes. <strong>Always</strong> define your exit <em>before</em> entry: take-profit at X%, stop-loss at Y%, time-stop at Z DTE.</p>
</div>

<h3 class="block-title">⑦ Ignoring Implied Volatility</h3>
<div class="callout danger">
  <div class="callout-title">✗ Sin #7</div>
  <p><strong>Risk:</strong> buying options when they're expensive, selling when cheap. <strong>Cause of death:</strong> the same trade can be profitable or losing depending on IV Rank. Buying a long call at IV 60 is fundamentally different from IV 20. <strong>Always</strong> check IV Rank before any trade: &lt; 30 buy premium, &gt; 50 sell premium.</p>
</div>

<h3 class="block-title">The Common Pattern</h3>
<p>All seven sins share a common pattern: <strong>they prioritize hope over statistics</strong>. The retail trader hopes the stock will move in their direction, hopes the IV crush won't happen, hopes the position will recover. The professional operates on statistics — probabilities, expected values, defined risks, mechanical exits.</p>

<div class="callout pro">
  <div class="callout-title">🏛️ Institutional Insight</div>
  <p>None of these sins are committed by professional desks. The naked short call is institutionally forbidden (regulatory capital rules); 0DTE OTM buying is negative EV by definition; earnings IV crush is a textbook trade; liquidity screening is automated; position sizing is risk-budgeted; exit plans are algorithmic; IV Rank is the first filter on every screen. The retail-professional gap is not about sophistication — it's about <strong>discipline</strong>.</p>
</div>

<h3 class="block-title">Self-Audit Checklist</h3>
<p>Before placing any options trade, ask:</p>
<ol>
  <li>Am I naked short a call? (If yes, stop.)</li>
  <li>Am I buying &lt; 30 DTE options? (If yes, stop.)</li>
  <li>Is there an earnings event within 2 weeks? (If yes, sell premium or wait.)</li>
  <li>Is open interest &gt; 500 and spread &lt; $0.05? (If no, pick another underlying.)</li>
  <li>Is my max loss &lt; 3% of account? (If no, reduce size.)</li>
  <li>Do I have a defined exit (profit, stop, time)? (If no, define before entry.)</li>
  <li>Have I checked IV Rank? (If no, check before entry.)</li>
</ol>
`,
      checklist: [
        'List all seven deadly sins and the principle behind each',
        'Articulate why naked short calls are non-negotiable: never do it',
        'Identify the IV crush earnings trap and the alternative (sell premium)',
        'Apply the pre-trade self-audit checklist to every trade'
      ]
    },

    {
      id: 'L32', title: 'Account-Killing Trades and Why They Happen', tag: 'avoid',
      subtitle: 'Specific trade structures and psychological patterns that destroy accounts',
      body: `
<p class="lead">Beyond the seven sins, certain <em>specific trade structures</em> and <em>psychological patterns</em> recur in account blow-ups. Recognizing them by name is half the defense.</p>

<h3 class="block-title">Trade #1: The "Cheap" OTM Call Lottery Ticket</h3>
<p><strong>Structure</strong>: buy 5–10 contracts of far-OTM calls expiring in &lt; 7 days for $0.10 each. Total cost: $50–$100. <strong>Expected outcome</strong>: 95%+ probability of 100% loss. <strong>Psychology</strong>: "it's only $100, the upside is huge." <strong>Why it kills accounts</strong>: repeated daily, this becomes $25,000/year of negative-EV bleeding. And the 1-in-100 win reinforces the behavior.</p>

<h3 class="block-title">Trade #2: The Naked Short Put on a Falling Stock</h3>
<p><strong>Structure</strong>: sell a cash-secured put on a stock that has just broken technical support, because the IV is elevated and the premium is rich. <strong>Expected outcome</strong>: high probability of assignment into a continuing decline. <strong>Psychology</strong>: "the premium is too good to pass up." <strong>Why it kills accounts</strong>: you're assigned a stock in freefall. The premium you collected is dwarfed by the post-assignment decline. <strong>Rule</strong>: never sell a put on a stock that's actively breaking down.</p>

<h3 class="block-title">Trade #3: The Martingale Roll</h3>
<p><strong>Structure</strong>: a short put is approaching the strike. Instead of taking the loss, roll down and out — sell a new put at a lower strike, further expiration, for a credit. Repeat as the stock keeps falling. <strong>Expected outcome</strong>: losses compound, position size grows, eventually the position is unwinnable. <strong>Psychology</strong>: "I'll buy time for the thesis to play out." <strong>Why it kills accounts</strong>: rolling to avoid realizing losses is the Martingale betting strategy in disguise — it works until it doesn't, and the failure is catastrophic.</p>

<h3 class="block-title">Trade #4: The Earnings Straddle</h3>
<p><strong>Structure</strong>: buy an ATM straddle the day before earnings, expecting the post-announcement move. <strong>Expected outcome</strong>: IV crush exceeds the move; straddle loses 20–40% even when direction is correct. <strong>Psychology</strong>: "earnings always move the stock, I just need to bet on volatility." <strong>Why it kills accounts</strong>: repeated earnings straddles are negative EV by 5–15% per trade. Over a year of earnings trades, you've donated 50%+ of capital to market makers.</p>

<h3 class="block-title">Trade #5: The 0DTE Gamma Squeeze Countertrade</h3>
<p><strong>Structure</strong>: see a stock moving 5%+ in the last hour of trading, buy 0DTE calls to chase. <strong>Expected outcome</strong>: 90%+ probability of 100% loss. <strong>Psychology</strong>: FOMO. "I'm missing the move." <strong>Why it kills accounts</strong>: the move has already happened. The option's Gamma is exploding in the final hours, so even a 1% adverse move wipes you out.</p>

<h3 class="block-title">Trade #6: The Size-Up After a Loss</h3>
<p><strong>Structure</strong>: lost $500 on a credit spread, double the position size to "make it back." <strong>Expected outcome</strong>: typically loses again, this time $1,000. <strong>Psychology</strong>: loss aversion + revenge trading. <strong>Why it kills accounts</strong>: this is classic gambling behavior. The market doesn't know you lost; doubling down doesn't change probabilities. <strong>Rule</strong>: after a loss, REDUCE size by 50% for the next trade. Recompose.</p>

<h3 class="block-title">Trade #7: The Margin Call Average-Down</h3>
<p><strong>Structure</strong>: a position is moving against you. Add more contracts to lower the average cost. <strong>Expected outcome</strong>: catastrophic loss when the trend continues. <strong>Psychology</strong>: "the stock is oversold, it has to bounce." <strong>Why it kills accounts</strong>: averaging down into a losing short option position increases Gamma risk exponentially. Eventually the margin call forces liquidation at the worst price.</p>

<h3 class="block-title">The Psychological Patterns</h3>
<table class="data">
  <thead><tr><th>Pattern</th><th>Symptom</th><th>Antidote</th></tr></thead>
  <tbody>
    <tr><td>FOMO</td><td class="mono">Chasing moves after the fact</td><td class="mono">Wait for the next setup; setups are infinite</td></tr>
    <tr><td>Loss aversion</td><td class="mono">Holding losers, selling winners</td><td class="mono">Cut losers fast; let winners run</td></tr>
    <tr><td>Revenge trading</td><td class="mono">Size up after losses</td><td class="mono">Reduce size 50% after any loss</td></tr>
    <tr><td>Confirmation bias</td><td class="mono">Seeking only agreeing views</td><td class="mono">Actively seek the bear case</td></tr>
    <tr><td>Overconfidence</td><td class="mono">Increasing size after wins</td><td class="mono">Keep size constant; wins are statistically noisy</td></tr>
    <tr><td>Recency bias</td><td class="mono">Recent trades overweight</td><td class="mono">Review 100-trade statistics, not the last 5</td></tr>
    <tr><td>Sunk cost</td><td class="mono">Holding because you've already lost</td><td class="mono">Evaluate each position on its forward-looking merit</td></tr>
  </tbody>
</table>

<div class="callout pro">
  <div class="callout-title">🏛️ Institutional Insight</div>
  <p>Professional desks enforce these rules <strong>systematically</strong>: position-level risk limits, daily loss limits, automatic stop-outs, pre-trade compliance checks. The retail trader's defense is <strong>personal discipline</strong>: a written trading plan, a journal of every trade with the rationale, periodic review of statistical performance (win rate, average win/loss, EV per trade), and a commitment to <strong>never violate the seven sins</strong> regardless of conviction.</p>
</div>

<h3 class="block-title">The Written Trading Plan</h3>
<p>The single most effective defense against account-killing trades is a written trading plan that includes:</p>
<ul>
  <li><strong>Strategy universe</strong>: which strategies you will trade (and which you won't)</li>
  <li><strong>Position sizing rules</strong>: max risk per trade, per strategy, per sector</li>
  <li><strong>Entry criteria</strong>: IV Rank thresholds, technical filters, fundamental requirements</li>
  <li><strong>Exit rules</strong>: take-profit %, stop-loss %, time-stop DTE</li>
  <li><strong>Loss limits</strong>: daily, weekly, monthly max loss (auto-stop)</li>
  <li><strong>Review cadence</strong>: weekly trade review, monthly statistical review, quarterly strategy review</li>
</ul>

<div class="callout warning">
  <div class="callout-title">⚠ The Single Rule That Saves Accounts</div>
  <p>If you adopt only one rule from this entire course, adopt this: <strong>the daily loss limit</strong>. Set a maximum daily loss (e.g., 3% of account). Once hit, you stop trading for the day. No exceptions. This single rule prevents the cascade of revenge trading that destroys most retail accounts within their first year.</p>
</div>
`,
      checklist: [
        'Identify the seven specific account-killing trade structures',
        'Recognize the seven psychological patterns and their antidotes',
        'Draft a personal written trading plan including all six elements',
        'Adopt the non-negotiable daily loss limit rule'
      ]
    }

  ]
},

/* ===========================================================================
   MODULE 8 — RISK MANAGEMENT & BEST RISK-ADJUSTED STRATEGIES
   =========================================================================== */
{
  id: 'm8', title: 'Risk Management & Best Strategies', icon: '⚖️', subtitle: 'What has more potential and less risk',
  lessons: [

    {
      id: 'L33', title: 'Position Sizing, Risk Budgeting, Stop Losses', tag: 'risk',
      subtitle: 'The institutional framework for capital preservation',
      body: `
<p class="lead">Risk management is not a feature of trading — it <em>is</em> trading. Edge without risk management is a slow bleed; risk management without edge is a slow bleed. The combination is the only path to compounding. This lesson covers the institutional framework: position sizing, risk budgeting, and stop-loss discipline.</p>

<h3 class="block-title">Position Sizing — The Kelly Framework</h3>
<p>The Kelly Criterion sizes bets based on edge and odds:</p>
<div class="formula">f* = (b·p − q) / b
Where: f* = fraction of capital to bet
       b = net odds received (win amount / loss amount)
       p = probability of winning
       q = probability of losing (1 − p)</div>

<p class="example"><div class="example-label">Kelly Example — Cash-Secured Put</div>
A cash-secured put: 75% probability of profit (p = 0.75), win $100 / loss $4,400 (b = 0.023).<br>
<strong>Kelly fraction</strong> = (0.023 × 0.75 − 0.25) / 0.023 = (0.0172 − 0.25) / 0.023 = <strong>−10.1</strong><br>
<strong>Why negative Kelly?</strong> Kelly assumes binary outcomes: either win $100 (premium) or lose $4,400 (max loss). With b = 0.023 (win/loss ratio), even an 85% win rate produces negative Kelly because one max loss wipes out 44 wins. <strong>Real-world caveat</strong>: actual CSP outcomes are <em>not</em> binary — you typically close before max loss using a 200% stop-loss rule (close if the put's price doubles). With <strong>managed parameters</strong>: win $100, average loss $200 (closed at 2× credit), win rate 80%: b = 100/200 = 0.50; Kelly = (0.50 × 0.80 − 0.20) / 0.50 = <strong>+0.40</strong> = 40%. Quarter-Kelly reduces to <strong>10%</strong>. Expected value per trade: 0.80 × $100 − 0.20 × $200 = +$40 (positive). <strong>Practical implication</strong>: even with managed outcomes, never allocate more than 2–3% of account to a single CSP (far below Quarter-Kelly), and aggregate across all CSP positions to max 15–20% of account. The gap between Kelly's 10% and the practitioner's 2–3% reflects risk-of-ruin aversion, correlation risk, and regime uncertainty that Kelly doesn't capture.
</p>

<div class="callout warning">
  <div class="callout-title">⚠ Half-Kelly and Quarter-Kelly</div>
  <p>Full Kelly sizing is mathematically optimal but psychologically brutal — drawdowns of 30–50% are normal even with positive EV. <strong>Institutional practice is Quarter-Kelly</strong>: bet 25% of the Kelly-recommended size. This sacrifices some compounding for dramatically reduced drawdowns.</p>
</div>

<h3 class="block-title">Risk Budgeting by Strategy Type</h3>
<table class="data">
  <thead><tr><th>Strategy</th><th>Max Risk per Trade</th><th>Max Allocation</th><th>Why</th></tr></thead>
  <tbody>
    <tr><td>Long calls/puts</td><td class="mono">1–2%</td><td class="mono">5%</td><td class="mono">High loss probability</td></tr>
    <tr><td>Debit spreads</td><td class="mono">1–2%</td><td class="mono">10%</td><td class="mono">Defined risk, moderate edge</td></tr>
    <tr><td>Credit spreads</td><td class="mono">2–3%</td><td class="mono">15%</td><td class="mono">Negative skew — one loss = many wins</td></tr>
    <tr><td>Iron condors</td><td class="mono">2–3%</td><td class="mono">20%</td><td class="mono">Defined risk but correlated wings</td></tr>
    <tr><td>Cash-secured puts</td><td class="mono">2–3% (margin)</td><td class="mono">10–15%</td><td class="mono">Capital-intensive, tail risk</td></tr>
    <tr><td>Covered calls</td><td class="mono">Stock risk</td><td class="mono">Stock allocation</td><td class="mono">Already own the stock</td></tr>
    <tr><td>Naked short calls</td><td class="neg mono">FORBIDDEN</td><td class="neg mono">0%</td><td class="mono">Uncapped risk</td></tr>
  </tbody>
</table>

<h3 class="block-title">Stop-Loss Disciplines</h3>
<p>Three stop-loss rules for short premium:</p>
<ol>
  <li><strong>Stop-loss at 200% of credit received</strong> — if you collected $300, exit if it costs $600 to close. Caps the loss at 2× the income.</li>
  <li><strong>Stop-loss at 50% of max loss</strong> — exit before reaching the defined-risk cap. Preserves capital for the next trade.</li>
  <li><strong>Time stop at 21 DTE</strong> — exit before Gamma explodes. Critical for short premium structures.</li>
</ol>

<h3 class="block-title">Take-Profit Disciplines</h3>
<ol>
  <li><strong>Take profit at 50% of credit</strong> — institutional standard for credit spreads and iron condors. The last 50% has worse risk/reward.</li>
  <li><strong>Take profit at 25% of debit</strong> — for long options, the first 25% of gain is the easiest; the rest requires the move to continue.</li>
  <li><strong>Roll winning positions</strong> — close and reopen at safer strikes to lock in gains while continuing exposure.</li>
</ol>

<h3 class="block-title">Portfolio-Level Risk Budgeting</h3>
<table class="data">
  <thead><tr><th>Risk Bucket</th><th>Allocation</th><th>Examples</th></tr></thead>
  <tbody>
    <tr><td>Core equity</td><td class="mono">50–60%</td><td class="mono">Long stock, index ETFs</td></tr>
    <tr><td>Income overlay</td><td class="mono">15–25%</td><td class="mono">Wheel, covered calls, CSPs</td></tr>
    <tr><td>Defined-risk speculation</td><td class="mono">5–10%</td><td class="mono">Debit spreads, iron condors</td></tr>
    <tr><td>Tail-risk hedge</td><td class="mono">1–2%</td><td class="mono">Far-OTM SPX puts, VIX calls</td></tr>
    <tr><td>Cash reserve</td><td class="mono">10–20%</td><td class="mono">T-bills, money market</td></tr>
  </tbody>
</table>

<div class="callout pro">
  <div class="callout-title">🏛️ Institutional Insight</div>
  <p>Professionals operate on <strong>risk budgets</strong>, not dollar allocations. A $1M portfolio with a 10% annual risk budget = $100K of expected annual volatility. Each strategy consumes some of this budget based on its historical vol. Options strategies are sized by their <em>value-at-risk</em>, not their notional or premium. This is why a $5,000 iron condor can be "riskier" than $50,000 of stock — the iron condor's monthly VaR may exceed the stock's.</p>
</div>

<h3 class="block-title">Stress Testing — Historical Scenarios</h3>
<p>Before deploying any strategy, stress-test against historical scenarios:</p>
<table class="data">
  <thead><tr><th>Scenario</th><th>SPX Move</th><th>VIX Move</th><th>Strategy Impact</th></tr></thead>
  <tbody>
    <tr><td>March 2020 COVID</td><td class="neg mono">−34%</td><td class="neg mono">15 → 82 (+447%)</td><td class="mono">Short premium destroyed; long vol soared</td></tr>
    <tr><td>October 2008 GFC</td><td class="neg mono">−17%</td><td class="neg mono">25 → 80 (+220%)</td><td class="mono">Same pattern — structural</td></tr>
    <tr><td>October 1987 Black Monday</td><td class="neg mono">−22.6% (one day)</td><td class="neg mono">N/A (VIX not yet live)</td><td class="mono">Tail events happen</td></tr>
    <tr><td>August 2015 Flash Crash</td><td class="neg mono">−11%</td><td class="neg mono">12 → 53 (+342%)</td><td class="mono">Liquidity vacuum in options</td></tr>
    <tr><td>August 2024 Yen Carry Unwind</td><td class="neg mono">−3% (single day)</td><td class="neg mono">15 → 65 (+333%)</td><td class="mono">Convex vol hedges delivered</td></tr>
  </tbody>
</table>

<div class="callout danger">
  <div class="callout-title">⚠ What Stress Tests Reveal</div>
  <p>If your portfolio cannot survive a March 2020-equivalent event without a 30%+ drawdown, you are under-hedged. Tail events happen every 5–10 years. Plan for them.</p>
</div>

<h3 class="block-title">The Risk Management Checklist</h3>
<ul>
  <li>Max risk per trade: 1–3% of account</li>
  <li>Max risk per sector: 10% of account</li>
  <li>Max risk per strategy: 15–20% of account</li>
  <li>Daily loss limit: 3% (auto-stop)</li>
  <li>Weekly loss limit: 6% (pause and review)</li>
  <li>Monthly loss limit: 10% (stop trading, reassess strategy)</li>
  <li>Tail-risk hedge: 1–2% annual allocation</li>
  <li>Cash reserve: 10–20% of portfolio</li>
</ul>
`,
      checklist: [
        'Apply Kelly Criterion and Quarter-Kelly to position sizing',
        'Set risk budgets by strategy type (1-2% for long premium, 2-3% for short premium)',
        'Implement three stop-loss rules (200% credit, 50% max loss, 21 DTE time)',
        'Stress-test portfolio against March 2020, October 2008, August 2024 scenarios'
      ]
    },

    {
      id: 'L34', title: 'What Has More Potential and Less Risk: Strategy Ranking', tag: 'risk',
      subtitle: 'The empirical hierarchy of risk-adjusted options strategies',
      body: `
<p class="lead">Not all options strategies are created equal. Decades of empirical evidence and institutional practice identify a clear hierarchy of <strong>risk-adjusted expected value</strong>. This lesson ranks the major strategies by their risk/reward profile, explains the why, and tells you which to make core vs. speculative.</p>

<h3 class="block-title">The Risk-Adjusted Hierarchy</h3>
<table class="data">
  <thead><tr><th>Rank</th><th>Strategy</th><th>Risk Profile</th><th>Expected Annualized Return</th><th>Sharpe-Adj</th><th>Role</th></tr></thead>
  <tbody>
    <tr><td>1</td><td><strong>Covered Calls</strong></td><td class="mono">Defined (stock)</td><td class="pos mono">8–15%</td><td class="pos mono">High</td><td class="mono">Core income</td></tr>
    <tr><td>2</td><td><strong>Cash-Secured Puts</strong></td><td class="mono">Defined (strike)</td><td class="pos mono">10–20%</td><td class="pos mono">High</td><td class="mono">Core income</td></tr>
    <tr><td>3</td><td><strong>The Wheel</strong></td><td class="mono">Defined (per leg)</td><td class="pos mono">12–25%</td><td class="pos mono">High</td><td class="mono">Core income</td></tr>
    <tr><td>4</td><td><strong>Vertical Credit Spreads</strong></td><td class="mono">Defined</td><td class="pos mono">10–20%</td><td class="pos mono">High</td><td class="mono">Core income</td></tr>
    <tr><td>5</td><td><strong>Iron Condors</strong></td><td class="mono">Defined</td><td class="pos mono">10–25%</td><td class="pos mono">High</td><td class="mono">Core income</td></tr>
    <tr><td>6</td><td><strong>Collars</strong></td><td class="mono">Defined</td><td class="mono">Stock ± 0</td><td class="pos mono">High</td><td class="mono">Hedging</td></tr>
    <tr><td>7</td><td><strong>Vertical Debit Spreads</strong></td><td class="mono">Defined</td><td class="mono">0–30% (variable)</td><td class="mono">Medium</td><td class="mono">Speculative directional</td></tr>
    <tr><td>8</td><td><strong>Calendar Spreads</strong></td><td class="mono">Defined</td><td class="mono">5–15%</td><td class="mono">Medium</td><td class="mono">Low-IV income</td></tr>
    <tr><td>9</td><td><strong>Long Straddles</strong></td><td class="mono">Defined</td><td class="neg mono">Negative avg</td><td class="neg mono">Low</td><td class="mono">Volatility speculation</td></tr>
    <tr><td>10</td><td><strong>Long Calls / Long Puts</strong></td><td class="mono">Defined (premium)</td><td class="neg mono">Negative avg</td><td class="neg mono">Low</td><td class="mono">Directional speculation</td></tr>
    <tr><td>11</td><td><strong>0DTE Options</strong></td><td class="mono">Defined (premium)</td><td class="neg mono">Strongly negative</td><td class="neg mono">Very low</td><td class="mono">Gambling</td></tr>
    <tr><td>12</td><td><strong>Naked Short Calls</strong></td><td class="neg mono">UNCAPPED</td><td class="neg mono">Catastrophic</td><td class="neg mono">Negative</td><td class="mono">FORBIDDEN</td></tr>
    <tr><td>13</td><td><strong>Naked Short Straddles</strong></td><td class="neg mono">UNCAPPED</td><td class="neg mono">Catastrophic</td><td class="neg mono">Negative</td><td class="mono">FORBIDDEN</td></tr>
  </tbody>
</table>

<h3 class="block-title">Tier 1 — Core Income (Best Risk-Adjusted)</h3>
<div class="callout success">
  <div class="callout-title">✓ The Institutional Core</div>
  <p><strong>Covered Calls, Cash-Secured Puts, The Wheel, Vertical Credit Spreads, Iron Condors.</strong> These five strategies share the institutional properties: defined risk, positive Theta, negative Vega (suitable for high IV), high probability of profit (65–80%), and structural edge via the volatility risk premium. They form the income core of professional options portfolios.</p>
</div>

<p><strong>Why they rank highest:</strong></p>
<ul>
  <li><strong>Defined risk</strong> — max loss is known at entry, no margin calls.</li>
  <li><strong>Positive expected value</strong> — structural VRP edge.</li>
  <li><strong>Capital efficient</strong> — margin = max loss, freeing capital.</li>
  <li><strong>Repeatable</strong> — mechanical rules, monthly cadence.</li>
  <li><strong>Statistical</strong> — win rate &gt; 65%, downside is bounded and known.</li>
</ul>

<h3 class="block-title">Tier 2 — Hedging & Protection</h3>
<div class="callout info">
  <div class="callout-title">🛡️ The Insurance Layer</div>
  <p><strong>Collars, Protective Puts, Portfolio Index Puts, VIX Calls.</strong> These strategies are not income — they are insurance. Their standalone expected return is negative (like all insurance), but their value is in tail protection. Allocate 1–2% annually as portfolio insurance.</p>
</div>

<h3 class="block-title">Tier 3 — Speculative Directional</h3>
<div class="callout warning">
  <div class="callout-title">⚠ The Speculation Layer</div>
  <p><strong>Vertical Debit Spreads, Long Straddles, Long Calls / Long Puts.</strong> Defined risk but negative expected value on average. Use sparingly (5–10% of portfolio) for high-conviction directional or volatility views. Always use spreads (not naked longs) to neutralize Theta and Vega.</p>
</div>

<h3 class="block-title">Tier 4 — Forbidden</h3>
<div class="callout danger">
  <div class="callout-title">✗ Never Trade These</div>
  <p><strong>Naked Short Calls, Naked Short Straddles, 0DTE OTM buying.</strong> These have negative expected value AND uncapped risk OR 90%+ loss probability. They are account-killing trades. Avoid absolutely.</p>
</div>

<h3 class="block-title">The Recommended Portfolio Allocation</h3>
<table class="data">
  <thead><tr><th>Bucket</th><th>Allocation</th><th>Strategies</th><th>Expected Annual Return</th></tr></thead>
  <tbody>
    <tr><td>Core equity (stocks/ETFs)</td><td class="mono">40–60%</td><td class="mono">Long SPY, QQQ, individual stocks</td><td class="pos mono">7–10%</td></tr>
    <tr><td>Income overlay</td><td class="mono">15–25%</td><td class="mono">Wheel, covered calls, CSPs, iron condors</td><td class="pos mono">10–20%</td></tr>
    <tr><td>Hedging</td><td class="mono">1–2%</td><td class="mono">Far-OTM SPX puts, VIX calls</td><td class="neg mono">−1 to −2% (insurance)</td></tr>
    <tr><td>Speculation</td><td class="mono">5–10%</td><td class="mono">Debit spreads, occasional long options</td><td class="mono">0–30% (highly variable)</td></tr>
    <tr><td>Cash / T-bills</td><td class="mono">10–20%</td><td class="mono">Money market, short T-bills</td><td class="pos mono">4–5% (current yields)</td></tr>
  </tbody>
</table>

<p><strong>Expected blended return</strong>: 8–15% annually with Sharpe ratio of 0.8–1.2, depending on allocation and market regime. Max drawdown in a 30% market correction: ~15–20% (with hedge offset).</p>

<h3 class="block-title">Why This Allocation Works</h3>
<ol>
  <li><strong>Multiple return engines</strong> — equity growth + options income + cash yield.</li>
  <li><strong>Defined downside</strong> — tail hedge caps crash losses; income overlay cushions drawdowns.</li>
  <li><strong>Low correlation</strong> — option income strategies are partially uncorrelated to equity direction.</li>
  <li><strong>Capital efficiency</strong> — defined-risk structures free capital vs. naked stock.</li>
  <li><strong>Behavioral discipline</strong> — mechanical rules reduce emotional errors.</li>
</ol>

<div class="callout pro">
  <div class="callout-title">🏛️ The Final Verdict</div>
  <p>The single best risk-adjusted options strategy, by empirical Sharpe ratio and survival statistics, is the <strong>cash-secured put on a high-quality stock with IV Rank &gt; 30, sized at 2–3% of account, 30–45 DTE, exited at 50% profit or 21 DTE</strong>. Combine with covered calls (the Wheel) for compounding income, layer in iron condors for high-IV environments, allocate 1–2% to tail-risk puts, and avoid the seven deadly sins. This is the institutional blueprint.</p>
</div>

<h3 class="block-title">What to Stop Doing Immediately</h3>
<ol>
  <li><strong>Stop buying naked long options</strong> — switch to debit spreads.</li>
  <li><strong>Stop trading earnings long</strong> — switch to credit spreads or wait for IV crush.</li>
  <li><strong>Stop naked short premium</strong> — use spreads to define risk.</li>
  <li><strong>Stop trading 0DTE</strong> — switch to 30–45 DTE structures.</li>
  <li><strong>Stop trading illiquid options</strong> — screen for OI &gt; 500, spread &lt; $0.05.</li>
  <li><strong>Stop emotional sizing</strong> — adopt Kelly-fraction sizing and daily loss limits.</li>
</ol>

<h3 class="block-title">What to Start Doing Immediately</h3>
<ol>
  <li><strong>Start a written trading plan</strong> — strategies, sizing, entries, exits, loss limits.</li>
  <li><strong>Start journaling every trade</strong> — rationale, Greeks, outcome, lesson.</li>
  <li><strong>Start monthly statistical review</strong> — win rate, EV, drawdown, deviation.</li>
  <li><strong>Start IV Rank screening</strong> — first filter on every trade idea.</li>
  <li><strong>Start paper trading new strategies</strong> — 20+ paper trades before live capital.</li>
  <li><strong>Start a 1–2% tail-risk allocation</strong> — far-OTM SPX puts, quarterly roll.</li>
</ol>
`,
      checklist: [
        'Identify the Tier 1 core income strategies and why they rank highest',
        'Allocate portfolio across core equity, income overlay, hedging, speculation, cash',
        'Articulate why naked long options have negative average EV',
        'List the six things to stop doing and the six things to start doing immediately'
      ]
    }

  ]
},

/* ===========================================================================
   MODULE 9 — PAPER TRADING SIMULATOR & PLATFORM WALKTHROUGHS
   =========================================================================== */
{
  id: 'm9', title: 'Simulator & Platforms', icon: '📈', subtitle: 'Webull + IBKR TWS paper trading walkthroughs',
  lessons: [

    {
      id: 'L35', title: 'Webull Paper Trading Walkthrough', tag: 'platform',
      subtitle: 'Beginner-friendly platform — visualization and execution',
      body: `
<p class="lead">Webull is a beginner-friendly platform with commission-free options trading, real-time Greeks, and a built-in paper trading mode. This walkthrough covers the key UI, the option chain, Greeks visualization, and the platform-specific quirks.</p>

<h3 class="block-title">Webull Setup for Options</h3>
<ol>
  <li><strong>Open an account</strong> and apply for options approval (Level 1: covered calls only; Level 2: long options + covered calls; Level 3: spreads; Level 4: naked short). Most retail needs Level 3.</li>
  <li><strong>Enable paper trading</strong>: Account → Paper Trading → Start. Get $1,000,000 of paper capital.</li>
  <li><strong>Enable options trading</strong> in paper mode (separate from live).</li>
  <li><strong>Open the Option Chain</strong>: search a ticker → tap "Options" tab → see all strikes and expirations.</li>
</ol>

<h3 class="block-title">Webull Option Chain Anatomy</h3>
<table class="data">
  <thead><tr><th>Column</th><th>Meaning</th><th>What to Look For</th></tr></thead>
  <tbody>
    <tr><td>Strike</td><td class="mono">Pre-agreed price</td><td class="mono">Highlighted if ATM</td></tr>
    <tr><td>Bid / Ask</td><td class="mono">Best quotes</td><td class="mono">Spread &lt; $0.05 = liquid</td></tr>
    <tr><td>Volume</td><td class="mono">Today's contracts</td><td class="mono">&gt; 1,000 = active</td></tr>
    <tr><td>Open Interest</td><td class="mono">Live contracts</td><td class="mono">&gt; 500 = institutional</td></tr>
    <tr><td>IV</td><td class="mono">Implied volatility</td><td class="mono">Compare to 52-wk range</td></tr>
    <tr><td>Delta</td><td class="mono">Directional exposure</td><td class="mono">0.20–0.30 for short premium</td></tr>
    <tr><td>Theta</td><td class="mono">Daily decay</td><td class="mono">Higher = better for sellers</td></tr>
    <tr><td>Gamma</td><td class="mono">Delta acceleration</td><td class="mono">Watch near expiration</td></tr>
    <tr><td>Vega</td><td class="mono">IV sensitivity</td><td class="mono">High for LEAPS</td></tr>
  </tbody>
</table>

<h3 class="block-title">Placing a Trade on Webull</h3>
<ol>
  <li><strong>Search ticker</strong> (e.g., SPY) → tap Options tab.</li>
  <li><strong>Select expiration</strong> at the top. Tap the desired date.</li>
  <li><strong>Find your strike</strong>. Calls on the left, puts on the right.</li>
  <li><strong>Tap the bid (to sell) or ask (to buy)</strong>. Order ticket appears.</li>
  <li><strong>Configure order</strong>: quantity, limit price (use the midpoint for liquidity), time-in-force (day or GTC).</li>
  <li><strong>Review Greeks</strong> — Webull shows Delta, Gamma, Theta, Vega, Rho below the order ticket.</li>
  <li><strong>Review P&L diagram</strong> — Webull renders the payoff diagram. Verify max loss, max gain, breakevens.</li>
  <li><strong>Submit</strong> — confirm.</li>
</ol>

<h3 class="block-title">Webull-Specific Features</h3>
<ul>
  <li><strong>Real-time Greeks</strong> — visible without subscription (a competitive advantage).</li>
  <li><strong>Built-in P&L diagram</strong> — visual learners' paradise.</li>
  <li><strong>Mobile-first</strong> — better on phone than desktop for basic trades.</li>
  <li><strong>Free real-time data</strong> — no Level 2 fees for basic data.</li>
  <li><strong>Limitation</strong>: no advanced multi-leg order entry beyond 4 legs. Iron condors work; complex ratio spreads don't.</li>
  <li><strong>Limitation</strong>: limited conditional orders and algorithmic strategies.</li>
</ul>

<div class="callout info">
  <div class="callout-title">📋 Webull Paper Trade Exercise #1 — Long Call</div>
  <p>Pick a liquid ETF (SPY or QQQ) with low IV Rank. Buy 1 ATM call, 60 DTE. Hold for 2 weeks. Track daily: Delta, Theta decay, P&L. Exit at 30 DTE regardless. Document the Theta bleed in dollars.</p>
</div>

<div class="callout info">
  <div class="callout-title">📋 Webull Paper Trade Exercise #2 — Cash-Secured Put</div>
  <p>Pick a stock you want to own. Sell 1 OTM put (0.25 Delta), 30 DTE. Track premium decay. Exit at 50% profit or roll at 21 DTE. If assigned in paper, transition to a covered call (the Wheel).</p>
</div>

<div class="callout info">
  <div class="callout-title">📋 Webull Paper Trade Exercise #3 — Iron Condor</div>
  <p>Wait for SPY IV Rank &gt; 40. Build a 5-point wide iron condor at 16-Delta short strikes, 30 DTE. Track Theta, Gamma, and Vega daily. Take profit at 50% of credit or exit at 21 DTE.</p>
</div>

<div class="callout pro">
  <div class="callout-title">🏛️ Institutional Insight</div>
  <p>Webull is excellent for learning and small accounts. Its Greeks and P&L visualization rival paid platforms. For professional use, transition to IBKR TWS once you exceed $50K in capital or need multi-leg advanced orders. Webull's strength is simplicity; IBKR's strength is depth.</p>
</div>

<h3 class="block-title">Webull Quirks to Know</h3>
<ul>
  <li><strong>Mid-price fills are not guaranteed</strong> — use limit orders at the midpoint; market orders in options are dangerous.</li>
  <li><strong>Assignment notifications</strong> come via push notification — enable them.</li>
  <li><strong>Margin requirements</strong> update overnight — check before market open.</li>
  <li><strong>IV display</strong> uses 30-day expected volatility — useful but not IV Rank. Use a separate IV Rank tool.</li>
  <li><strong>0DTE support</strong> — Webull supports daily expirations; use with extreme caution.</li>
</ul>
`,
      checklist: [
        'Configure Webull paper trading account and options approval level',
        'Navigate the option chain: strikes, IV, Greeks, OI, volume',
        'Place a paper trade: long call, cash-secured put, iron condor',
        'Document Theta decay and Greeks behavior over the trade lifecycle'
      ]
    },

    {
      id: 'L36', title: 'IBKR TWS Walkthrough & Course Capstone', tag: 'platform',
      subtitle: 'Institutional-grade platform: Risk Navigator, multi-leg, analytics',
      body: `
<p class="lead">Interactive Brokers' Trader Workstation (TWS) is the institutional-grade platform. It offers advanced multi-leg order entry, real-time portfolio Greeks via Risk Navigator, conditional orders, and the deepest liquidity access in retail. This is the platform professional retail traders and small funds use.</p>

<h3 class="block-title">IBKR Setup for Options</h3>
<ol>
  <li><strong>Open an account</strong> — IBKR Pro or Lite. Pro has better routing; Lite has no commissions.</li>
  <li><strong>Apply for options approval</strong>: Account Management → Trading Permissions → Options. Levels mirror Webull.</li>
  <li><strong>Enable Paper Trading</strong>: Account → Paper Trading Account. Separate login, $1M paper.</li>
  <li><strong>Configure TWS</strong>: download TWS, log in with paper credentials.</li>
  <li><strong>Add Option Trader tool</strong>: New Window → Option Trader. This is the core options workspace.</li>
</ol>

<h3 class="block-title">TWS Option Trader Workspace</h3>
<table class="data">
  <thead><tr><th>Panel</th><th>Function</th><th>How to Use</th></tr></thead>
  <tbody>
    <tr><td>Option Chain</td><td class="mono">Strikes and expirations</td><td class="mono">Configure columns: IV, Delta, OI, volume</td></tr>
    <tr><td>Order Management Panel</td><td class="mono">Working orders + fills</td><td class="mono">Modify, cancel, scale</td></tr>
    <tr><td>Strategy Builder</td><td class="mono">Multi-leg construction</td><td class="mono">Up to 4+ legs; iron condors, butterflies, ratios</td></tr>
    <tr><td>Greeks Display</td><td class="mono">Real-time per-leg and net Greeks</td><td class="mono">Configure to show all five Greeks</td></tr>
    <tr><td>Price Risk Navigator</td><td class="mono">Portfolio-level Greeks</td><td class="mono">What-if scenarios, stress tests</td></tr>
    <tr><td>Volatility Lab</td><td class="mono">IV Rank, term structure, skew</td><td class="mono">Pre-trade IV screening</td></tr>
  </tbody>
</table>

<h3 class="block-title">Placing a Multi-Leg Trade in TWS</h3>
<ol>
  <li><strong>Open Option Trader</strong>, search ticker (e.g., SPX).</li>
  <li><strong>Select expiration</strong> from the dropdown.</li>
  <li><strong>Right-click a strike</strong> → "Add Leg" → Buy/Sell Call/Put. Repeat for each leg.</li>
  <li><strong>Strategy Builder</strong> auto-detects (e.g., "Iron Condor").</li>
  <li><strong>Configure each leg's strike and quantity</strong>.</li>
  <li><strong>Review net Greeks</strong> in the strategy panel: Delta, Gamma, Theta, Vega, Rho.</li>
  <li><strong>Review P&L diagram</strong> — TWS renders it with current and expiration scenarios.</li>
  <li><strong>Set limit price</strong> at the natural midpoint for liquidity.</li>
  <li><strong>Submit</strong> — confirm. TWS routes via SMART (best of all exchanges).</li>
</ol>

<h3 class="block-title">Risk Navigator — Portfolio Greeks</h3>
<p>The killer feature of TWS:</p>
<ol>
  <li><strong>New Window → Risk Navigator</strong>.</li>
  <li><strong>View portfolio Greeks</strong> in real time: net Delta, Gamma, Theta, Vega, Rho across all positions.</li>
  <li><strong>What-If scenarios</strong>: simulate a 5% SPX drop or VIX spike to see portfolio P&L impact.</li>
  <li><strong>Stress test</strong>: apply historical scenarios (March 2020, Oct 2008) to your live portfolio.</li>
  <li><strong>Set Greek limits</strong>: alert when net Delta exceeds threshold.</li>
</ol>

<div class="callout pro">
  <div class="callout-title">🏛️ Institutional Insight</div>
  <p>IBKR's Risk Navigator is the closest retail access to institutional portfolio risk management. Use it religiously: before any new trade, simulate its impact on portfolio Greeks. Set max Delta limits. Stress test against crashes. This is how small funds operate; it's available to every IBKR customer.</p>
</div>

<h3 class="block-title">IBKR-Specific Advantages</h3>
<ul>
  <li><strong>SMART routing</strong> — best execution across all 15 option exchanges.</li>
  <li><strong>Multi-leg up to 4+ legs</strong> — iron condors, butterflies, ratio spreads in one ticket.</li>
  <li><strong>Conditional orders</strong> — bracket orders, OCO (one-cancels-other), trailing stops.</li>
  <li><strong>Volatility Lab</strong> — IV Rank, term structure, skew visualization.</li>
  <li><strong>Portfolio Margin</strong> — capital efficiency for accounts &gt; $110K.</li>
  <li><strong>API access</strong> — full programmatic trading via IB Gateway.</li>
  <li><strong>Global access</strong> — options on European and Asian underlyings.</li>
</ul>

<h3 class="block-title">IBKR Limitations</h3>
<ul>
  <li><strong>Steeper learning curve</strong> — TWS is dense; expect 1–2 weeks to feel comfortable.</li>
  <li><strong>Mobile app is limited</strong> — not for advanced multi-leg on the go.</li>
  <li><strong>Customer service</strong> — slower than Webull for non-urgent matters.</li>
  <li><strong>Data fees</strong> — real-time OPRA data is $1.50–$10/month depending on level.</li>
  <li><strong>Account minimums</strong> — $0 for Lite; Pro has activity fees if &lt; $100K balance.</li>
</ul>

<div class="callout info">
  <div class="callout-title">📋 IBKR Paper Trade Exercise #1 — Portfolio Greeks</div>
  <p>Open Risk Navigator. Add 3 paper positions: 1 SPY long call, 1 SPY iron condor, 1 cash-secured put on AAPL. Track net portfolio Delta, Gamma, Theta, Vega daily for 2 weeks. Simulate a 5% SPY drop in What-If and document the P&L impact.</p>
</div>

<div class="callout info">
  <div class="callout-title">📋 IBKR Paper Trade Exercise #2 — Iron Condor</div>
  <p>Build an iron condor on SPX, 5-point wide, 16-Delta short strikes, 30 DTE. Use the Strategy Builder to construct all 4 legs in one ticket. Track Theta, Gamma, and Vega via Risk Navigator. Take profit at 50% of credit or exit at 21 DTE.</p>
</div>

<div class="callout info">
  <div class="callout-title">📋 IBKR Paper Trade Exercise #3 — Stress Test</div>
  <p>After building a $100K paper portfolio, run the Risk Navigator stress test against March 2020 and October 2008 scenarios. Document the portfolio drawdown. Adjust your tail-risk hedge (add 1 OTM SPX put) and re-run the stress test. Quantify the improvement.</p>
</div>

<h3 class="block-title">Course Capstone — The 30-Day Practice Plan</h3>
<p>You've completed 36 lessons. Now build skill through deliberate practice:</p>
<ol>
  <li><strong>Week 1</strong>: Webull paper trading — Long Call, Long Put, Cash-Secured Put, Covered Call (4 trades, 7 DTE each). Journal every Greek and P&L.</li>
  <li><strong>Week 2</strong>: IBKR paper trading — Bull Call Spread, Bear Put Spread, Iron Condor, Iron Butterfly. Use Risk Navigator to track portfolio Greeks.</li>
  <li><strong>Week 3</strong>: Run the Wheel in paper for 30 days — CSP → assignment → CC → called away → repeat. Track all premiums.</li>
  <li><strong>Week 4</strong>: Stress test your paper portfolio. Add a tail-risk hedge. Compare pre- and post-hedge stress test results.</li>
</ol>

<div class="callout success">
  <div class="callout-title">🎓 Course Completion</div>
  <p>You have completed the Options Masterclass. You should now be able to: read option symbols and chains fluently; construct any of the major strategies from memory; calculate Greeks and P&L impacts; identify IV environments and select appropriate strategies; avoid the seven deadly sins; size positions by risk budget; stress test portfolios; and execute on both Webull and IBKR. <strong>The next step is deliberate practice with paper capital, then small live positions, then systematic scaling.</strong></p>
</div>

<div class="callout warning">
  <div class="callout-title">⚠ Final Risk Reminder</div>
  <p>Options trading entails significant risk of loss. This course is educational, not advisory. Paper trading does not replicate live-market liquidity, slippage, emotional pressure, or black-swan events. Start live trading with capital you can afford to lose entirely. Build edge in paper before deploying capital. Compounding is slow; account-killing is fast.</p>
</div>

<h3 class="block-title">Lifelong Learning Resources</h3>
<ul>
  <li><strong>CBOE Options Institute</strong> — exchange-level continued education</li>
  <li><strong>tastylive</strong> — daily live market context and research</li>
  <li><strong>Option Alpha</strong> — probability-based systematic trading</li>
  <li><strong>VIX Central</strong> — VIX term structure tracking</li>
  <li><strong>John C. Hull</strong> — <em>Options, Futures, and Other Derivatives</em> (textbook)</li>
  <li><strong>Lawrence McMillan</strong> — <em>Options as a Strategic Investment</em> (reference)</li>
  <li><strong>Euan Sinclair</strong> — <em>Volatility Trading</em> (advanced)</li>
</ul>
`,
      checklist: [
        'Configure IBKR TWS paper trading and add Option Trader + Risk Navigator',
        'Construct a multi-leg trade via Strategy Builder with portfolio Greeks review',
        'Run a stress test on a paper portfolio using historical scenarios',
        'Complete the 30-day capstone practice plan across Webull and IBKR'
      ]
    }

  ]
}

,

/* ===========================================================================
   MODULE 10 — INSTITUTIONAL PRACTITIONER ESSENTIALS
   The indispensable knowledge a professional demands beyond the basics
   =========================================================================== */
{
  id: 'm10', title: 'Practitioner Essentials', icon: '🏛️', subtitle: 'The institutional layer beyond the basics',
  lessons: [

    {
      id: 'L37', title: 'Put-Call Parity & Synthetic Positions', tag: 'foundations',
      subtitle: 'The foundational no-arbitrage relationship that prices all options',
      body: `
<p class="lead">Put-call parity is the single most important relationship in options pricing. It states that a call and a put at the same strike and expiration, combined with the underlying and cash, must produce an identical payoff — otherwise arbitrage exists. Every option price on every exchange is implicitly checked against parity by market makers and algorithms.</p>

<h3 class="block-title">The Parity Formula</h3>
<div class="formula">C − P = S − PV(K) = S − K·e^(−rT)

Where:
  C = call price
  P = put price
  S = stock price
  K = strike price
  r = risk-free rate
  T = time to expiration (years)</div>

<p>The relationship says: <em>long call + short put = long stock + short bond (present value of strike)</em>. If this equality breaks down by more than transaction costs, an arbitrageur can construct a risk-free profit.</p>

<h3 class="block-title">The Six Synthetic Positions</h3>
<p>Parity gives us six equivalent "synthetic" constructions — each long position has a synthetic equivalent made from the other three instruments:</p>
<table class="data">
  <thead><tr><th>Position</th><th>Synthetic Equivalent</th><th>Why It Works</th></tr></thead>
  <tbody>
    <tr><td><strong>Long Stock</strong></td><td>Long Call + Short Put (same strike)</td><td>C − P = S − PV(K); rearranged</td></tr>
    <tr><td><strong>Short Stock</strong></td><td>Short Call + Long Put</td><td>Mirror of long stock</td></tr>
    <tr><td><strong>Long Call</strong></td><td>Long Stock + Long Put</td><td>"Protective put" = synthetic call</td></tr>
    <tr><td><strong>Short Call</strong></td><td>Short Stock + Short Put</td><td>Mirror of long call</td></tr>
    <tr><td><strong>Long Put</strong></td><td>Short Stock + Long Call</td><td>Synthetic insurance</td></tr>
    <tr><td><strong>Short Put</strong></td><td>Long Stock + Short Call</td><td>= covered call</td></tr>
  </tbody>
</table>

<p class="example"><div class="example-label">Synthetic Long Stock</div>
XYZ at $100. The 100-strike call trades at $5; the 100-strike put trades at $4.50. Risk-free rate 5%, 1-year expiration.<br>
<strong>Synthetic long stock cost</strong>: $5 (call debit) − $4.50 (put credit) = <strong>$0.50 net debit</strong>.<br>
<strong>Parity check</strong>: S − PV(K) = $100 − $100·e^(−0.05) = $100 − $95.12 = <strong>$4.88</strong>.<br>
<strong>Discrepancy</strong>: synthetic costs $0.50 but should cost $4.88 — that's a $4.38 arbitrage! Buy the synthetic (long call + short put) for $0.50, short the actual stock at $100, lend $95.12 at 5%. At expiration: collect $100 from the stock short covering with the synthetic exercise; owe $100 strike; net risk-free profit = $4.38 per share.
</p>

<h3 class="block-title">Why Parity Matters in Practice</h3>
<ul>
  <li><strong>Pricing discipline</strong> — market makers quote calls and puts such that parity never violates (after transaction costs). Mispricings are closed in milliseconds.</li>
  <li><strong>Synthetic construction</strong> — when liquidity in one leg is poor, professionals construct the synthetic from the other three. E.g., if a deep-ITM put has no bid, build a synthetic put (short stock + short call).</li>
  <li><strong>Dividend and rate extraction</strong> — parity makes the cost of carry (r − q) explicit. Traders use this to extract dividend expectations from option prices.</li>
  <li><strong>Arbitrage detection</strong> — when parity breaks (rare in liquid markets), box spreads and conversion/reversal trades capture the gap.</li>
</ul>

<h3 class="block-title">Conversion and Reversal Arbitrage</h3>
<p>Two classic arbitrage trades built on parity:</p>
<ul>
  <li><strong>Conversion</strong>: long stock + long put + short call (same strike). If put is overpriced relative to call, this captures the mispricing.</li>
  <li><strong>Reversal</strong>: short stock + short put + long call. Mirror of conversion.</li>
</ul>
<p>Both are delta-neutral and produce risk-free profit if parity is violated. In modern electronic markets, these opportunities exist only for milliseconds and are captured by HFT algorithms.</p>

<h3 class="block-title">The Box Spread</h3>
<p>A box spread is a pure interest-rate play constructed from two spreads:</p>
<div class="formula">Box = Bull Call Spread (K1, K2) + Bear Put Spread (K1, K2)
    = (Long K1 call + Short K2 call) + (Short K1 put + Long K2 put)
    Payoff at expiration = K2 − K1 (fixed, regardless of stock price)</div>
<p>Since the payoff is fixed, the box's market price should equal PV(K2 − K1) at the risk-free rate. If it trades higher, short the box (lend at risk-free). If lower, buy the box (borrow at risk-free). Box spreads are used by institutions to synthesize risk-free borrowing or lending at the option-implied rate.</p>

<div class="callout pro">
  <div class="callout-title">🏛️ Institutional Insight</div>
  <p>Professionals don't think in terms of "calls vs puts" — they think in terms of <strong>exposures</strong>. A long call and a long-put-plus-long-stock are the same position. When you build a covered call, you've actually built a short put (per parity). When you build a protective put, you've built a long call. Understanding parity collapses the apparent complexity of options into a small number of economic exposures. <strong>Every options strategy is a permutation of the same four building blocks</strong>.</p>
</div>

<h3 class="block-title">Dividends and Parity</h3>
<p>For dividend-paying stocks, parity becomes:</p>
<div class="formula">C − P = S − PV(K) − PV(D)
Where PV(D) = present value of dividends paid during the option's life</div>
<p>Dividends reduce the forward price of the stock, which reduces call values and increases put values. This is why ITM calls on dividend-paying stocks get exercised early — the call holder captures the dividend by exercising the day before ex-div.</p>
`,
      checklist: [
        'State the put-call parity formula and define each variable',
        'Construct the six synthetic positions from memory',
        'Identify a parity violation and the arbitrage trade to capture it',
        'Explain why covered calls and short puts are economically equivalent'
      ]
    },

    {
      id: 'L38', title: 'Volatility Skew, Smile & Surface', tag: 'greeks',
      subtitle: 'The 3D volatility surface — why IV is not constant across strikes',
      body: `
<p class="lead">Black-Scholes assumes volatility is constant. Reality: implied volatility varies systematically across strikes (skew) and across expirations (term structure). The resulting three-dimensional surface — IV as a function of strike and time — is the most important object in modern options pricing.</p>

<h3 class="block-title">Skew vs Smile</h3>
<table class="data">
  <thead><tr><th>Shape</th><th>What It Means</th><th>Typical Asset</th></tr></thead>
  <tbody>
    <tr><td><strong>Smile</strong></td><td>IV lowest at ATM, rises symmetrically for ITM and OTM</td><td>FX (EUR/USD, USD/JPY)</td></tr>
    <tr><td><strong>Smirk / Skew</strong></td><td>IV rises asymmetrically — higher for OTM puts than OTM calls</td><td>Equities (SPX, AAPL)</td></tr>
    <tr><td><strong>Reverse Skew</strong></td><td>IV higher for OTM calls than OTM puts</td><td>Commodities (oil, gold)</td></tr>
  </tbody>
</table>

<h3 class="block-title">Why Equity Skew Exists</h3>
<p>Three structural reasons OTM equity puts trade at higher IV than OTM calls:</p>
<ol>
  <li><strong>Crash protection demand</strong> — institutions structurally buy OTM puts for portfolio insurance. Persistent demand bids up put IV.</li>
  <li><strong>Dealer hedging</strong> — dealers who sell OTM puts to institutions must short stock to delta-hedge. In a crash, they short more, amplifying the crash. This dynamic is priced into put IV.</li>
  <li><strong>Log-normal fat tails</strong> — Black-Scholes assumes log-normal returns; real equity returns have fat left tails (crashes). OTM puts price in this non-log-normality.</li>
</ol>

<p class="example"><div class="example-label">SPX Skew Snapshot (typical)</div>
SPX at 5000, 30 DTE:<br>
• 4000 put (20% OTM): IV = <strong>35%</strong><br>
• 4500 put (10% OTM): IV = <strong>25%</strong><br>
• 5000 ATM: IV = <strong>18%</strong><br>
• 5500 call (10% OTM): IV = <strong>16%</strong><br>
• 6000 call (20% OTM): IV = <strong>15%</strong><br>
<strong>Skew</strong> = 35% − 15% = <strong>20 vol points</strong> between 20% OTM put and 20% OTM call.
</p>

<h3 class="block-title">The 3D Volatility Surface</h3>
<p>The surface is IV plotted against two axes: strike (x-axis) and time to expiration (y-axis). The resulting 3D shape is the complete picture of how the market prices volatility risk for a given underlying.</p>
<ul>
  <li><strong>Strike axis</strong>: skew — IV varies across strikes</li>
  <li><strong>Time axis</strong>: term structure — IV varies across expirations</li>
  <li><strong>Combined</strong>: a surface that institutional desks monitor in real time</li>
</ul>

<h3 class="block-title">Term Structure — Contango vs Backwardation</h3>
<table class="data">
  <thead><tr><th>Shape</th><th>Meaning</th><th>Regime</th></tr></thead>
  <tbody>
    <tr><td>Contango</td><td>Front IV &lt; back IV (upward sloping)</td><td>Normal / calm markets</td></tr>
    <tr><td>Backwardation</td><td>Front IV &gt; back IV (downward sloping)</td><td>Stress / crash regime</td></tr>
    <tr><td>Humped</td><td>IV peaks at intermediate expiration</td><td>Event-driven (earnings, election)</td></tr>
  </tbody>
</table>

<p>In contango, the VIX futures curve rolls down to spot VIX — a structural drag on long VIX ETPs (VXX, UVXY). In backwardation, those same ETPs gain roll yield. <strong>Long-term holding of long-volatility ETPs is structurally negative EV</strong> due to contango drag.</p>

<h3 class="block-title">Reading Skew for Trade Selection</h3>
<p>Skew tells you which side of the option chain is relatively expensive:</p>
<ul>
  <li><strong>Steep put skew</strong> (typical equities): OTM puts are expensive → sell OTM puts (CSPs), buy OTM calls (cheaper).</li>
  <li><strong>Steep call skew</strong> (commodities, takeover targets): OTM calls expensive → sell OTM calls, buy OTM puts.</li>
  <li><strong>Flat skew</strong> (calm markets, no crash demand): no relative edge from skew; trade based on absolute IV.</li>
  <li><strong>Inverted skew</strong> (post-crash): OTM puts extremely expensive → avoid buying puts; sell put spreads instead.</li>
</ul>

<h3 class="block-title">Risk Reversal — The Skew Trade</h3>
<p>A risk reversal is the canonical skew trade: <strong>sell an OTM put, buy an OTM call</strong> (same delta magnitude, e.g., 25-Delta). The net debit/credit measures skew.</p>
<ul>
  <li>If skew is steep (puts expensive), the reversal is a <strong>net credit</strong> — you get paid to be long the upside.</li>
  <li>If skew is flat, the reversal is roughly zero-cost.</li>
  <li>If skew is inverted, the reversal is a <strong>net debit</strong>.</li>
</ul>
<p>The 25-Delta risk reversal is a standard institutional quote: "SPX 1-month 25-delta risk reversal" tells you the skew in vol points.</p>

<h3 class="block-title">Volatility of Volatility (VVIX)</h3>
<p>The VVIX measures the implied volatility of VIX options — the "vol of vol." High VVIX = volatile volatility regime (stress). Low VVIX = stable vol regime. VVIX &gt; 120 typically coincides with market stress; VVIX &lt; 80 with calm.</p>

<div class="callout pro">
  <div class="callout-title">🏛️ Institutional Insight</div>
  <p>Professional option desks don't quote option prices in dollars — they quote in <strong>implied volatility</strong>. "The 30-delta 1-month put is 22 vol" — that's the language. The volatility surface is the underlying object; everything else is derived. When you trade options, you're really trading points on a 3D surface that's constantly shifting. Understanding this collapses the apparent chaos of "why is this option $2.50?" into a coherent system.</p>
</div>

<h3 class="block-title">Practical Skew Rules</h3>
<ol>
  <li><strong>Check skew before any directional trade</strong> — steep put skew favors put sellers over call buyers.</li>
  <li><strong>Use risk reversals to express skew views</strong> — sell the expensive side, buy the cheap side.</li>
  <li><strong>Monitor term structure</strong> via vixcentral.com for VIX, your broker for equity options.</li>
  <li><strong>Avoid long VIX ETPs (VXX, UVXY) long-term</strong> — contango roll yield destroys value.</li>
  <li><strong>In stress (backwardation)</strong>, the curve normalizes within weeks — sell back-month VIX, buy front-month.</li>
</ol>
`,
      checklist: [
        'Distinguish smile vs smirk vs reverse skew and which asset class exhibits each',
        'Explain the three structural reasons equity put skew exists',
        'Read a typical SPX skew snapshot and identify which side is expensive',
        'Construct a 25-Delta risk reversal as a skew trade'
      ]
    },

    {
      id: 'L39', title: 'Dealer Positioning, GEX & Vanna Flows', tag: 'greeks',
      subtitle: 'Modern market microstructure — why dealer hedging drives intraday vol',
      body: `
<p class="lead">Since 2018, institutional options trading has been transformed by understanding <strong>dealer gamma exposure (GEX)</strong> — the aggregate net gamma of market makers across the option chain. Positive GEX dampens volatility; negative GEX amplifies it. This single concept explains why some days the market grinds quietly and other days it explodes.</p>

<h3 class="block-title">What Is Dealer Gamma Exposure?</h3>
<p>Market makers (dealers) are the counterparty to most customer option trades. They hedge their book by buying/selling the underlying to stay delta-neutral. <strong>Net dealer gamma</strong> is the sum of (per-strike open interest × gamma × 100 × spot² × 0.01) across all options.</p>
<div class="formula">GEX = Σ (OI × Γ × 100 × S² × 0.01 × sign)
Where the sign convention follows standard practitioner methodology (SpotGamma/SqueezeMetrics):
call OI contributes positively, put OI contributes negatively.
Positive GEX = dealers net long gamma = stable market;
Negative GEX = dealers net short gamma = trending market.</div>

<h3 class="block-title">Positive GEX vs Negative GEX Regimes</h3>
<table class="data">
  <thead><tr><th>Regime</th><th>Dealer Positioning</th><th>Stock Behavior</th><th>Volatility</th></tr></thead>
  <tbody>
    <tr><td><strong>Positive GEX</strong></td><td>Net long gamma</td><td>Mean-reverting (buy dips, sell rips)</td><td class="pos">Suppressed</td></tr>
    <tr><td><strong>Negative GEX</strong></td><td>Net short gamma</td><td>Trending (sell dips, buy rips)</td><td class="neg">Amplified</td></tr>
    <tr><td><strong>Zero GEX (gamma flip)</strong></td><td>Neutral</td><td>Unstable — regime transition</td><td class="mono">Regime shift</td></tr>
  </tbody>
</table>

<h3 class="block-title">How GEX Works Mechanically</h3>
<p><strong>Positive GEX regime</strong>: dealers are net long gamma. When the stock rises, dealers' delta goes up — they must <em>short</em> stock to rebalance. Their selling caps the rally. When the stock falls, dealers' delta goes down — they must <em>buy</em> stock. Their buying supports the dip. Result: <strong>mean-reversion, low realized vol</strong>.</p>

<p><strong>Negative GEX regime</strong>: dealers are net short gamma (typically from selling OTM calls to retail). When the stock rises, dealers' delta goes more negative — they must <em>buy</em> stock to rebalance. Their buying pushes the stock higher, which forces more buying. Result: <strong>positive feedback loop, high realized vol — the gamma squeeze</strong>.</p>

<p class="example"><div class="example-label">GME January 2021 — Negative GEX Cascade</div>
Dealers were massively short GME calls (sold to retail call buyers). Net dealer gamma was deeply negative.<br>
<strong>Day 1</strong>: Stock rises from $20 to $40. Dealers' negative delta increases; they buy stock to re-hedge.<br>
<strong>Their buying pushes GME to $80</strong>. Their delta increases more; they buy more.<br>
<strong>Feedback loop</strong>: $80 → $150 → $250 → $400 in 5 days. Each uptick forced more dealer buying.<br>
<strong>Result</strong>: a 20× move in 2 weeks with no fundamental change. <strong>This is the gamma squeeze made visible.</strong>
</p>

<h3 class="block-title">The Gamma Flip Level</h3>
<p>There's a specific spot price at which net dealer GEX crosses zero — the <strong>gamma flip</strong>. Above this level, dealers are positive gamma (mean-reversion regime). Below it, negative gamma (trending regime). The flip level is published daily by services like SpotGamma, Tier1Alpha, MenthorQ, Goldman Sachs, JPM.</p>
<ul>
  <li><strong>Spot above flip</strong>: expect quiet, range-bound trading.</li>
  <li><strong>Spot below flip</strong>: expect trend and volatility expansion.</li>
  <li><strong>Crossing the flip</strong>: regime transition — vol expands, patterns change.</li>
</ul>

<h3 class="block-title">Vanna Flows — The Volatility Channel</h3>
<p>Vanna (∂Delta/∂σ) is the second-order Greek that captures how dealer Delta changes when IV changes. In a vol spike:</p>
<ol>
  <li>OTM put IV rises faster than ATM IV (skew steepens).</li>
  <li>Dealers who sold OTM puts see their Delta change — they must sell more stock.</li>
  <li>Their selling pushes the stock down, which raises put IV further.</li>
  <li><strong>Feedback loop</strong>: vol up → dealer sells stock → stock down → vol up more.</li>
</ol>
<p>This is the "Vanna crash" dynamic — distinct from but related to negative gamma. The October 1987 crash, August 2015 devaluation, February 2018 Volmageddon, and March 2020 COVID crash all exhibited Vanna-driven feedback.</p>

<h3 class="block-title">How to Track GEX</h3>
<table class="data">
  <thead><tr><th>Service</th><th>Coverage</th><th>Cost</th></tr></thead>
  <tbody>
    <tr><td>SpotGamma</td><td>Daily GEX levels, key strikes, HIRO indicator</td><td>$75–$200/month</td></tr>
    <tr><td>Tier1Alpha</td><td>Institutional-grade flow analytics</td><td>$200+/month</td></tr>
    <tr><td>MenthorQ</td><td>Free GEX dashboard</td><td>Free</td></tr>
    <tr><td>Goldman / JPM research</td><td>Institutional clients only</td><td>Included in prime brokerage</td></tr>
    <tr><td>OCC open interest + manual calc</td><td>DIY</td><td>Free but labor-intensive</td></tr>
  </tbody>
</table>

<div class="callout pro">
  <div class="callout-title">🏛️ Institutional Insight</div>
  <p>Every modern macro hedge fund and options desk tracks GEX daily. The "spot above flip = buy dips, spot below flip = sell rips" rule is now standard practitioner knowledge. The 0DTE explosion since 2022 has made GEX even more important — daily option volume has tripled, and dealer gamma positioning is now the dominant intraday flow driver. <strong>If you don't know the gamma flip level for SPX, you're trading blind to the largest single source of intraday flow.</strong></p>
</div>

<h3 class="block-title">Practical GEX Rules</h3>
<ol>
  <li><strong>Check the gamma flip level every morning</strong> before market open.</li>
  <li><strong>Above flip</strong>: expect mean-reversion; sell iron condors, buy dips.</li>
  <li><strong>Below flip</strong>: expect trending vol; reduce short premium, hedge tail.</li>
  <li><strong>Watch the largest option OI strikes</strong> — they act as magnets (max pain) and resistance/support.</li>
  <li><strong>Earnings/FOMC days invert the rules</strong> — GEX positioning matters less when binary events dominate.</li>
</ol>

<h3 class="block-title">Why This Wasn't in Textbooks 10 Years Ago</h3>
<p>GEX analysis emerged from practitioner research in 2017–2020, popularized by SpotGamma, SqueezeMetrics, and academic work by Barbon and Buraschi. The 2020–2022 explosion in retail option volume (and 0DTE in 2022+) made dealer positioning the dominant driver of intraday SPX behavior. <strong>This is the most important new concept in options trading in the past decade</strong>, and any course that omits it is teaching you the 2010 version of the market.</p>
`,
      checklist: [
        'Define dealer gamma exposure (GEX) and compute it conceptually',
        'Distinguish positive GEX (mean-reversion) from negative GEX (trending) regimes',
        'Identify the gamma flip level and its significance for regime change',
        'Track GEX via SpotGamma, MenthorQ, or broker research daily'
      ]
    },

    {
      id: 'L40', title: 'Beta-Weighted Portfolio Greeks', tag: 'risk',
      subtitle: 'How institutions manage risk across underlyings in a unified framework',
      body: `
<p class="lead">A portfolio holding options on SPY, AAPL, TSLA, and NVDA has Deltas measured in different "currencies" — share-equivalents of different stocks. To manage portfolio-level directional risk, professionals <strong>beta-weight</strong> all positions to a single reference (typically SPY), producing a unified risk picture.</p>

<h3 class="block-title">Why Beta-Weighting Is Necessary</h3>
<p>Consider a portfolio with:</p>
<ul>
  <li>+200 Delta on SPY (long 200 SPY share-equivalents)</li>
  <li>−150 Delta on AAPL (short 150 AAPL share-equivalents)</li>
  <li>+300 Delta on TSLA (long 300 TSLA share-equivalents)</li>
</ul>
<p>Raw sum: +350 Delta. But this is meaningless — 1 share of TSLA is not equivalent to 1 share of SPY. They have different prices, volatilities, and correlations to the market. <strong>Beta-weighting converts everything to SPY-equivalents.</strong></p>

<h3 class="block-title">The Beta-Weighting Formula</h3>
<div class="formula">Beta-weighted Delta (in SPY shares) = Position Delta × (Underlying price / SPY price) × β

Where β = the underlying's beta to SPY (regression coefficient of daily returns)</div>

<p class="example"><div class="example-label">Beta-Weighting Example</div>
Portfolio:<br>
• SPY: +200 Delta, SPY at $500<br>
• AAPL: −150 Delta, AAPL at $190, β = 1.20<br>
• TSLA: +300 Delta, TSLA at $240, β = 2.10<br><br>
<strong>Beta-weighted to SPY</strong>:<br>
• SPY: +200 (already SPY)<br>
• AAPL: −150 × ($190/$500) × 1.20 = −150 × 0.38 × 1.20 = <strong>−68.4 SPY shares</strong><br>
• TSLA: +300 × ($240/$500) × 2.10 = +300 × 0.48 × 2.10 = <strong>+302.4 SPY shares</strong><br><br>
<strong>Portfolio beta-weighted Delta</strong>: 200 − 68.4 + 302.4 = <strong>+434 SPY-equivalent shares</strong><br>
<strong>At SPY $500</strong>: this is $217,000 of SPY-equivalent long exposure.
</p>

<h3 class="block-title">Portfolio-Level Greek Dashboard</h3>
<p>The full institutional portfolio Greeks dashboard extends this approach to every Greek:</p>
<table class="data">
  <thead><tr><th>Greek</th><th>Beta-Weighted To</th><th>What It Tells You</th></tr></thead>
  <tbody>
    <tr><td>Delta</td><td>SPY shares</td><td>Net directional exposure to market</td></tr>
    <tr><td>Gamma</td><td>SPY shares per 1% SPY move</td><td>How Delta changes as market moves</td></tr>
    <tr><td>Theta</td><td>$ per day</td><td>Daily time decay income/expense</td></tr>
    <tr><td>Vega</td><td>$ per 1 vol point</td><td>Exposure to volatility changes</td></tr>
    <tr><td>Rho</td><td>$ per 1% rate change</td><td>Rate sensitivity (LEAPS-heavy)</td></tr>
  </tbody>
</table>

<h3 class="block-title">Setting Greek Limits</h3>
<p>Institutional desks set explicit limits on portfolio Greeks:</p>
<table class="data">
  <thead><tr><th>Greek</th><th>Typical Limit</th><th>Rationale</th></tr></thead>
  <tbody>
    <tr><td>Net Delta</td><td>±10% of NAV in SPY-equivalents</td><td>Directional cap</td></tr>
    <tr><td>Net Gamma</td><td>±5% of NAV per 1% SPY move</td><td>Convexity cap</td></tr>
    <tr><td>Net Vega</td><td>±2% of NAV per vol point</td><td>Volatility cap</td></tr>
    <tr><td>Net Theta</td><td>Positive minimum (income floor)</td><td>Time decay must pay</td></tr>
    <tr><td>Per-position Delta</td><td>±2% of NAV</td><td>Single-name concentration cap</td></tr>
  </tbody>
</table>

<h3 class="block-title">Hedging at the Portfolio Level</h3>
<p>Rather than hedging each position individually (expensive and capital-inefficient), institutions hedge the <strong>aggregate beta-weighted Delta</strong>:</p>
<ol>
  <li><strong>Compute portfolio beta-weighted Delta</strong>: e.g., +434 SPY-equivalent shares.</li>
  <li><strong>Decide desired net Delta</strong>: typically 0 (delta-neutral) or a target directional tilt.</li>
  <li><strong>Hedge the difference</strong> with one trade — short 434 SPY shares, or buy an SPY put spread.</li>
  <li><strong>Rebalance weekly</strong> as positions evolve.</li>
</ol>
<p>This is dramatically cheaper than hedging each position individually. One SPY trade replaces 5 separate hedge trades.</p>

<div class="callout pro">
  <div class="callout-title">🏛️ Institutional Insight</div>
  <p>Every multi-strategy options fund runs a beta-weighted Greek dashboard. The CIO sees one number — net SPY-equivalent Delta — and one button: hedge to neutral. This collapses the apparent chaos of "30 positions across 15 underlyings" into a single risk picture. <strong>If you have more than 5 option positions across 3+ underlyings and you're not beta-weighting, you don't know your actual risk.</strong></p>
</div>

<h3 class="block-title">Beta Estimation</h3>
<p>Beta is the regression coefficient of the underlying's daily returns against SPY's daily returns, typically over the trailing 60–180 days:</p>
<div class="formula">β = Cov(R_underlying, R_SPY) / Var(R_SPY)</div>
<p>Caveats:</p>
<ul>
  <li><strong>Beta is unstable</strong> — tech stocks' beta rose in 2022 crash, fell in 2023 AI rally. Use trailing 60-day for current regime.</li>
  <li><strong>Nonlinear positions break beta</strong> — a long TSLA put has negative beta-Delta that doesn't capture tail convexity.</li>
  <li><strong>Use adjusted beta</strong> = (2/3) × raw beta + (1/3) × 1.0 — shrinks toward market beta for stability.</li>
</ul>

<h3 class="block-title">Correlation Risk</h3>
<p>Beta-weighting assumes correlations are stable. In stress, correlations converge to 1 — everything falls together. The 2008 GFC and March 2020 COVID crash saw diversified portfolios behave like single-stock positions. <strong>Beta-weighted hedges failed</strong> because correlations spiked exactly when hedging mattered most.</p>
<p><strong>Mitigation:</strong> stress-test the portfolio assuming all betas go to 1.0 (correlation = 1). The resulting loss estimate is your tail risk in a true crash.</p>

<h3 class="block-title">IBKR Risk Navigator — The Retail Practitioner's Tool</h3>
<p>IBKR TWS Risk Navigator provides real-time beta-weighted portfolio Greeks for free to all customers:</p>
<ol>
  <li>Open Risk Navigator (New Window → Risk Navigator).</li>
  <li>Set the reference index (default SPY).</li>
  <li>View net beta-weighted Delta, Gamma, Theta, Vega in real time.</li>
  <li>Run "What-If" scenarios: simulate a 5% SPY drop or VIX spike.</li>
  <li>Set alerts when net Delta exceeds your limit.</li>
</ol>
<p>This is the closest retail access to institutional portfolio risk management.</p>
`,
      checklist: [
        'Beta-weight a multi-underlying portfolio to SPY-equivalent Delta',
        'Set portfolio Greek limits (Delta ±10% NAV, Gamma ±5%, Vega ±2%)',
        'Hedge at portfolio level rather than per-position',
        'Stress-test for correlation convergence to 1.0 in crash scenarios'
      ]
    },

    {
      id: 'L41', title: 'Dividend Impact on Options Pricing', tag: 'foundations',
      subtitle: 'How dividends modify Black-Scholes and drive early exercise',
      body: `
<p class="lead">Black-Scholes assumes the underlying pays no dividends. For real dividend-paying stocks, the Merton extension subtracts the present value of dividends from the stock price. Dividend yield systematically reduces call prices, raises put prices, and creates the dominant driver of early exercise for ITM calls.</p>

<h3 class="block-title">The Merton Model — Black-Scholes with Dividends</h3>
<div class="formula">C = S·e^(−q·T) · N(d1) − K·e^(−r·T) · N(d2)
P = K·e^(−r·T) · N(−d2) − S·e^(−q·T) · N(−d1)

Where q = continuous dividend yield
      d1 = [ln(S/K) + (r − q + σ²/2)·T] / (σ·√T)
      d2 = d1 − σ·√T</div>

<p>The dividend yield <strong>q</strong> replaces the stock price S with S·e^(−q·T) — the "dividend-adjusted spot." Higher q reduces call values (the stock's forward price is lower) and increases put values.</p>

<h3 class="block-title">Discrete Dividends vs Continuous Yield</h3>
<p>Real companies pay discrete quarterly dividends, not continuous yields. Two approaches:</p>
<ul>
  <li><strong>Discrete dividend model</strong>: subtract PV of each known dividend from spot. More accurate for individual stocks.</li>
  <li><strong>Continuous yield approximation</strong>: convert annual dividend / stock price to continuous q. Simpler, used for indexes.</li>
</ul>
<p>Most retail broker platforms use discrete dividends; institutional models use both depending on the use case.</p>

<h3 class="block-title">Effect on Call and Put Prices</h3>
<table class="data">
  <thead><tr><th>Dividend Yield</th><th>Call Price</th><th>Put Price</th><th>Reason</th></tr></thead>
  <tbody>
    <tr><td>0% (no dividend)</td><td class="mono">Highest</td><td class="mono">Lowest</td><td>Standard Black-Scholes</td></tr>
    <tr><td>1–2% (typical large cap)</td><td class="mono">Slightly lower</td><td class="mono">Slightly higher</td><td>Forward price reduced</td></tr>
    <tr><td>3–5% (REITs, MLPs, utilities)</td><td class="mono">Lower</td><td class="mono">Higher</td><td>Material forward reduction</td></tr>
    <tr><td>8%+ (high-yield BDCs, some ETFs)</td><td class="mono">Substantially lower</td><td class="mono">Substantially higher</td><td>Dividend dominates pricing</td></tr>
  </tbody>
</table>

<h3 class="block-title">The Early Exercise Decision — Calls</h3>
<p>An American call on a dividend-paying stock may be optimally exercised <strong>the day before ex-dividend</strong> if:</p>
<div class="formula">Exercise condition: Dividend &gt; remaining time value + interest on strike</div>

<p class="example"><div class="example-label">Early Exercise Math</div>
You own an XYZ $100 call, 5 DTE, with $0.10 of remaining time value. XYZ pays a $0.50 dividend tomorrow (ex-div tomorrow).<br>
<strong>If you exercise today</strong>: you capture the $0.50 dividend, lose $0.10 of time value, pay $10,000 (strike) earlier (cost: ~$0.07 interest for 5 days).<br>
<strong>Net</strong>: +$0.50 − $0.10 − $0.07 = <strong>+$0.33</strong> per share by exercising.<br>
<strong>If you hold the call</strong>: stock drops $0.50 tomorrow, your call loses ~$0.50 × Delta ≈ $0.40. Net = −$0.40 + $0.10 (remaining time value) = <strong>−$0.30</strong>.<br>
<strong>Conclusion</strong>: exercise today. This is why short ITM calls get assigned the day before ex-dividend.
</p>

<h3 class="block-title">The Early Exercise Decision — Puts</h3>
<p>American puts can also be optimally exercised early, but the rationale is different:</p>
<div class="formula">Put early exercise condition: Interest on strike &gt; remaining time value + insurance value</div>
<p>Deep-ITM puts on low-volatility stocks may be exercised early to capture interest on the strike proceeds. This is rarer than call early exercise but happens for deep-ITM puts on large-cap value stocks.</p>

<h3 class="block-title">Dividend Arbitrage</h3>
<p>When a call's market price is less than the dividend it would capture by exercise, arbitrage exists:</p>
<ol>
  <li>Buy the call (cheap).</li>
  <li>Exercise immediately to capture the dividend.</li>
  <li>Profit = dividend − call price − transaction costs.</li>
</ol>
<p>In liquid markets, this is closed by HFT algorithms. The existence of dividend arbitrage floors call prices at the dividend amount minus transaction costs.</p>

<h3 class="block-title">Special Dividends and Adjusted Options</h3>
<p>Special dividends (outside regular cycle) trigger OCC contract adjustment:</p>
<ul>
  <li><strong>Small special dividend (&lt; $12.50/contract, i.e., $0.125/share)</strong>: no adjustment; dividend flows through normally.</li>
  <li><strong>Large special dividend (&gt; $12.50/contract)</strong>: strike price is <strong>reduced</strong> by the dividend amount; contract remains 100 shares.</li>
  <li><strong>Stock dividend / split</strong>: share count and strike both adjusted to preserve notional.</li>
</ul>
<p>Always check OCC memos before trading options on stocks announcing special dividends.</p>

<h3 class="block-title">Dividend Yield and Skew</h3>
<p>High-dividend stocks exhibit different skew:</p>
<ul>
  <li><strong>Higher put IV relative to call IV</strong> — the dividend reduces forward price, so puts are "closer to ATM" in forward terms.</li>
  <li><strong>Flatter smile</strong> — dividend-paying stocks tend to be large-cap value with lower realized vol.</li>
  <li><strong>Stronger early exercise pressure</strong> on ITM calls around ex-div dates.</li>
</ul>

<div class="callout pro">
  <div class="callout-title">🏛️ Institutional Insight</div>
  <p>Dividend timing is a critical input to every option pricing model. The "dividend risk" — the risk that a company changes its dividend — is a real P&L driver for option positions. A company that suspends its dividend sees its calls jump in value (forward price rises) and puts fall. <strong>Professionals track dividend declarations and analyst dividend forecasts as a routine part of pricing.</strong> The November 2024 Apple dividend increase, for example, moved AAPL option prices by ~$0.30/contract across the curve.</p>
</div>

<h3 class="block-title">Practical Dividend Rules</h3>
<ol>
  <li><strong>Check ex-div dates before every trade</strong> — your broker's option chain should show them.</li>
  <li><strong>Short ITM calls into ex-div</strong> = high assignment risk. Close or roll before ex-div.</li>
  <li><strong>Long ITM calls into ex-div</strong> = consider exercising to capture the dividend (if it exceeds remaining time value).</li>
  <li><strong>Use dividend-aware pricing models</strong> for any dividend-paying stock. Most retail brokers do this automatically.</li>
  <li><strong>Watch for special dividends</strong> — they trigger OCC adjustments that change strike prices.</li>
</ol>
`,
      checklist: [
        'Apply the Merton model with dividend yield (q)',
        'Identify the early exercise condition for calls (dividend > time value + interest)',
        'Explain why short ITM calls face assignment risk the day before ex-dividend',
        'Recognize OCC adjustment rules for special dividends and splits'
      ]
    },

    {
      id: 'L42', title: 'Tax Treatment of Options', tag: 'risk',
      subtitle: 'Section 1256, wash sale, 60/40 treatment — why index options are tax-advantaged',
      body: `
<p class="lead">Tax treatment of options is highly asymmetric in the U.S.: broad-based index options (SPX, NDX, RUT) receive Section 1256 treatment with 60% long-term / 40% short-term capital gains rates regardless of holding period. Equity options (AAPL, TSLA) are subject to short-term rates and the wash sale rule. This single distinction can shift annual after-tax returns by 5–15%.</p>

<h3 class="block-title">Section 1256 Contracts — The Tax-Advantaged Bucket</h3>
<p>Section 1256 of the Internal Revenue Code covers "regulated futures contracts, foreign currency contracts, and non-equity options." Key features:</p>
<ul>
  <li><strong>60/40 treatment</strong>: 60% of gains taxed as long-term (max 20%), 40% as short-term (max 37%). Blended max rate ≈ 26.8% vs 37% ordinary.</li>
  <li><strong>Mark-to-market</strong>: all open 1256 positions are deemed sold at year-end market price; gains/losses realized annually.</li>
  <li><strong>No wash sale rule</strong>: 1256 losses are deductible in full even if you repurchase the same contract within 30 days.</li>
  <li><strong>Reporting</strong>: Form 6781, separate from Schedule D.</li>
</ul>

<h3 class="block-title">Which Options Are 1256?</h3>
<table class="data">
  <thead><tr><th>Instrument</th><th>1256?</th><th>Why</th></tr></thead>
  <tbody>
    <tr><td>SPX (S&P 500 index)</td><td class="pos">Yes</td><td>Broad-based index</td></tr>
    <tr><td>NDX / NQX (Nasdaq 100)</td><td class="pos">Yes</td><td>Broad-based index</td></tr>
    <tr><td>RUT (Russell 2000)</td><td class="pos">Yes</td><td>Broad-based index</td></tr>
    <tr><td>VIX options</td><td class="pos">Yes</td><td>Broad-based volatility index</td></tr>
    <tr><td>SPY (S&P 500 ETF)</td><td class="neg">No</td><td>ETF — equity option</td></tr>
    <tr><td>QQQ (Nasdaq 100 ETF)</td><td class="neg">No</td><td>ETF — equity option</td></tr>
    <tr><td>AAPL, TSLA, NVDA</td><td class="neg">No</td><td>Individual equity</td></tr>
    <tr><td>Futures options (ES, NQ, CL)</td><td class="pos">Yes</td><td>Futures-linked</td></tr>
  </tbody>
</table>

<div class="callout success">
  <div class="callout-title">✓ The SPX vs SPY Decision</div>
  <p>For broad-based index exposure, SPX is structurally tax-advantaged vs SPY. Same underlying exposure (S&P 500), but SPX options get 60/40 treatment and no wash sale. <strong>For accounts &gt; $50K trading index options, always prefer SPX over SPY.</strong> The one advantage of SPY: smaller contract size (more flexible position sizing for small accounts).</p>
</div>

<h3 class="block-title">Wash Sale Rule — Equity Options Trap</h3>
<p>The wash sale rule disallows a loss if you repurchase a "substantially identical" security within 30 days before or after the sale. Critical for equity options:</p>
<ul>
  <li><strong>Applies to</strong>: equity options on individual stocks and ETFs (SPY, QQQ).</li>
  <li><strong>Does NOT apply to</strong>: 1256 contracts (SPX, NDX, RUT, futures).</li>
  <li><strong>Substantially identical</strong>: same underlying, same strike, same expiration = wash. Different strike or expiration = arguably not (the IRS has not fully clarified).</li>
  <li><strong>30-day window</strong>: 30 days before AND 30 days after the loss sale.</li>
</ul>

<p class="example"><div class="example-label">Wash Sale Trap</div>
You sell AAPL Jan 200 calls at a $1,000 loss on December 28 (tax-loss harvesting). You repurchase AAPL Jan 200 calls on January 5.<br>
<strong>Result</strong>: $1,000 loss is <strong>disallowed</strong> for the prior tax year. Your basis in the new calls is adjusted upward by $1,000 (so you'll eventually get the loss when you sell the new position — but not in the year you wanted).<br>
<strong>Workaround</strong>: roll into a different strike or expiration (e.g., Jan 210 calls) — arguably not "substantially identical." Or use a different but correlated underlying (e.g., harvest AAPL loss, immediately buy MSFT). Or use SPX (no wash sale).
</p>

<h3 class="block-title">Straddle Rules</h3>
<p>The straddle rule prevents you from deducting losses on one side of a hedged position while holding offsetting gains:</p>
<ul>
  <li><strong>Definition</strong>: offsetting positions where substantial diminution of risk is achieved.</li>
  <li><strong>Effect</strong>: loss on one leg is deferred until the offsetting position is closed.</li>
  <li><strong>Example</strong>: long AAPL stock + long AAPL put (protective put). If the put loses value, the loss is deferred until the stock is sold.</li>
  <li><strong>Exception</strong>: if the put was held for &gt; 31 days before the stock was acquired, or if the stock was held &gt; 31 days before the put was acquired, the straddle rule doesn't apply.</li>
</ul>

<h3 class="block-title">Constructive Sale Rule</h3>
<p>If you hold an appreciated position and enter a short against-the-box or its equivalent (e.g., buy a protective put), you trigger a "constructive sale" — deemed to have sold the underlying at current market price, realizing the gain. <strong>This is the trap of buying puts on long-term appreciated stock without selling the stock.</strong></p>
<ul>
  <li><strong>Trigger</strong>: any position that eliminates substantially all risk of loss and opportunity for gain.</li>
  <li><strong>Exception</strong>: at-the-money puts or shorter-dated options generally don't trigger (they don't eliminate upside).</li>
  <li><strong>Workaround</strong>: use collars (long put + short call) carefully; consult a tax advisor.</li>
</ul>

<h3 class="block-title">Tax Treatment by Strategy</h3>
<table class="data">
  <thead><tr><th>Strategy</th><th>Tax Treatment</th><th>Notes</th></tr></thead>
  <tbody>
    <tr><td>Long SPX options</td><td class="pos">60/40</td><td>Marked to market year-end</td></tr>
    <tr><td>Long equity options</td><td class="mono">ST/LT by holding period</td><td>&gt; 1 year = long-term</td></tr>
    <tr><td>Covered calls</td><td class="mono">Complex</td><td>"Qualified" vs "unqualified" affects character of stock gain</td></tr>
    <tr><td>Cash-secured puts</td><td class="mono">ST if assigned</td><td>Assignment starts holding period for stock</td></tr>
    <tr><td>Iron condors on SPX</td><td class="pos">60/40</td><td>All 1256</td></tr>
    <tr><td>Iron condors on SPY</td><td class="neg">ST, wash sale applies</td><td>Avoid for tax-loss harvesting</td></tr>
    <tr><td>LEAPS (&gt; 1 year)</td><td class="mono">LT if equity</td><td>Holding period resets on exercise</td></tr>
  </tbody>
</table>

<h3 class="block-title">Qualified Covered Calls</h3>
<p>A covered call is "qualified" if:</p>
<ul>
  <li>Strike is not deep OTM (must be &gt; 85% of current stock price for stocks &gt; $25).</li>
  <li>Expiration is &gt; 30 days out.</li>
  <li>The call is closed or expires.</li>
</ul>
<p>Qualified status preserves the long-term character of the underlying stock gain when called away. <strong>Unqualified covered calls</strong> (deep OTM, short DTE) convert the stock gain to short-term — a major tax trap.</p>

<h3 class="block-title">Mark-to-Market Election (Section 475)</h3>
<p>Traders can elect Section 475(f) mark-to-market treatment:</p>
<ul>
  <li><strong>Eligibility</strong>: must qualify as a "trader" (not "investor") — substantial, regular, continuous activity.</li>
  <li><strong>Effect</strong>: all positions marked to market at year-end; gains/losses ordinary (not capital); <strong>no wash sale rule</strong>.</li>
  <li><strong>Trade-off</strong>: loses long-term capital gains rates, but gains unlimited loss deduction against ordinary income.</li>
  <li><strong>Deadline</strong>: election must be made by April 15 of the prior tax year.</li>
</ul>

<div class="callout pro">
  <div class="callout-title">🏛️ Institutional Insight</div>
  <p>Every professional options fund structures entities around tax efficiency. The common structure: a Cayman or LP fund for offshore investors (no U.S. tax), a Delaware LLC for U.S. taxable investors (pass-through), and an onshore Cayman feeder for tax-exempt U.S. investors (pension funds). Section 1256 contracts are universally preferred for index exposure. For retail traders with meaningful capital, the SPX vs SPY tax differential can be 5–10% of annual returns — the single largest free lunch in options trading.</p>
</div>

<h3 class="block-title">Practical Tax Rules</h3>
<ol>
  <li><strong>Prefer SPX/NDX/RUT over SPY/QQQ/IWM</strong> for index exposure — 60/40 treatment.</li>
  <li><strong>Never harvest losses on equity options within 30 days of repurchasing</strong> — wash sale disallows.</li>
  <li><strong>Harvest losses on 1256 contracts freely</strong> — no wash sale, mark-to-market at year-end.</li>
  <li><strong>Hold long options &gt; 12 months</strong> for long-term rates (equity options only).</li>
  <li><strong>Avoid deep-OTM short-dated covered calls</strong> — they convert stock gains to short-term.</li>
  <li><strong>Consult a tax advisor</strong> before complex multi-leg structures, especially collars on appreciated stock.</li>
  <li><strong>Consider Section 475 election</strong> if you're a full-time trader — unlocks ordinary loss deduction.</li>
</ol>

<div class="callout warning">
  <div class="callout-title">⚠ Disclaimer</div>
  <p>This lesson is educational, not tax advice. Tax law changes; consult a qualified tax professional before deploying capital. The 60/40 treatment for 1256 contracts has been periodically threatened by tax reform proposals — verify current treatment before relying on it.</p>
</div>
`,
      checklist: [
        'Distinguish Section 1256 contracts (60/40, no wash sale) from equity options',
        'Identify SPX vs SPY as the canonical tax-advantaged trade',
        'Apply wash sale rules to equity option tax-loss harvesting',
        'Recognize constructive sale and straddle rule traps for protective puts and collars'
      ]
    },

    {
      id: 'L43', title: 'Margin, Account Types & Portfolio Margin', tag: 'platform',
      subtitle: 'Reg T vs Portfolio Margin — capital efficiency unlocks strategy selection',
      body: `
<p class="lead">Margin rules determine how much capital you must post to hold a position. They vary by account type (cash, Reg T margin, Portfolio Margin) and dramatically affect capital efficiency. A $10,000 iron condor in a Reg T account requires $10,000 of margin; the same trade in a Portfolio Margin account requires $1,500 — a 6.7× capital efficiency improvement.</p>

<h3 class="block-title">Three Account Types</h3>
<table class="data">
  <thead><tr><th>Type</th><th>Minimum</th><th>Margin Rules</th><th>Best For</th></tr></thead>
  <tbody>
    <tr><td><strong>Cash Account</strong></td><td>$0</td><td>Full premium must be paid; no borrowing</td><td>Beginners, long options only</td></tr>
    <tr><td><strong>Reg T Margin</strong></td><td>$2,000</td><td>50% on long stock; defined rules per option strategy</td><td>Most retail traders</td></tr>
    <tr><td><strong>Portfolio Margin (PM)</strong></td><td>$110,000</td><td>Risk-based margin; 15–25% of notional for diversified portfolios</td><td>Serious traders, small funds</td></tr>
  </tbody>
</table>

<h3 class="block-title">Cash Account — No Leverage</h3>
<p>In a cash account, every trade must be fully funded:</p>
<ul>
  <li><strong>Long options</strong>: pay full premium.</li>
  <li><strong>Cash-secured puts</strong>: set aside strike × 100 in cash.</li>
  <li><strong>Covered calls</strong>: own the shares outright (no margin loan).</li>
  <li><strong>Short options</strong>: only cash-secured puts and covered calls allowed; no naked short calls.</li>
</ul>
<p><strong>Pros</strong>: no margin calls, no interest charges, no PDT rule. <strong>Cons</strong>: capital-inefficient; cannot scale beyond available cash.</p>

<h3 class="block-title">Reg T Margin — The Standard Retail Account</h3>
<p>Regulation T margin allows borrowing for eligible securities:</p>
<ul>
  <li><strong>Long stock</strong>: 50% initial margin (2× leverage).</li>
  <li><strong>Short stock</strong>: 150% initial margin (stock value + 50% maintenance).</li>
  <li><strong>Long options</strong>: must pay full premium (no margin loan on options).</li>
  <li><strong>Short options</strong>: margin varies by strategy — see table below.</li>
  <li><strong>Maintenance margin</strong>: 25% on long stock; varies on options.</li>
</ul>

<h3 class="block-title">Reg T Margin Requirements by Strategy</h3>
<table class="data">
  <thead><tr><th>Strategy</th><th>Reg T Initial Margin</th><th>Notes</th></tr></thead>
  <tbody>
    <tr><td>Covered call</td><td class="mono">Stock margin (50%)</td><td>Short call does not add to margin</td></tr>
    <tr><td>Cash-secured put</td><td class="mono">Strike × 100</td><td>Full strike in cash</td></tr>
    <tr><td>Naked put (margin)</td><td class="mono">Max(20% underlying, strike − premium) + premium</td><td>~20% of notional</td></tr>
    <tr><td>Naked call</td><td class="mono">Max(20% underlying, premium) + premium</td><td>Most brokers require PM or refuse</td></tr>
    <tr><td>Debit spread</td><td class="mono">Net debit paid</td><td>Defined risk — pay in full</td></tr>
    <tr><td>Credit spread</td><td class="mono">Spread width × 100</td><td>Max loss as margin</td></tr>
    <tr><td>Iron condor</td><td class="mono">Max wing width × 100</td><td>Defined risk; only one wing can lose</td></tr>
    <tr><td>Iron butterfly</td><td class="mono">Wing width × 100</td><td>Defined risk</td></tr>
  </tbody>
</table>

<h3 class="block-title">Portfolio Margin — Risk-Based, Capital-Efficient</h3>
<p>Portfolio Margin (PM) replaces Reg T's static rules with <strong>risk-based margin</strong>: margin equals the largest projected loss across 10 predefined scenarios (±8%, ±10%, ±12% moves with vol shifts). For diversified option portfolios, this typically reduces margin by 60–80% vs Reg T.</p>

<p class="example"><div class="example-label">PM vs Reg T — Iron Condor Example</div>
SPX at 5000. 50-point wide iron condor (4 legs). Net credit $3.<br>
<strong>Reg T margin</strong>: $50 × 100 − $3 × 100 = $4,700 per contract.<br>
<strong>Portfolio Margin</strong>: ~15% of notional = $5000 × 15% = $750 per contract.<br>
<strong>Capital efficiency</strong>: 6.3× improvement.<br>
<strong>Implication</strong>: a $100K PM account can run ~$300K of iron condor notional; a Reg T account can run only ~$47K.
</p>

<h3 class="block-title">PM Eligibility and Approval</h3>
<ul>
  <li><strong>Minimum equity</strong>: $110,000 (was $100K; raised in 2007).</li>
  <li><strong>Account type</strong>: must be a margin account, not cash.</li>
  <li><strong>Broker support</strong>: IBKR, Schwab (TDA), Fidelity, Webull (limited), Ally Invest.</li>
  <li><strong>Approval process</strong>: separate application demonstrating options experience (typically Level 3 or 4 already approved).</li>
  <li><strong>Maintenance</strong>: if equity drops below $100K, account reverts to Reg T (forced liquidation possible).</li>
</ul>

<h3 class="block-title">Pattern Day Trader (PDT) Rule</h3>
<p>F margin accounts that execute &gt; 3 day trades in 5 business days are flagged as PDT:</p>
<ul>
  <li><strong>Minimum equity</strong>: $25,000 (must maintain at all times).</li>
  <li><strong>Day trade</strong>: buy and sell same security in same trading day.</li>
  <li><strong>Options count</strong>: yes, options day trades count toward PDT.</li>
  <li><strong>If equity &lt; $25K after PDT flag</strong>: account restricted to closing trades only until funded.</li>
  <li><strong>Cash accounts exempt</strong>: but T+1 settlement limits day trading of options.</li>
</ul>

<h3 class="block-title">Options Approval Levels</h3>
<table class="data">
  <thead><tr><th>Level</th><th>Permitted Strategies</th><th>Typical Requirement</th></tr></thead>
  <tbody>
    <tr><td>Level 1</td><td>Covered calls only</td><td>Minimal; cash account OK</td></tr>
    <tr><td>Level 2</td><td>Level 1 + long options (calls/puts)</td><td>Basic options quiz</td></tr>
    <tr><td>Level 3</td><td>Level 2 + spreads (defined risk)</td><td>Experience, margin account</td></tr>
    <tr><td>Level 4</td><td>Level 3 + naked short options</td><td>High net worth, PM account, experience</td></tr>
    <tr><td>Level 5 (some brokers)</td><td>Level 4 + index options</td><td>Same as Level 4</td></tr>
  </tbody>
</table>

<div class="callout warning">
  <div class="callout-title">⚠ Why You Should Decline Level 4</div>
  <p>Even if approved for Level 4 (naked short options), <strong>do not use it</strong>. Naked short calls have uncapped risk; naked short puts have large defined risk. The defined-risk alternatives (credit spreads, iron condors) capture ~80% of the income for ~10% of the risk. Approve Level 3 and stop. <strong>This is a structural rule on every professional options desk.</strong></p>
</div>

<h3 class="block-title">Interest on Margin Loans</h3>
<p>Borrowed funds incur daily interest at the broker call loan rate + spread (typically SOFR + 1.5–3%):</p>
<ul>
  <li><strong>IBKR</strong>: SOFR + 1.55% (Pro) to 1.83% (Lite) for balances $10K–$100K; lower tiers for larger.</li>
  <li><strong>Schwab</strong>: 11.325% (call rate, balances &lt; $25K) down to 9.25% (&gt; $1M).</li>
  <li><strong>Fidelity</strong>: 11.075% to 9% based on balance.</li>
  <li><strong>Webull</strong>: 8.95% to 6.95% based on balance.</li>
</ul>
<p><strong>Implication</strong>: carrying margin balance for options positions is expensive. Long options should be paid in cash; short premium should generate more income than the margin interest cost.</p>

<h3 class="block-title">Margin Calls</h3>
<p>A margin call occurs when equity falls below maintenance requirement:</p>
<ul>
  <li><strong>House call</strong>: equity below broker's maintenance minimum (typically 25% on stock, varies on options).</li>
  <li><strong>Reg T call</strong>: equity below Reg T initial requirement after a new trade.</li>
  <li><strong>Fed call</strong>: equity below Regulation T minimum (50% on stock).</li>
</ul>
<p><strong>If not met within 2–5 days</strong>: broker liquidates positions at their discretion. <strong>You do not choose what to sell.</strong> This is how retail accounts blow up — forced liquidation at the worst price.</p>

<div class="callout pro">
  <div class="callout-title">🏛️ Institutional Insight</div>
  <p>Professional funds operate on portfolio margin conceptually — risk-based margining via their prime broker. The prime broker runs daily stress tests and assigns margin based on the portfolio's projected loss under historical scenarios (1987, 2008, 2020). The retail analog is Portfolio Margin at IBKR, Schwab, Fidelity. <strong>If your account is &gt; $110K and you're still on Reg T, you're leaving 60–80% of capital efficiency on the table.</strong> Apply for PM as soon as you're eligible.</p>
</div>

<h3 class="block-title">Practical Margin Rules</h3>
<ol>
  <li><strong>Start in cash account</strong> for the first 6 months — no leverage, learn the mechanics.</li>
  <li><strong>Upgrade to Reg T margin</strong> once you understand defined-risk structures.</li>
  <li><strong>Approve Level 3</strong> (spreads) and stop — do not approve Level 4.</li>
  <li><strong>Apply for Portfolio Margin at $110K</strong> — 6× capital efficiency for defined-risk structures.</li>
  <li><strong>Maintain $25K equity</strong> if day trading (PDT rule) — or use a cash account.</li>
  <li><strong>Monitor margin utilization</strong> daily — never exceed 70% of available margin.</li>
  <li><strong>Keep a cash buffer</strong>: 20–30% of account in cash for margin calls and opportunities.</li>
</ol>
`,
      checklist: [
        'Distinguish cash, Reg T, and Portfolio Margin accounts',
        'Apply PM eligibility ($110K minimum) and approval process',
        'Recognize PDT rule ($25K minimum) for day trading',
        'Calculate margin by strategy type and the PM capital efficiency ratio'
      ]
    },

    {
      id: 'L44', title: 'Backtesting, Forward Testing & Strategy Validation', tag: 'risk',
      subtitle: 'How professionals validate edge before deploying capital',
      body: `
<p class="lead">No professional deploys capital on an untested strategy. Backtesting validates that a strategy would have been profitable historically; forward testing (paper trading) verifies live behavior matches backtest expectations. Together they form the validation pipeline that every institutional strategy must pass.</p>

<h3 class="block-title">The Validation Pipeline</h3>
<ol>
  <li><strong>Hypothesis</strong>: articulate the edge — why does this strategy make money?</li>
  <li><strong>Backtest</strong>: simulate on 5–10 years of historical data.</li>
  <li><strong>Walk-forward analysis</strong>: in-sample optimization, out-of-sample verification.</li>
  <li><strong>Forward test (paper)</strong>: trade live data with simulated capital for 3–6 months.</li>
  <li><strong>Live deployment</strong>: small size (10% of target) for 6 months.</li>
  <li><strong>Scale</strong>: increase to full size if live matches backtest within tolerance.</li>
</ol>

<h3 class="block-title">Backtesting Methodology</h3>
<p>A proper options backtest requires:</p>
<ul>
  <li><strong>Historical option price data</strong>: daily settlement prices for every strike/expiration across the historical period. Sources: OptionMetrics, ORATS, IVolatility, CBOE DataShop.</li>
  <li><strong>Historical Greeks</strong>: delta, gamma, theta, vega at each point.</li>
  <li><strong>Historical IV surface</strong>: implied vol for each strike/expiration at each rebalance.</li>
  <li><strong>Transaction costs</strong>: realistic commissions + bid-ask spread assumptions.</li>
  <li><strong>Slippage model</strong>: how fills deviate from mid-price. Typically 25–50% of bid-ask.</li>
  <li><strong>Margin model</strong>: track margin utilization to size positions correctly.</li>
</ul>

<h3 class="block-title">Key Performance Metrics</h3>
<table class="data">
  <thead><tr><th>Metric</th><th>Formula</th><th>What It Measures</th><th>Good</th></tr></thead>
  <tbody>
    <tr><td>CAGR</td><td>(Final/Initial)^(1/years) − 1</td><td>Annualized return</td><td>&gt; 15%</td></tr>
    <tr><td>Sharpe Ratio</td><td>(Return − Risk-free) / Std(Returns)</td><td>Risk-adjusted return</td><td>&gt; 1.0</td></tr>
    <tr><td>Sortino Ratio</td><td>(Return − Risk-free) / Std(downside)</td><td>Downside-adjusted return</td><td>&gt; 1.5</td></tr>
    <tr><td>Max Drawdown</td><td>Largest peak-to-trough decline</td><td>Worst loss from high water mark</td><td>&lt; 20%</td></tr>
    <tr><td>Calmar Ratio</td><td>CAGR / Max Drawdown</td><td>Return per unit of drawdown</td><td>&gt; 1.0</td></tr>
    <tr><td>Win Rate</td><td>Winning trades / Total trades</td><td>Probability of profit</td><td>Strategy-dependent</td></tr>
    <tr><td>Profit Factor</td><td>Gross profits / Gross losses</td><td>Reward-to-risk ratio</td><td>&gt; 1.5</td></tr>
    <tr><td>EV per Trade</td><td>(Win% × Avg win) − (Loss% × Avg loss)</td><td>Expected value per trade</td><td>&gt; 0</td></tr>
  </tbody>
</table>

<h3 class="block-title">Backtesting Pitfalls — The Seven Sins</h3>
<ol>
  <li><strong>Overfitting</strong>: optimizing parameters to historical data that doesn't generalize. Use walk-forward analysis.</li>
  <li><strong>Survivorship bias</strong>: backtesting only on stocks that survived to today. Use historical constituent lists.</li>
  <li><strong>Look-ahead bias</strong>: using information not available at the decision time. Reconstruct data point by date.</li>
  <li><strong>Ignoring transaction costs</strong>: commissions + spread + slippage can erase 50% of paper P&L.</li>
  <li><strong>Survivorship in volatility</strong>: assuming today's liquid options were always liquid. They weren't.</li>
  <li><strong>Regime blindness</strong>: 2009–2020 backtest ignores 2008-type crashes. Test across regimes.</li>
  <li><strong>Ignoring tax effects</strong>: short-term vs 60/40 treatment changes after-tax returns by 5–15%.</li>
</ol>

<h3 class="block-title">Walk-Forward Analysis</h3>
<p>To prevent overfitting:</p>
<ol>
  <li><strong>In-sample optimization</strong>: optimize parameters on years 1–5.</li>
  <li><strong>Out-of-sample test</strong>: apply parameters to year 6.</li>
  <li><strong>Roll forward</strong>: re-optimize on years 2–6, test on year 7.</li>
  <li><strong>Repeat</strong>: each year is tested with parameters from the prior 5 years.</li>
</ol>
<p>If out-of-sample performance matches in-sample within 70%, the strategy likely generalizes. If not, it's overfit.</p>

<h3 class="block-title">Forward Testing — Paper Trading</h3>
<p>Forward testing verifies that the strategy works in live markets, not just historical replay:</p>
<ul>
  <li><strong>Use real-time data</strong>: not delayed quotes.</li>
  <li><strong>Use realistic fills</strong>: assume mid-price or worse, not best-case.</li>
  <li><strong>Track all metrics</strong>: win rate, EV, Greeks evolution, drawdowns.</li>
  <li><strong>Minimum 3 months</strong>: covers earnings cycles, monthly expirations, vol regime shifts.</li>
  <li><strong>Compare to backtest</strong>: live performance should be within 70% of backtest. If 50% or less, the backtest was overfit.</li>
</ul>

<h3 class="block-title">Live Deployment — The Scaling Path</h3>
<table class="data">
  <thead><tr><th>Phase</th><th>Size</th><th>Duration</th><th>Gate to Next</th></tr></thead>
  <tbody>
    <tr><td>Forward test (paper)</td><td class="mono">$0 live / $100K paper</td><td class="mono">3–6 months</td><td>Live matches backtest within 70%</td></tr>
    <tr><td>Live small</td><td class="mono">10% of target size</td><td class="mono">3 months</td><td>No surprises; P&L within tolerance</td></tr>
    <tr><td>Live medium</td><td class="mono">25% of target</td><td class="mono">3 months</td><td>Discipline maintained; no rule violations</td></tr>
    <tr><td>Live full</td><td class="mono">50% of target</td><td class="mono">6 months</td><td>Drawdown within backtest expectations</td></tr>
    <tr><td>Scaled</td><td class="mono">100% of target</td><td class="mono">Ongoing</td><td>Quarterly review; re-validate annually</td></tr>
  </tbody>
</table>

<h3 class="block-title">Backtesting Tools</h3>
<table class="data">
  <thead><tr><th>Tool</th><th>Cost</th><th>Best For</th></tr></thead>
  <tbody>
    <tr><td>OptionAlpha</td><td>$49–$199/month</td><td>Retail backtesting with visual UI</td></tr>
    <tr><td>Tastytrade (lookback)</td><td>Free with brokerage</td><td>Strategy-level historical performance</td></tr>
    <tr><td>ORATS</td><td>$99–$299/month</td><td>Professional-grade historical data</td></tr>
    <tr><td>OptionStrat</td><td>Free–$29/month</td><td>Quick strategy analysis with Greeks</td></tr>
    <tr><td>OptionMetrics IvyDB</td><td>$5K+ / year</td><td>Institutional-grade historical data</td></tr>
    <tr><td>Custom Python + pandas</td><td>Free</td><td>DIY with CBOE data + your own logic</td></tr>
  </tbody>
</table>

<h3 class="block-title">What to Backtest First</h3>
<p>For each strategy archetype, the canonical backtest question:</p>
<ul>
  <li><strong>Cash-secured puts</strong>: 16-Delta, 45 DTE, exit at 50% profit or 21 DTE. SPY, 2010–2024. Sharpe, max DD, win rate?</li>
  <li><strong>Iron condors</strong>: 16-Delta short strikes, 5-point wings, 45 DTE, exit at 50% or 21 DTE. SPX, 2007–2024.</li>
  <li><strong>Covered calls</strong>: 30-Delta, 30 DTE, monthly roll. SPY, 2010–2024.</li>
  <li><strong>Long puts as hedge</strong>: 5% OTM, 90 DTE, quarterly roll. 1% portfolio allocation.</li>
</ul>

<div class="callout pro">
  <div class="callout-title">🏛️ Institutional Insight</div>
  <p>Every hedge fund strategy passes through a quantitative research pipeline: hypothesis → backtest → walk-forward → paper → live small → scale. <strong>The failure rate is ~90%</strong> — most strategies that look good in backtest fail in live trading due to overfitting, regime change, or unmodeled costs. The strategies that survive this pipeline are the ones that compound for years. <strong>If you haven't backtested your strategy on at least 5 years of data with realistic costs, you're gambling, not trading.</strong></p>
</div>

<h3 class="block-title">Statistical Significance</h3>
<p>A backtest with 30 trades is statistically meaningless. Minimum sample sizes:</p>
<ul>
  <li><strong>100 trades</strong>: minimum for meaningful win rate</li>
  <li><strong>300 trades</strong>: confidence intervals tighten</li>
  <li><strong>1,000+ trades</strong>: statistical significance for EV estimation</li>
</ul>
<p>For low-frequency strategies (quarterly iron condors on SPX), 5 years = 60 trades — borderline. Use longer history (10+ years) or more underlyings (10+ indexes) to reach 100+ trades.</p>

<h3 class="block-title">Regime Robustness</h3>
<p>Always backtest across multiple regimes:</p>
<ul>
  <li><strong>Bull market</strong>: 2010–2019, 2021 — short premium thrives.</li>
  <li><strong>Bear market</strong>: 2008, 2022 — short premium destroyed; long vol shines.</li>
  <li><strong>Crash</strong>: March 2020, August 2015, February 2018 — tail events.</li>
  <li><strong>Low vol</strong>: 2017, 2021 — income strategies compress.</li>
  <li><strong>High vol</strong>: 2020, 2022 — premiums rich but risk elevated.</li>
</ul>
<p>A strategy that works only in one regime is not a strategy — it's a coincidental fit.</p>
`,
      checklist: [
        'Apply the six-step validation pipeline: hypothesis → backtest → walk-forward → paper → live small → scale',
        'Compute and interpret CAGR, Sharpe, Sortino, max drawdown, Calmar, profit factor',
        'Avoid the seven backtesting pitfalls (overfitting, survivorship, look-ahead, costs, regime)',
        'Use walk-forward analysis to verify out-of-sample performance'
      ]
    },

    {
      id: 'L45', title: '0DTE Mechanics & Modern Market Microstructure', tag: 'platform',
      subtitle: 'The 2022+ explosion that reshaped SPX volume and intraday vol',
      body: `
<p class="lead">Since CBOE introduced daily SPX expirations in 2022 (Monday–Friday, including Wednesday weeklies), 0DTE options have grown from ~5% to ~45% of SPX volume. This single structural change has reshaped intraday volatility, dealer gamma dynamics, and the dominant strategies professional desks run.</p>

<h3 class="block-title">The 0DTE Explosion — By the Numbers</h3>
<table class="data">
  <thead><tr><th>Year</th><th>SPX 0DTE Volume</th><th>% of SPX Volume</th><th>Notes</th></tr></thead>
  <tbody>
    <tr><td>2019</td><td class="mono">~50K contracts/day</td><td class="mono">~5%</td><td>Only Friday 0DTE</td></tr>
    <tr><td>2021</td><td class="mono">~200K/day</td><td class="mono">~15%</td><td>Monday, Wednesday, Friday added</td></tr>
    <tr><td>2022</td><td class="mono">~400K/day</td><td class="mono">~30%</td><td>Daily expirations introduced</td></tr>
    <tr><td>2023</td><td class="mono">~600K/day</td><td class="mono">~40%</td><td>Retail adoption accelerates</td></tr>
    <tr><td>2024</td><td class="mono">~700K+/day</td><td class="mono">~45%</td><td>Institutional dominance</td></tr>
  </tbody>
</table>

<h3 class="block-title">The Expiration Calendar (SPX, 2024)</h3>
<table class="data">
  <thead><tr><th>Day</th><th>Expiration Type</th><th>Settlement</th></tr></thead>
  <tbody>
    <tr><td>Monday</td><td>0DTE (daily)</td><td>PM-settled (4:00 PM close)</td></tr>
    <tr><td>Tuesday</td><td>0DTE (daily)</td><td>PM-settled</td></tr>
    <tr><td>Wednesday</td><td>0DTE + Weekly</td><td>PM-settled</td></tr>
    <tr><td>Thursday</td><td>0DTE (daily)</td><td>PM-settled</td></tr>
    <tr><td>Friday</td><td>0DTE + Monthly</td><td>AM-settled for monthly; PM for 0DTE</td></tr>
  </tbody>
</table>

<div class="callout warning">
  <div class="callout-title">⚠ AM vs PM Settlement</div>
  <p>Standard monthly SPX options are <strong>AM-settled</strong>: expiration value is computed from the opening print of expiration Friday. This creates "overnight gap risk" — your Thursday-close position is settled Friday open, with no ability to react. <strong>0DTE and weekly SPX are PM-settled</strong>: settled at the 4:00 PM close. No overnight risk. This is why 0DTE is structurally cleaner for short premium — you can hold to expiration without overnight gap exposure.</p>
</div>

<h3 class="block-title">0DTE Greeks Behavior</h3>
<p>0DTE options have extreme Greek profiles:</p>
<ul>
  <li><strong>Theta</strong>: −100% of remaining value per day (literally decays to zero by close).</li>
  <li><strong>Gamma</strong>: massive — a 0DTE ATM option has Gamma of 0.25+ vs 0.05 for 30-DTE.</li>
  <li><strong>Vega</strong>: low — there's no time for volatility to matter.</li>
  <li><strong>Delta</strong>: highly unstable — flips rapidly as spot moves through strike.</li>
</ul>

<p class="example"><div class="example-label">0DTE Gamma Math</div>
Stock at $100. 0DTE $100 call: Delta = 0.50, Gamma = 0.25 (conservative; actual ~0.39).<br>
<strong>Stock rises $1</strong> → new Delta = 0.50 + (0.25 × 1) = <strong>0.75</strong>.<br>
<strong>Stock rises $2</strong> → new Delta = 0.50 + (0.25 × 2) = <strong>1.00</strong> (capped).<br>
<strong>Implication</strong>: the option's behavior flips from "balanced bet" to "near-stock-equivalent" in a 2% move. <strong>This is why 0DTE is a gamma trap for the unprepared.</strong> Note: for higher-priced underlyings like SPX at 5000, Gamma is much smaller (~0.008) because Gamma scales inversely with stock price (Γ ∝ 1/S).
</p>

<h3 class="block-title">Who Trades 0DTE?</h3>
<table class="data">
  <thead><tr><th>Participant</th><th>Motivation</th><th>Typical Trade</th></tr></thead>
  <tbody>
    <tr><td>Market makers</td><td>Earn spread; delta-hedge intraday</td><td>Two-sided quoting, gamma scalping</td></tr>
    <tr><td>Volatility funds</td><td>Harvest vol risk premium</td><td>Short iron flies, strangles</td></tr>
    <tr><td>Macro funds</td><td>Hedge event exposure</td><td>Long straddles for FOMC, CPI</td></tr>
    <tr><td>Retail speculators</td><td>Lottery ticket convexity</td><td>Long OTM calls/puts</td></tr>
    <tr><td>HFT algorithms</td><td>Capture microstructure inefficiencies</td><td>Statistical arbitrage</td></tr>
  </tbody>
</table>

<h3 class="block-title">The Dominant 0DTE Trade — Iron Butterfly</h3>
<p>The institutional 0DTE workhorse is the <strong>iron butterfly</strong> on SPX:</p>
<ol>
  <li><strong>Sell ATM straddle</strong> (sell ATM call + sell ATM put) — collect maximum premium.</li>
  <li><strong>Buy OTM wings</strong> (5–10 points away) — cap risk.</li>
  <li><strong>Net credit</strong>: typically 50–70% of wing width.</li>
  <li><strong>Max gain</strong>: net credit (if SPX pins at ATM strike at close).</li>
  <li><strong>Max loss</strong>: wing width − credit (defined).</li>
</ol>

<p class="example"><div class="example-label">0DTE Iron Fly Example</div>
SPX at 5000, 0DTE. Sell 5000 straddle for $25 (call $12.50 + put $12.50), buy 5050 call @ $3, buy 4950 put @ $3.<br>
<strong>Net credit</strong>: $25 − $3 − $3 = <strong>$19 × $100 = $1,900</strong>.<br>
<strong>Max gain</strong>: $1,900 (if SPX closes at exactly 5000).<br>
<strong>Max loss</strong>: ($50 − $19) × $100 = <strong>$3,100</strong>.<br>
<strong>Breakevens</strong>: 5000 ± $19 = 4981 / 5019. <strong>POP</strong>: ~45% (full) / ~70% (partial).
</p>

<h3 class="block-title">Gamma Scalping on 0DTE</h3>
<p>The institutional approach to 0DTE is gamma scalping:</p>
<ol>
  <li><strong>Sell ATM straddle</strong> — long premium, but use the short straddle's negative gamma.</li>
  <li><strong>Delta-hedge continuously</strong>: when SPX rises, short ES futures to rebalance; when SPX falls, buy back.</li>
  <li><strong>Capture oscillations</strong>: each intraday swing locks in small profits.</li>
  <li><strong>Math</strong>: works when realized intraday vol &gt; implied vol at entry.</li>
</ol>
<p>Retail can't replicate this — too capital-intensive and requires HFT execution. <strong>0DTE for retail = sell iron fly, take profit at 25%, exit by 3:30 PM.</strong></p>

<h3 class="block-title">Pin Risk — The Final Hour</h3>
<p>Near expiration, 0DTE options exhibit extreme pin risk:</p>
<ul>
  <li><strong>If spot pins exactly at strike</strong>: short iron fly achieves max gain.</li>
  <li><strong>If spot drifts 5 points off strike</strong>: short fly loses 5 × $100 = $500 per contract.</li>
  <li><strong>If spot gaps 20 points</strong>: short fly loses 20 × $100 − credit = $1,300 per contract.</li>
  <li><strong>Final 30 minutes</strong>: gamma is so extreme that $5 moves can swing P&L by $1,000+.</li>
</ul>
<p><strong>Rule</strong>: never hold short 0DTE premium into the final 30 minutes unless you're an experienced market maker. Close at 25–50% of credit by 3:30 PM.</p>

<h3 class="block-title">Why 0DTE Reshaped Intraday Vol</h3>
<p>The explosion of 0DTE has structurally changed intraday SPX behavior:</p>
<ul>
  <li><strong>Dealers are persistently short gamma</strong> from 0DTE retail call buying.</li>
  <li><strong>Afternoon volatility compression</strong>: dealers hedge in the morning, then unwind — typically quiet 2–4 PM.</li>
  <li><strong>3:30 PM "gamma storm"</strong>: final 30 minutes see explosive hedging as 0DTE options approach expiration.</li>
  <li><strong>"Magic hours" 9:30–10:30 AM and 3:00–4:00 PM</strong> now account for ~50% of daily SPX volume.</li>
</ul>

<h3 class="block-title">0DTE Tail Risk — The Flash Crash Scenario</h3>
<p>The concentration of 0DTE short premium creates systemic tail risk:</p>
<ul>
  <li>Dealers are massively short 0DTE gamma on any given day.</li>
  <li>A 2–3% intraday SPX drop would force dealers to short ES futures en masse to re-hedge.</li>
  <li>Their shorting amplifies the drop, forcing more shorting.</li>
  <li><strong>The 1987-style feedback loop is now structurally present every day via 0DTE gamma.</strong></li>
</ul>

<div class="callout danger">
  <div class="callout-title">⚠ The Unspoken Systemic Risk</div>
  <p>Multiple practitioner researchers (Bennett, Bouchaud, Kolanovic) have warned that 0DTE dealer positioning is a ticking time bomb. A 3%+ intraday SPX drop could trigger cascading dealer hedging that produces a 5–8% move within an hour. The August 2024 Yen carry unwind (−3% in a day) was a partial preview. <strong>0DTE short premium sellers should size assuming a 5% adverse intraday move is possible.</strong></p>
</div>

<h3 class="block-title">Practical 0DTE Rules</h3>
<ol>
  <li><strong>For retail</strong>: only trade 0DTE iron flies with defined risk and 25% profit targets.</li>
  <li><strong>Exit by 3:30 PM</strong> — never hold short premium into the final 30 minutes.</li>
  <li><strong>Size for 5% adverse move</strong> — assume the tail scenario can happen any day.</li>
  <li><strong>Avoid long 0DTE OTM options</strong> — 90%+ probability of 100% loss; pure gambling.</li>
  <li><strong>Track intraday GEX</strong> — know the gamma flip level and pin strikes.</li>
  <li><strong>Pre-FOMC, pre-CPI</strong>: 0DTE is the dominant event hedge vehicle. Premium elevated.</li>
  <li><strong>PM-settled &gt; AM-settled</strong>: prefer 0DTE and weeklies over monthlies to avoid overnight gap risk.</li>
</ol>

<div class="callout pro">
  <div class="callout-title">🏛️ Institutional Insight</div>
  <p>0DTE is the single most important structural change in U.S. equity options in the past decade. Every professional desk now runs daily 0DTE strategies — primarily iron flies on SPX with continuous gamma scalping. The capital efficiency is unmatched (1-day Theta with defined risk), but the systemic tail risk is real. <strong>If you're not at least aware of 0DTE dynamics and dealer gamma positioning, you're trading the 2018 version of the market.</strong></p>
</div>
`,
      checklist: [
        'Describe the 0DTE volume explosion from 2019 to 2024',
        'Distinguish AM-settled (monthly) from PM-settled (0DTE/weekly) and the overnight gap implication',
        'Identify the iron fly as the dominant 0DTE trade with proper exit rules (25% profit, 3:30 PM cutoff)',
        'Articulate the systemic tail risk from dealer gamma concentration'
      ]
    },

    {
      id: 'L46', title: 'Famous Options Case Studies — Lessons from Catastrophe & Genius', tag: 'risk',
      subtitle: 'LTCM, Volmageddon, Buffett\'s put, Yen carry 2024, Universa — what they teach',
      body: `
<p class="lead">History is the best teacher of options risk. Five case studies — two catastrophic blow-ups, two structural masterpieces, and one modern unwind — illustrate every principle in this course more vividly than any theoretical model.</p>

<h3 class="block-title">Case 1: Long-Term Capital Management (1998)</h3>
<p><strong>What happened</strong>: LTCM, a $126B hedge fund led by Myron Scholes and Robert Merton (Nobel laureates for Black-Scholes), imploded in August–September 1998. The fund had shorted massive OTM equity index put options to harvest the volatility risk premium, financing the positions with 25:1 leverage.</p>
<p><strong>The trigger</strong>: Russia defaulted on sovereign debt (August 17, 1998). Global volatility spiked. LTCM's short puts exploded in value as IV went from 20% to 60%+. The fund couldn't post margin on $1.25 trillion of notional derivatives exposure.</p>
<p><strong>The lesson</strong>: <strong>selling OTM puts with leverage is a martingale strategy</strong> — it works for years, then blows up in one event. LTCM's returns were 40%+ annualized for 4 years; then they lost everything in 6 weeks. The Black-Scholes model is correct on average; it is fatally silent on tail outcomes.</p>
<div class="callout danger">
  <div class="callout-title">⚠ LTCM Rule</div>
  <p>Never combine (a) short OTM options + (b) leverage + (c) correlation assumptions. The triple combination has destroyed more capital than any other trade structure in history.</p>
</div>

<h3 class="block-title">Case 2: Volmageddon (February 5, 2018)</h3>
<p><strong>What happened</strong>: The VIX spiked 116% in a single session (from 17.9 to 37.3), the largest one-day move in VIX history. Two inverse VIX ETPs — XIV (Credit Suisse) and SVXY (ProShares) — were designed to short VIX futures. When VIX spiked, these ETPs lost 90%+ of their value overnight. Credit Suisse announced XIV would be liquidated; the product was retired.</p>
<p><strong>The trigger</strong>: a confluence of (a) rising short-vol positioning across the market, (b) dealer gamma flip on SPX, (c) cascade of stop-losses in VIX futures. The VIX ETPs' own rebalancing mechanics amplified the move — they had to buy VIX futures to rebalance, pushing VIX higher.</p>
<p><strong>The lesson</strong>: <strong>any short-volatility strategy with mechanical rebalancing is structurally fragile</strong>. The product design itself created a feedback loop. Investors who held XIV as a "long-term short vol hedge" lost 96% in one session.</p>
<div class="callout danger">
  <div class="callout-title">⚠ Volmageddon Rule</div>
  <p>Mechanical rebalancing + leverage + short volatility = catastrophic tail risk. The structural design of inverse/leveraged ETPs (UVXY, SVXY, leveraged ETFs) creates path-dependent losses. <strong>Never hold these instruments long-term.</strong></p>
</div>

<h3 class="block-title">Case 3: Warren Buffett's $37B Notional Put Sale (2004–2008)</h3>
<p><strong>What happened</strong>: In 2004–2008, Berkshire Hathaway sold long-dated (10–15 year) OTM index puts on four major global indices (S&P 500, FTSE 100, Euro Stoxx 50, Nikkei 225). Total notional exposure: ~$37 billion. Premium received: ~$4.5 billion. Mark-to-market loss in 2008 crisis: ~$10 billion paper (unrealized). Final outcome: many contracts expired worthless; Berkshire collected ~$4.5B in premium.</p>
<p><strong>The structure</strong>: long-dated (10–15 years), OTM (15–20% below market), European-style (no early assignment risk), cash-settled.</p>
<p><strong>Why it worked</strong>:</p>
<ul>
  <li>Berkshire had permanent capital (insurance float) — could hold through 2008 paper loss without margin call.</li>
  <li>Long DTE meant Theta was minimal per year; Vega was the primary risk.</li>
  <li>European exercise eliminated assignment risk during the 2008 crash.</li>
  <li>15–20% OTM provided cushion that the indices didn't breach over 10–15 years.</li>
</ul>
<p><strong>The lesson</strong>: <strong>selling far-OTM long-dated puts with permanent capital and European exercise is structurally viable</strong>. It fails for levered funds (LTCM) but works for unlevered permanent capital (Berkshire). The difference is the ability to hold through mark-to-market losses.</p>
<div class="callout success">
  <div class="callout-title">✓ Buffett Rule</div>
  <p>Long-dated OTM put sales are viable only with: (a) permanent capital, (b) no leverage, (c) European exercise, (d) capacity to hold through 50%+ paper drawdowns. Without these four conditions, the trade is LTCM.</p>
</div>

<h3 class="block-title">Case 4: Universa & Mark Spitznagel (2007–present)</h3>
<p><strong>What happened</strong>: Universa Investments, advised by Nassim Taleb and founded by Mark Spitznagel, runs a tail-risk hedge fund that systematically buys far-OTM SPX puts. The strategy: pay ~1% of portfolio annually in Theta, deliver 50–100%+ returns in crash quarters.</p>
<p><strong>The structure</strong>:</p>
<ul>
  <li>Buy far-OTM SPX puts (15–25% OTM), 90–180 DTE.</li>
  <li>Roll quarterly — sell before Theta accelerates, buy new puts.</li>
  <li>Scale up in low-IV regimes (insurance is cheap); scale down in high-IV.</li>
  <li>Convex payoff: March 2020 delivered ~3,000% returns on the puts.</li>
</ul>
<p><strong>The performance</strong>: Universa's flagship fund returned 3,000%+ in March 2020 (per public reports). The strategy lost money in 11 of 12 quarters preceding the crash — paid ~1% annual drag — then delivered catastrophic convex protection.</p>
<p><strong>The lesson</strong>: <strong>tail-risk hedging via long OTM puts is structurally convex but requires permanent premium cost</strong>. The strategy is uncorrelated to traditional hedges (stop-losses, asset allocation) and pays off non-linearly in tail events.</p>
<div class="callout success">
  <div class="callout-title">✓ Universa Rule</div>
  <p>Allocate 1–2% of portfolio annually to far-OTM puts (15–25% OTM, 90+ DTE, SPX or SPY). Accept the recurring loss. The convex payoff in a crash will offset 30–60% of equity losses. This is the institutional blueprint for tail-risk hedging.</p>
</div>

<h3 class="block-title">Case 5: August 2024 Yen Carry Unwind</h3>
<p><strong>What happened</strong>: On July 31, 2024, the Bank of Japan raised rates (second hike in the cycle, ending 17 years of near-zero/negative rates). The following Monday, August 5, saw global risk assets crash: Nikkei −12.4% (worst day since 1987), SPX −3% at open, VIX spiked from 16 to 65 (+306%) — the largest single-day VIX move since Volmageddon.</p>
<p><strong>The trigger</strong>: hedge funds had been short yen / long risk assets (the "carry trade"). The BoJ hike forced rapid unwinding: sell risk assets globally to repay yen. The unwind cascaded through correlated positions.</p>
<p><strong>Options-specific impact</strong>:</p>
<ul>
  <li>Short VIX strategies blew up; Universa-style long-vol hedges delivered 30–100% in one session.</li>
  <li>SPX 0DTE iron fly sellers faced ~$5,000+ loss per contract (SPX moved 3% intraday).</li>
  <li>Far-OTM puts delivered 5–10× returns in hours.</li>
  <li>Dealer gamma flipped negative intraday — amplifying the selloff.</li>
</ul>
<p><strong>The lesson</strong>: <strong>correlated global positioning + sudden rate regime change = systemic volatility event</strong>. The August 2024 event was a "modern Volmageddon" — short-vol funds and 0DTE sellers were the LTCM equivalents.</p>
<div class="callout warning">
  <div class="callout-title">⚠ August 2024 Rule</div>
  <p>Macro events (rate decisions, sovereign defaults, geopolitical shocks) can produce 3–5 sigma moves in a single session. Define risk on every short premium position. Carry tail hedges through macro events. <strong>The cost of insurance is real; the cost of being unhedged in a 5-sigma event is catastrophic.</strong></p>
</div>

<h3 class="block-title">Case 6: GME Gamma Squeeze (January 2021)</h3>
<p><strong>What happened</strong>: GameStop (GME) stock rose from $20 to $483 in two weeks — a 24× move driven by retail call buying. Dealers who sold calls were forced to buy GME stock to delta-hedge, creating a positive feedback loop.</p>
<p><strong>The mechanics</strong>:</p>
<ol>
  <li>Retail traders bought GME calls (Reddit/WallStreetBets coordination).</li>
  <li>Dealers sold calls; net dealer gamma became deeply negative.</li>
  <li>GME rose; dealers' delta increased; they bought more stock.</li>
  <li>Their buying pushed GME higher; delta increased more.</li>
  <li>Feedback loop: $20 → $80 → $150 → $250 → $400 → $483.</li>
</ol>
<p><strong>The lesson</strong>: <strong>negative dealer gamma + retail call buying = gamma squeeze</strong>. Anyone short GME calls naked — even OTM — faced uncapped losses. The squeeze ended when Robinhood restricted buying (controversially), breaking the feedback loop.</p>
<div class="callout danger">
  <div class="callout-title">⚠ GME Rule</div>
  <p>When dealer gamma is negative and call volume spikes, expect a gamma squeeze. Never be naked short calls on stocks with high retail interest. Defined-risk spreads (bear call spreads) cap the tail.</p>
</div>

<h3 class="block-title">Synthesis — The Six Lessons</h3>
<table class="data">
  <thead><tr><th>Case</th><th>Trade</th><th>Outcome</th><th>Core Lesson</th></tr></thead>
  <tbody>
    <tr><td>LTCM 1998</td><td>Short OTM puts + 25× leverage</td><td class="neg">Catastrophic loss</td><td>Leverage + short tail = blow-up</td></tr>
    <tr><td>Volmageddon 2018</td><td>Short XIV (mechanical inverse VIX)</td><td class="neg">−96% in one day</td><td>Mechanical rebalancing + short vol = fragile</td></tr>
    <tr><td>Buffett 2004–2008</td><td>Long-dated OTM puts, unlevered</td><td class="pos">+~$4.5B premium</td><td>Permanent capital + European exercise works</td></tr>
    <tr><td>Universa 2007–present</td><td>Long far-OTM puts, 1% annual cost</td><td class="pos">+3,000% March 2020</td><td>Convex tail hedge pays non-linearly</td></tr>
    <tr><td>Yen Carry 2024</td><td>Short vol + carry trade unwind</td><td class="neg">VIX +306% in one day</td><td>Macro regime change = systemic vol event</td></tr>
    <tr><td>GME 2021</td><td>Short naked calls on retail-favorite stock</td><td class="neg">Uncapped losses</td><td>Negative dealer gamma + retail = gamma squeeze</td></tr>
  </tbody>
</table>

<h3 class="block-title">The Meta-Lesson</h3>
<p>Every catastrophic options failure shares a common pattern:</p>
<ol>
  <li>A strategy that worked for years (the "edge").</li>
  <li>Leverage or mechanical amplification.</li>
  <li>Correlation breakdown in a stress event.</li>
  <li>Forced liquidation at the worst price.</li>
</ol>
<p>Every successful options strategy shares the opposite pattern:</p>
<ol>
  <li>Defined risk (no leverage on tail).</li>
  <li>Permanent capital (no margin call).</li>
  <li>Convexity (pays off non-linearly when needed).</li>
  <li>Discipline (mechanical rules, no emotional overrides).</li>
</ol>

<div class="callout pro">
  <div class="callout-title">🏛️ The Practitioner's Prayer</div>
  <p><em>"I will define risk on every position. I will not use leverage on tail-exposed structures. I will carry convex hedges through macro events. I will accept the recurring cost of insurance. I will close losing positions before they become catastrophic. I will not be LTCM; I will not be Volmageddon."</em></p>
</div>

<h3 class="block-title">Recommended Reading</h3>
<ul>
  <li><strong>When Genius Failed</strong> by Roger Lowenstein — LTCM</li>
  <li><strong>The Black Swan</strong> and <strong>Antifragile</strong> by Nassim Taleb — tail risk philosophy</li>
  <li><strong>The Dao of Capital</strong> by Mark Spitznagel — Universa's approach</li>
  <li><strong>Options, Futures, and Other Derivatives</strong> by John C. Hull — textbook</li>
  <li><strong>Volatility Trading</strong> by Euan Sinclair — VRP and statistical edge</li>
  <li><strong>Options as a Strategic Investment</strong> by Lawrence McMillan — reference</li>
  <li>Berkshire Hathaway annual reports (2008–2010) — Buffett's put trade disclosures</li>
</ul>
`,
      checklist: [
        'Articulate the LTCM failure pattern: short OTM + leverage + correlation breakdown',
        'Distinguish Buffett\'s long-dated put sale from LTCM: permanent capital, European exercise',
        'Apply the Universa approach: 1-2% annual allocation to far-OTM convex puts',
        'Recognize gamma squeeze risk (GME) and short-vol mechanical fragility (Volmageddon)'
      ]
    }

  ]
}

,

/* ===========================================================================
   MODULE 11 — TRADING PLAN, PSYCHOLOGY & EXECUTION
   The bridge from knowledge to successful practice
   =========================================================================== */
{
  id: 'm11', title: 'Plan & Execution', icon: '📋', subtitle: 'From knowledge to successful practice',
  lessons: [

    {
      id: 'L47', title: 'The Written Trading Plan — Template & Framework', tag: 'risk',
      subtitle: 'The single document that separates professionals from gamblers',
      body: `
<p class="lead">A written trading plan is the single most effective defense against emotional decision-making. Every professional trader has one; most retail traders do not. The plan is not a business plan — it is a <strong>pre-committed set of rules</strong> that governs every entry, exit, sizing, and loss-limit decision before emotions arise.</p>

<h3 class="block-title">Why a Written Plan Works</h3>
<p>The brain under stress makes different decisions than the brain at rest. Pre-committing to rules <em>before</em> a trade is entered removes the emotional component from the exit decision. The plan trades for you when you can't think clearly.</p>

<div class="callout success">
  <div class="callout-title">✓ The Discipline Effect</div>
  <p>Studies of retail trader performance show that traders with written plans outperform those without by 3–5× annually. The plan itself doesn't generate edge — the <strong>discipline of following it</strong> does. Most retail losses come from violating rules, not from bad analysis.</p>
</div>

<h3 class="block-title">The 7-Section Trading Plan Template</h3>

<h4 class="sub-title">Section 1: Account & Capital</h4>
<ul>
  <li>Total account size: $______</li>
  <li>Allocated to options: $______ (max 30% of total)</li>
  <li>Reserved cash buffer: $______ (min 20% of options allocation)</li>
  <li>Tail-risk hedge allocation: $______ (1–2% annually)</li>
  <li>Account type: Cash / Reg T / Portfolio Margin</li>
  <li>Options approval level: 1 / 2 / 3 (never 4)</li>
</ul>

<h4 class="sub-title">Section 2: Strategy Universe</h4>
<p>List the strategies you will trade — and just as importantly, those you won't:</p>
<table class="data">
  <thead><tr><th>Will Trade</th><th>Won't Trade</th></tr></thead>
  <tbody>
    <tr><td>Cash-secured puts</td><td>Naked short calls (forbidden)</td></tr>
    <tr><td>Covered calls</td><td>Naked short straddles (forbidden)</td></tr>
    <tr><td>Vertical credit spreads</td><td>0DTE OTM buying (gambling)</td></tr>
    <tr><td>Iron condors</td><td>Far-OTM lottery tickets</td></tr>
    <tr><td>Iron butterflies (defined risk)</td><td>Earnings long options (IV crush)</td></tr>
    <tr><td>Protective puts (hedge)</td><td>Illiquid options (spread &gt; $0.25)</td></tr>
    <tr><td>LEAPS as stock substitute</td><td>Anything I don't fully understand</td></tr>
  </tbody>
</table>

<h4 class="sub-title">Section 3: Position Sizing Rules</h4>
<ul>
  <li>Max risk per trade: <strong>2% of account</strong> ($______)</li>
  <li>Max risk per sector: <strong>10% of account</strong></li>
  <li>Max risk per strategy type: <strong>15% of account</strong></li>
  <li>Max total short premium: <strong>30% of account</strong></li>
  <li>Max individual position: <strong>5% of account</strong></li>
  <li>Sizing method: <strong>Quarter-Kelly</strong> with managed-loss parameters</li>
</ul>

<h4 class="sub-title">Section 4: Entry Criteria</h4>
<ol>
  <li><strong>IV Rank check</strong>: &lt; 30 → buy premium; &gt; 50 → sell premium; 30–50 → spreads only</li>
  <li><strong>Liquidity filter</strong>: bid-ask spread &lt; $0.05; open interest &gt; 500; volume &gt; 1,000</li>
  <li><strong>DTE selection</strong>: 30–45 DTE for short premium; 60–180 DTE for long premium</li>
  <li><strong>Strike selection</strong>: 16-Delta (1 stdev) for short premium; ATM–ITM for long</li>
  <li><strong>Technical confirmation</strong>: trend, support/resistance, momentum alignment</li>
  <li><strong>Event check</strong>: no earnings within 2 weeks for long premium; no FOMC within 1 week</li>
  <li><strong>GEX check</strong>: know the gamma flip level; above flip favors short premium</li>
</ol>

<h4 class="sub-title">Section 5: Exit Rules</h4>
<table class="data">
  <thead><tr><th>Strategy</th><th>Take Profit</th><th>Stop Loss</th><th>Time Stop</th></tr></thead>
  <tbody>
    <tr><td>Cash-secured put</td><td class="pos">50% of credit</td><td class="neg">200% of credit</td><td>21 DTE</td></tr>
    <tr><td>Covered call</td><td class="pos">80% of credit</td><td class="neg">Roll or accept assignment</td><td>21 DTE</td></tr>
    <tr><td>Credit spread</td><td class="pos">50% of credit</td><td class="neg">200% of credit</td><td>21 DTE</td></tr>
    <tr><td>Iron condor</td><td class="pos">50% of credit</td><td class="neg">200% of credit</td><td>21 DTE</td></tr>
    <tr><td>Debit spread</td><td class="pos">50% of max gain</td><td class="neg">50% of debit</td><td>30 DTE</td></tr>
    <tr><td>Long call/put</td><td class="pos">100%+ of debit</td><td class="neg">50% of debit</td><td>30 DTE</td></tr>
  </tbody>
</table>

<h4 class="sub-title">Section 6: Loss Limits (Auto-Stop)</h4>
<ul>
  <li><strong>Daily loss limit</strong>: 3% of account → <strong>stop trading for the day</strong></li>
  <li><strong>Weekly loss limit</strong>: 6% of account → pause, review all open positions</li>
  <li><strong>Monthly loss limit</strong>: 10% of account → stop trading, reassess strategy</li>
  <li><strong>Drawdown limit</strong>: 20% from high-water mark → reduce size by 50% until recovered</li>
</ul>

<div class="callout danger">
  <div class="callout-title">⚠ The Non-Negotiable Rule</div>
  <p>The daily loss limit is <strong>non-negotiable</strong>. Once hit, you stop. No "one more trade." No "I'll make it back." No exceptions. This single rule prevents the cascade of revenge trading that destroys most retail accounts.</p>
</div>

<h4 class="sub-title">Section 7: Review Cadence</h4>
<ul>
  <li><strong>Daily</strong>: 5-minute journal entry per trade (rationale, Greeks, outcome)</li>
  <li><strong>Weekly</strong>: Sunday review — all open positions, Greek exposure, upcoming events</li>
  <li><strong>Monthly</strong>: statistical review — win rate, EV, Sharpe, max drawdown</li>
  <li><strong>Quarterly</strong>: strategy review — what's working, what's not, what to add/remove</li>
  <li><strong>Annually</strong>: full plan review and update</li>
</ul>

<div class="callout pro">
  <div class="callout-title">🏛️ Institutional Insight</div>
  <p>Every hedge fund has an Investment Committee that approves the risk framework, monitors adherence, and reviews performance. The written plan is your personal IC. <strong>If you can't articulate your plan in writing, you don't have one — you have a feeling.</strong> Feelings are not a strategy.</p>
</div>

<h3 class="block-title">The Plan Is a Living Document</h3>
<p>Review and update your plan quarterly. As you learn, your strategy universe expands. As your account grows, your position sizing scales. As market regimes shift, your IV thresholds adjust. But the <strong>core discipline — pre-committed rules, loss limits, review cadence — never changes</strong>.</p>
`,
      checklist: [
        'Draft a complete 7-section trading plan for your account',
        'List strategies you WILL trade and those you FORBID yourself from trading',
        'Set non-negotiable daily/weekly/monthly loss limits',
        'Schedule weekly, monthly, and quarterly review sessions in your calendar'
      ]
    },

    {
      id: 'L48', title: 'Trade Journaling & Performance Analytics', tag: 'risk',
      subtitle: 'If you don\'t track it, you can\'t improve it',
      body: `
<p class="lead">A trade journal is the feedback loop that converts experience into edge. Without systematic tracking, you're repeating the same mistakes without knowing it. With proper tracking, you accumulate statistical evidence of what works — and what doesn't — for your specific approach.</p>

<h3 class="block-title">The Journal Entry — Per Trade</h3>
<p>For every options trade, record:</p>
<table class="data">
  <thead><tr><th>Field</th><th>Example</th><th>Why It Matters</th></tr></thead>
  <tbody>
    <tr><td>Date / time</td><td class="mono">2024-03-15 09:45 ET</td><td>Timing patterns</td></tr>
    <tr><td>Underlying</td><td class="mono">SPY</td><td>Per-instrument performance</td></tr>
    <tr><td>Strategy</td><td class="mono">Iron condor</td><td>Strategy-level analytics</td></tr>
    <tr><td>Legs</td><td class="mono">Sell 500P / Buy 495P / Sell 505C / Buy 510C</td><td>Reconstruction</td></tr>
    <tr><td>DTE at entry</td><td class="mono">35</td><td>DTE performance</td></tr>
    <tr><td>IV Rank at entry</td><td class="mono">62</td><td>IV regime performance</td></tr>
    <tr><td>Net credit/debit</td><td class="mono">$1.25 credit</td><td>P&L basis</td></tr>
    <tr><td>Max loss</td><td class="mono">$375</td><td>Risk taken</td></tr>
    <tr><td>Position Delta at entry</td><td class="mono">+5</td><td>Directional exposure</td></tr>
    <tr><td>Position Theta</td><td class="mono">+$8/day</td><td>Decay rate</td></tr>
    <tr><td>Position Vega</td><td class="mono">−$15</td><td>Vol exposure</td></tr>
    <tr><td>Rationale</td><td class="mono">High IV, neutral view, above gamma flip</td><td>Thesis documentation</td></tr>
    <tr><td>Exit plan</td><td class="mono">50% profit / 200% stop / 21 DTE</td><td>Pre-committed exit</td></tr>
    <tr><td>GEX at entry</td><td class="mono">+$2.1B (positive)</td><td>Regime context</td></tr>
    <tr><td>Actual exit date</td><td class="mono">2024-03-28</td><td>Hold time</td></tr>
    <tr><td>Actual P&L</td><td class="mono">+$62 (50% of credit)</td><td>Outcome</td></tr>
    <tr><td>Exit reason</td><td class="mono">Take profit at 50%</td><td>Did I follow the plan?</td></tr>
    <tr><td>Lesson learned</td><td class="mono">None — followed plan exactly</td><td>Continuous improvement</td></tr>
  </tbody>
</table>

<h3 class="block-title">Monthly Statistical Review</h3>
<p>At month-end, compute these metrics across all closed trades:</p>
<table class="data">
  <thead><tr><th>Metric</th><th>Formula</th><th>What It Reveals</th></tr></thead>
  <tbody>
    <tr><td>Win rate</td><td class="mono">Wins / Total trades</td><td>Probability of profit</td></tr>
    <tr><td>Average win</td><td class="mono">Sum of wins / Number of wins</td><td>Reward per winning trade</td></tr>
    <tr><td>Average loss</td><td class="mono">Sum of losses / Number of losses</td><td>Risk per losing trade</td></tr>
    <tr><td>Profit factor</td><td class="mono">Gross profits / Gross losses</td><td>&gt;1.5 = good; &gt;2.0 = excellent</td></tr>
    <tr><td>EV per trade</td><td class="mono">(Win% × Avg win) − (Loss% × Avg loss)</td><td>Must be positive</td></tr>
    <tr><td>Expectancy</td><td class="mono">EV per trade / Max risk per trade</td><td>Return per dollar risked</td></tr>
    <tr><td>Max drawdown</td><td class="mono">Largest peak-to-trough decline</td><td>Worst pain endured</td></tr>
    <tr><td>Sharpe ratio</td><td class="mono">(Return − Rf) / Std(return)</td><td>Risk-adjusted return (&gt;1.0 good)</td></tr>
    <tr><td>Plan adherence</td><td class="mono">Trades following plan / Total trades</td><td>Discipline score (target: 95%+)</td></tr>
  </tbody>
</table>

<h3 class="block-title">The Three Diagnostic Questions</h3>
<p>Every month, answer these three questions honestly:</p>
<ol>
  <li><strong>"Am I following my plan?"</strong> If plan adherence &lt; 90%, the problem is discipline, not strategy. Fix the discipline first.</li>
  <li><strong>"Is my edge real or am I lucky?"</strong> With &lt; 30 trades, you can't tell. With 100+ trades, statistics speak. A strategy that wins 70% but loses 3× as much as it wins per loss is negative EV despite high win rate.</li>
  <li><strong>"What's my biggest leak?"</strong> Categorize losses: bad entry, bad exit, bad sizing, bad strategy, discipline violation. The largest category is your priority fix.</li>
</ol>

<div class="callout warning">
  <div class="callout-title">⚠ The Recency Bias Trap</div>
  <p>Don't judge a strategy on the last 5 trades — judge it on the last 100. A 70% win-rate strategy can easily produce 3 losses in a row (probability: 2.7%, happens monthly). Cutting a good strategy after a normal losing streak is the most common retail mistake.</p>
</div>

<h3 class="block-title">Journaling Tools</h3>
<table class="data">
  <thead><tr><th>Tool</th><th>Type</th><th>Cost</th></tr></thead>
  <tbody>
    <tr><td>Spreadsheet (Excel/Google Sheets)</td><td>DIY — most flexible</td><td>Free</td></tr>
    <tr><td>TraderSync</td><td>Dedicated journal</td><td>$29–$49/month</td></tr>
    <tr><td>TradeZella</td><td>Automated analytics</td><td>$29/month</td></tr>
    <tr><td>Edgewonk</td><td>Advanced statistics</td><td>$169 one-time</td></tr>
    <tr><td>OptionAlpha</td><td>Built-in backtesting + journal</td><td>$49–$199/month</td></tr>
    <tr><td>Notion / Obsidian</td><td>Flexible note-based</td><td>Free</td></tr>
  </tbody>
</table>

<div class="callout pro">
  <div class="callout-title">🏛️ Institutional Insight</div>
  <p>Every hedge fund has a dedicated risk team that produces daily, weekly, and monthly performance attribution reports. The CIO knows exactly which strategies, sectors, and market regimes contributed to or detracted from returns. <strong>You are your own risk team.</strong> Without a journal, you're flying blind — you don't know if you're winning because of skill or luck, and you won't know which leaks to fix.</p>
</div>

<h3 class="block-title">The 100-Trade Rule</h3>
<p>Before declaring a strategy "working" or "broken," collect 100 trades. Statistical significance requires sample size. With 20 trades, you're guessing. With 100, you're estimating. With 300+, you're confident. <strong>Most retail traders abandon strategies after 5–10 trades — before statistics can speak.</strong> Patience is an edge.</p>
`,
      checklist: [
        'Create a trade journal with all 18 fields per trade',
        'Compute monthly statistics: win rate, profit factor, EV, Sharpe, plan adherence',
        'Answer the three diagnostic questions every month',
        'Collect 100 trades before judging any strategy'
      ]
    },

    {
      id: 'L49', title: 'Trading Psychology & Behavioral Discipline', tag: 'risk',
      subtitle: 'The mind is the weakest link in the trading chain',
      body: `
<p class="lead">Technical knowledge is necessary but not sufficient. The single largest predictor of long-term trading success is not strategy sophistication — it's <strong>emotional discipline</strong>. The same brain that evolved to flee predators and chase food is catastrophically bad at managing risk in financial markets.</p>

<h3 class="block-title">The Seven Cognitive Biases That Destroy Traders</h3>

<h4 class="sub-title">① Loss Aversion</h4>
<p>Losses feel 2–2.5× more painful than equivalent gains feel good (Kahneman & Tversky). Consequence: traders hold losing positions too long (hoping they recover) and sell winning positions too early (locking in the good feeling). <strong>Fix</strong>: pre-committed stop-losses that execute automatically.</p>

<h4 class="sub-title">② Overconfidence Bias</h4>
<p>After a winning streak, traders attribute success to skill (not luck) and increase position size. After a losing streak, they attribute losses to bad luck (not bad judgment) and don't reduce size. <strong>Fix</strong>: fixed position sizing regardless of recent performance. Quarter-Kelly, always.</p>

<h4 class="sub-title">③ Anchoring</h4>
<p>Traders anchor to the entry price and make decisions relative to it ("I'm down 30%, I'll hold until I'm back to breakeven"). The market doesn't know or care about your entry. <strong>Fix</strong>: evaluate every position on its forward-looking merit. "If I didn't own this today, would I buy it?" If no, sell.</p>

<h4 class="sub-title">④ Confirmation Bias</h4>
<p>Traders seek information that confirms their thesis and ignore disconfirming evidence. <strong>Fix</strong>: actively seek the bear case. For every long thesis, write out the strongest counter-argument. If you can't articulate the bear case, you don't understand the trade.</p>

<h4 class="sub-title">⑤ Recency Bias</h4>
<p>The last 5 trades feel more important than the last 100. A 3-trade losing streak feels like a "slump" even if the strategy has a 70% win rate (3 losses in a row = 2.7% probability, happens monthly). <strong>Fix</strong>: review 100-trade statistics, not 5-trade feelings.</p>

<h4 class="sub-title">⑥ Sunk Cost Fallacy</h4>
<p>"I've already lost $2,000 on this position, I can't close it now." The $2,000 is gone regardless. The question is whether the <em>remaining</em> position is a good trade going forward. <strong>Fix</strong>: daily re-evaluation of every position as if you were entering it fresh today.</p>

<h4 class="sub-title">⑦ Herd Behavior / FOMO</h4>
<p>Seeing others profit from a trade ("NVDA is going crazy, I need to buy calls") triggers chase behavior. By the time the trade is obvious, the edge is gone. <strong>Fix</strong>: trade your plan, not the chatter. Missed money is not lost money. There will be another setup tomorrow.</p>

<h3 class="block-title">The Emotional Cycle of a Trade</h3>
<table class="data">
  <thead><tr><th>Phase</th><th>Emotion</th><th>Typical (Bad) Action</th><th>Disciplined Action</th></tr></thead>
  <tbody>
    <tr><td>Before entry</td><td>Excitement</td><td>Oversize position</td><td>Stick to sizing rules</td></tr>
    <tr><td>Entry</td><td>Relief</td><td>Move stop wider</td><td>Keep stop where planned</td></tr>
    <tr><td>Small profit</td><td>Greed</td><td>Add to winner</td><td>Take profit at target</td></tr>
    <tr><td>Small loss</td><td>Anxiety</td><td>Move stop wider</td><td>Hold stop; trust the plan</td></tr>
    <tr><td>Larger loss</td><td>Fear</td><td>Freeze; hope</td><td>Execute stop immediately</td></tr>
    <tr><td>After loss</td><td>Anger</td><td>Revenge trade (double size)</td><td>Reduce size 50% next trade</td></tr>
    <tr><td>After win</td><td>Overconfidence</td><td>Increase size</td><td>Maintain size; review why it worked</td></tr>
  </tbody>
</table>

<div class="callout danger">
  <div class="callout-title">⚠ The Revenge Trade</div>
  <p>The single most destructive pattern: lose $500 on a trade → double size to "make it back" → lose $1,000 → triple size → lose $3,000 → margin call. This cascade is responsible for more blown accounts than any strategy error. <strong>The fix is mechanical</strong>: after any loss, reduce position size by 50% for the next trade. Recompose for 24 hours before increasing again.</p>
</div>

<h3 class="block-title">Pre-Trade Emotional Checklist</h3>
<p>Before placing any trade, ask:</p>
<ol>
  <li><strong>Am I calm?</strong> If angry, fearful, or euphoric — don't trade. Wait 30 minutes.</li>
  <li><strong>Is this in my plan?</strong> If the trade doesn't match my strategy universe and entry criteria — don't trade.</li>
  <li><strong>Am I chasing?</strong> If the move already happened and I'm FOMO-ing — don't trade. Wait for the next setup.</li>
  <li><strong>Can I afford to lose the max?</strong> If losing the max loss would cause me to lose sleep — reduce size.</li>
  <li><strong>Do I have an exit plan?</strong> If I can't articulate my take-profit, stop-loss, and time-stop — don't enter.</li>
</ol>

<h3 class="block-title">The 24-Hour Rule</h3>
<p>For any trade that violates your plan (emotional entry, oversized position, missed stop), impose a <strong>24-hour trading ban</strong> on yourself. No new trades for 24 hours. This breaks the emotional cascade and forces recalibration. Most revenge-trade cascades happen within 2 hours of the triggering loss — the 24-hour rule eliminates the cascade window.</p>

<h3 class="block-title">Building Emotional Discipline</h3>
<ol>
  <li><strong>Meditation / mindfulness</strong>: 10 minutes daily improves emotional regulation measurably within 8 weeks.</li>
  <li><strong>Exercise</strong>: physical stress release prevents trading stress from accumulating.</li>
  <li><strong>Sleep</strong>: sleep-deprived traders take 2× more risk. 7+ hours minimum.</li>
  <li><strong>Position size you can sleep with</strong>: if you can't sleep, the position is too big. Reduce until you can.</li>
  <li><strong>Trading journal as therapy</strong>: writing down the emotion alongside the trade creates awareness, which creates change.</li>
  <li><strong>Accountability partner</strong>: a trading buddy who reviews your journal and calls out discipline violations.</li>
</ol>

<div class="callout pro">
  <div class="callout-title">🏛️ Institutional Insight</div>
  <p>Professional trading desks enforce emotional discipline <strong>structurally</strong>: automated stop-losses, position-size limits that require CIO override, mandatory cool-down periods after losses, and risk officers who can shut down a trader's book. You don't have a risk officer — you have to be your own. The written plan, the daily loss limit, the 24-hour rule: these are your institutional controls applied to yourself.</p>
</div>

<h3 class="block-title">The Stoic Trader Framework</h3>
<p>Modern behavioral finance rediscovers what Stoic philosophers knew 2,000 years ago:</p>
<ul>
  <li><strong>"You have power over your mind, not outside events."</strong> — Marcus Aurelius. The market is outside your control; your reaction is not.</li>
  <li><strong>"We suffer more in imagination than in reality."</strong> — Seneca. The fear of a loss is worse than the loss itself. Pre-commit the exit and the fear dissolves.</li>
  <li><strong>"It's not what happens to you, but how you react to it that matters."</strong> — Epictetus. A losing trade is data, not a verdict on your worth.</li>
</ul>
<p>The professional trader's mindset: <strong>process over outcome</strong>. Follow the plan perfectly. If the plan is good, the outcomes take care of themselves over 100 trades. If you follow the plan and lose, that's statistics. If you violate the plan and win, that's luck. Only the former is sustainable.</p>
`,
      checklist: [
        'Name the seven cognitive biases and the fix for each',
        'Apply the pre-trade emotional checklist before every entry',
        'Implement the 24-hour rule after any plan violation',
        'Reduce position size by 50% after any loss to prevent revenge trading'
      ]
    },

    {
      id: 'L50', title: 'Pre-Market Routine & Weekly Review', tag: 'platform',
      subtitle: 'The operational rhythm of professional trading',
      body: `
<p class="lead">Trading is not a sprint — it's a daily discipline built on repeatable routines. The pre-market routine prepares you for the session; the weekly review closes the feedback loop. Together they create the operational structure that separates a hobby from a business.</p>

<h3 class="block-title">Pre-Market Routine (30–45 minutes, before 9:30 AM ET)</h3>

<h4 class="sub-title">Step 1: Macro Context (5 min)</h4>
<ul>
  <li>Check overnight futures (ES, NQ, RTY) — gap direction and magnitude</li>
  <li>Check European and Asian market closes (DAX, FTSE, Nikkei, Hang Seng)</li>
  <li>Check 10-year Treasury yield and 2s10s spread — regime signal</li>
  <li>Check VIX and VIX futures curve (vixcentral.com) — contango vs backwardation</li>
  <li>Check DXY (dollar index) — impacts commodities and multinationals</li>
</ul>

<h4 class="sub-title">Step 2: Economic Calendar (5 min)</h4>
<ul>
  <li><strong>Today's releases</strong>: CPI, PPI, Fed speakers, jobless claims, GDP, retail sales</li>
  <li><strong>Timing</strong>: 8:30 AM ET releases cause 9:30 AM gap risk</li>
  <li><strong>FOMC meeting days</strong>: no new short premium after 11 AM; existing positions are at risk</li>
  <li><strong>Action</strong>: if major release at 8:30 AM, don't place new trades until 9:45 AM (let the dust settle)</li>
</ul>

<h4 class="sub-title">Step 3: Earnings Calendar (5 min)</h4>
<ul>
  <li>Check which holdings report today and tomorrow</li>
  <li><strong>Pre-earnings</strong>: close or roll any short premium within 5 days of earnings</li>
  <li><strong>Post-earnings</strong>: look for IV crush opportunities to sell premium</li>
  <li><strong>Watch list</strong>: add names reporting this week that you might trade post-earnings</li>
</ul>

<h4 class="sub-title">Step 4: GEX / Dealer Positioning (5 min)</h4>
<ul>
  <li>Check gamma flip level for SPX (SpotGamma, MenthorQ, or your broker)</li>
  <li><strong>Above flip</strong>: expect mean-reversion; favor iron condors, buy dips</li>
  <li><strong>Below flip</strong>: expect trending vol; reduce short premium, hedge tail</li>
  <li>Identify largest OI strikes — these act as magnets (max pain) and support/resistance</li>
</ul>

<h4 class="sub-title">Step 5: Open Position Review (10 min)</h4>
<ul>
  <li>Review every open position's current Greeks (Delta, Gamma, Theta, Vega)</li>
  <li>Check distance to stop-loss and take-profit targets</li>
  <li>Identify positions approaching time-stop (21 DTE) — plan exits/rolls</li>
  <li>Check for early assignment risk (short ITM calls near ex-div)</li>
  <li>Verify margin utilization is below 70%</li>
</ul>

<h4 class="sub-title">Step 6: New Trade Planning (10 min)</h4>
<ul>
  <li>Review watch list for setups meeting entry criteria</li>
  <li>Pre-define 1–3 trades you'll consider today (if any)</li>
  <li>For each: strategy, strike, DTE, max loss, position size, exit plan</li>
  <li><strong>Do not place trades during the routine</strong> — place them only after the open, when liquidity is best</li>
</ul>

<h4 class="sub-title">Step 7: Mental Preparation (5 min)</h4>
<ul>
  <li>Review today's loss limit (3% of account) — commit to stopping if hit</li>
  <li>Acknowledge emotional state: am I calm? rested? focused?</li>
  <li>Review the 7 biases (Lesson 49) — which am I most susceptible to today?</li>
  <li>Set intention: "I will follow my plan perfectly today. Process over outcome."</li>
</ul>

<div class="callout pro">
  <div class="callout-title">🏛️ Institutional Insight</div>
  <p>Every professional trading desk has a mandatory morning meeting — typically 8:00–8:30 AM — covering macro, events, positioning, and risk. The pre-market routine above is the retail equivalent. <strong>Skipping it is like flying blind.</strong> The 30 minutes you invest before the open saves you from the 3 hours of damage control after a bad entry.</p>
</div>

<h3 class="block-title">Weekly Review (Sunday evening, 60 minutes)</h3>

<h4 class="sub-title">1. Performance Review (15 min)</h4>
<ul>
  <li>Trades closed this week: win rate, EV, profit factor</li>
  <li>Plan adherence: did I follow my entry criteria? exit rules? loss limits?</li>
  <li>Biggest win: what made it work? Was it skill or luck?</li>
  <li>Biggest loss: what went wrong? Bad analysis, bad execution, or discipline violation?</li>
</ul>

<h4 class="sub-title">2. Open Position Review (15 min)</h4>
<ul>
  <li>Every open position: current Greeks, distance to stops, DTE remaining</li>
  <li>Identify positions needing action this week (rolls, closes, adjustments)</li>
  <li>Portfolio-level Greeks: net Delta, Gamma, Theta, Vega — within limits?</li>
  <li>Margin utilization and cash buffer status</li>
</ul>

<h4 class="sub-title">3. Upcoming Events (10 min)</h4>
<ul>
  <li>Earnings this week for holdings and watch list</li>
  <li>Economic releases (CPI, FOMC, jobless claims)</li>
  <li>Ex-dividend dates for short call positions</li>
  <li>Options expiration dates this week</li>
</ul>

<h4 class="sub-title">4. Watch List Update (10 min)</h4>
<ul>
  <li>Add names with favorable IV Rank (&gt; 50 for selling, &lt; 30 for buying)</li>
  <li>Remove names that no longer meet liquidity or fundamental criteria</li>
  <li>Prioritize by conviction and setup quality</li>
</ul>

<h4 class="sub-title">5. Plan Review (10 min)</h4>
<ul>
  <li>Did I violate my plan this week? Where? Why?</li>
  <li>Does the plan need adjustment based on new learnings?</li>
  <li>Are my loss limits and position sizes still appropriate for current account size?</li>
</ul>

<h3 class="block-title">Monthly Review (last Sunday of month, 2 hours)</h3>
<ul>
  <li>Full statistical review: 100-trade rolling metrics (win rate, profit factor, EV, Sharpe, max drawdown)</li>
  <li>Strategy-by-strategy attribution: which strategies contributed to or detracted from P&L?</li>
  <li>Regime analysis: how did my strategies perform in this month's market regime?</li>
  <li>Compare live performance to backtest expectations (within 70%?)</li>
  <li>Identify the single biggest leak and commit to fixing it next month</li>
  <li>Update the trading plan if needed</li>
</ul>

<h3 class="block-title">The Calendar That Prevents Disaster</h3>
<p>Maintain a trading calendar with:</p>
<ul>
  <li><strong>Earnings dates</strong> for every holding and watch-list name</li>
  <li><strong>Ex-dividend dates</strong> for every stock where you're short calls</li>
  <li><strong>FOMC meeting dates</strong> (8 per year) — reduce risk 24 hours before</li>
  <li><strong>Major economic releases</strong> (CPI, PPI, NFP, GDP) — 8:30 AM ET releases</li>
  <li><strong>Options expiration dates</strong> — monthly, weekly, 0DTE if applicable</li>
  <li><strong>Your daily loss limit reset</strong> — if hit today, no trading tomorrow until 10 AM</li>
</ul>

<div class="callout success">
  <div class="callout-title">✓ The Compounding Effect of Routine</div>
  <p>A 30-minute pre-market routine and 60-minute weekly review seem like overhead. They're not — they're the highest-ROI time you'll spend. Over a year, the trader who follows the routine will catch 90% of the events that blindside the trader who doesn't. <strong>The market rewards preparation; it punishes improvisation.</strong></p>
</div>
`,
      checklist: [
        'Execute the 7-step pre-market routine every trading day before 9:30 AM',
        'Conduct a 60-minute weekly review every Sunday evening',
        'Conduct a 2-hour monthly statistical review on the last Sunday',
        'Maintain a trading calendar with all earnings, ex-div, FOMC, and major releases'
      ]
    },

    {
      id: 'L51', title: 'Roll Mechanics & Adjustment Strategies', tag: 'platform',
      subtitle: 'When and how to extend, defend, or close threatened positions',
      body: `
<p class="lead">Rolling is closing an existing option position and simultaneously opening a new one with a different strike, expiration, or both. Adjustments are modifications to a position structure after entry. Both are tools for managing threatened positions — but both can also compound losses if used to avoid realizing a bad trade.</p>

<h3 class="block-title">When to Roll (Legitimate Reasons)</h3>
<ul>
  <li><strong>Time extension</strong>: thesis hasn't played out, give it more time. Roll out (later expiration), same strike.</li>
  <li><strong>Profit lock</strong>: position has gained, roll up (puts) or down (calls) to a safer strike while collecting more premium.</li>
  <li><strong>Strike adjustment</strong>: underlying moved, adjust strike to maintain Delta target.</li>
  <li><strong>Avoid assignment</strong>: short ITM call near ex-dividend — roll out to avoid early assignment.</li>
  <li><strong>Capital efficiency</strong>: roll from a wider spread to a narrower one to free margin.</li>
</ul>

<h3 class="block-title">When NOT to Roll (Illegitimate Reasons)</h3>
<div class="callout danger">
  <div class="callout-title">⚠ The Martingale Trap</div>
  <p>Rolling to avoid realizing a loss is the options equivalent of doubling down in blackjack. It works until it doesn't, and the failure is catastrophic. <strong>Never roll a losing position just to avoid taking the loss.</strong> If the thesis is broken, close the position. Rolling a broken thesis just makes the eventual loss bigger.</p>
</div>

<h3 class="block-title">The Three Roll Types</h3>

<h4 class="sub-title">Roll Out (Same Strike, Later Expiration)</h4>
<p><strong>Use case</strong>: thesis intact, more time needed. Common for CSPs and covered calls.</p>
<p class="example"><div class="example-label">Roll Out Example</div>
You sold SPY Apr 500 put for $2.00. At 21 DTE, SPY is at 505, put is at $0.80 (60% profit).<br>
<strong>Option A</strong>: close for $80 profit (40% of credit).<br>
<strong>Option B</strong>: roll out to May 500 put, collecting $1.50 new credit.<br>
<strong>Roll math</strong>: buy Apr put @ $0.80 (−$80), sell May put @ $1.50 (+$150) = net credit $70. Total premium collected: $200 (original) + $70 (roll) = $270 on same $500 strike risk.
</p>

<h4 class="sub-title">Roll Up/Down (Different Strike, Same/Later Expiration)</h4>
<p><strong>Use case</strong>: underlying moved favorably, adjust strike to maintain distance.</p>
<p class="example"><div class="example-label">Roll Down Example (CSP)</div>
You sold SPY Apr 495 put for $1.50. SPY rose from 500 to 510. Put is now $0.30 (80% profit).<br>
<strong>Roll down</strong>: buy Apr 495 put @ $0.30, sell Apr 490 put @ $1.20.<br>
<strong>Net</strong>: $1.20 − $0.30 = $0.90 credit. Total premium: $1.50 + $0.90 = $2.40. New strike 490 (safer, further OTM).<br>
<strong>Trade-off</strong>: lower strike = less cushion but more premium collected.
</p>

<h4 class="sub-title">Roll Up and Out (Different Strike AND Later Expiration)</h4>
<p><strong>Use case</strong>: most common for covered calls. Stock rose, your call is ITM, you want to avoid assignment and keep the stock.</p>
<p class="example"><div class="example-label">Covered Call Roll Up and Out</div>
You own 100 AAPL at $190. Sold AAPL Apr 195 call for $2.00. AAPL rose to $200. Call is $5.50 (deep ITM).<br>
<strong>Roll up and out</strong>: buy Apr 195 call @ $5.50, sell May 205 call @ $3.00.<br>
<strong>Net debit</strong>: $5.50 − $3.00 = $2.50 (you pay to roll). Original credit was $2.00. Net position: −$0.50 debit total, but now strike is 205 (10 points higher), giving $5 of upside room, and you have 30 more days.<br>
<strong>Trade-off</strong>: pay a small debit to raise the cap by $10 and gain 30 days.
</p>

<h3 class="block-title">The Roll Decision Framework</h3>
<table class="data">
  <thead><tr><th>Situation</th><th>Roll?</th><th>Action</th></tr></thead>
  <tbody>
    <tr><td>Position at 50% profit target</td><td class="mono">No</td><td>Close and take profit</td></tr>
    <tr><td>Position at 21 DTE, thesis intact</td><td class="pos">Yes</td><td>Roll out for more time</td></tr>
    <tr><td>Position at 200% stop-loss</td><td class="neg">No</td><td>Close and take loss</td></tr>
    <tr><td>Stock moved favorably, want to lock gain</td><td class="pos">Yes</td><td>Roll up/down for credit</td></tr>
    <tr><td>Thesis broken (fundamental change)</td><td class="neg">No</td><td>Close regardless of P&L</td></tr>
    <tr><td>Short ITM call near ex-div</td><td class="pos">Yes</td><td>Roll out to avoid assignment</td></tr>
    <tr><td>Position at max loss</td><td class="neg">No</td><td>Defined risk — let it go</td></tr>
  </tbody>
</table>

<h3 class="block-title">Adjustment Strategies for Threatened Positions</h3>

<h4 class="sub-title">Iron Condor Defense</h4>
<p>When one side of an iron condor is threatened (stock approaching short strike):</p>
<ol>
  <li><strong>Roll the threatened side out</strong>: close the threatened wing, open a new one at a later expiration. Converts the condor into a lopsided structure.</li>
  <li><strong>Roll the threatened side up/down</strong>: move the short strike further OTM. Usually requires paying a debit.</li>
  <li><strong>Close the threatened side</strong>: take the loss on one wing, let the other side expire for full credit. Net result: partial loss, not full max loss.</li>
  <li><strong>Convert to iron butterfly</strong>: roll the threatened side to ATM. Now you have a fly on one side, condor on the other.</li>
</ol>

<h4 class="sub-title">Credit Spread Defense</h4>
<p>When a credit spread is threatened:</p>
<ol>
  <li><strong>Close for stop-loss</strong> at 200% of credit received. Simplest, safest.</li>
  <li><strong>Roll out</strong> to a later expiration for a credit. Buys time but increases Gamma risk.</li>
  <li><strong>Roll to a wider spread</strong>: close current, open a wider-spread at a safer strike. Increases max loss but reduces probability of max loss.</li>
  <li><strong>Add a hedge</strong>: buy a further-OTM option to cap the tail. Converts spread to a wider structure.</li>
</ol>

<div class="callout warning">
  <div class="callout-title">⚠ The Adjustment Trap</div>
  <p>Adjustments can turn a defined-risk trade into an effectively unlimited-risk trade. Every roll that adds a debit converts income into expense. Every roll that widens the spread increases max loss. <strong>Track cumulative risk after adjustments</strong> — if your $300 max-loss credit spread has become a $1,200 max-loss structure through three rolls, you've quadrupled your risk to avoid a $300 loss. That's irrational.</p>
</div>

<h3 class="block-title">The "Close or Defend" Decision</h3>
<p>For every threatened position, ask:</p>
<ol>
  <li><strong>Is the thesis still valid?</strong> If no → close.</li>
  <li><strong>Is the stop-loss triggered (200% of credit)?</strong> If yes → close.</li>
  <li><strong>Is the time-stop triggered (21 DTE)?</strong> If yes → close or roll out (if thesis intact).</li>
  <li><strong>Will the adjustment improve the trade's expected value?</strong> If no → close.</li>
  <li><strong>Am I adjusting to avoid realizing a loss?</strong> If yes → close. This is the Martingale trap.</li>
</ol>

<div class="callout pro">
  <div class="callout-title">🏛️ Institutional Insight</div>
  <p>Professionals adjust about 20% of their positions. Retail traders adjust 60%+. The difference: professionals pre-define which adjustments are allowed and execute them mechanically; retail traders adjust reactively to avoid losses. <strong>The best adjustment is often no adjustment</strong> — let the defined-risk structure do its job. If you structured the trade correctly at entry, the max loss is survivable and the probability of profit is on your side. Trust the structure.</p>
</div>

<h3 class="block-title">Roll Mechanics in Practice</h3>
<ol>
  <li><strong>Always roll as a single combo order</strong> — close and open simultaneously. Don't leg into the roll (close first, then open) — you're exposed to gap risk between legs.</li>
  <li><strong>Roll for a credit when possible</strong> — the new position should collect more premium than the close costs.</li>
  <li><strong>Track cumulative premium</strong> — original credit + roll credits − roll debits = total premium collected. Compare to max loss.</li>
  <li><strong>Limit rolls to 2 per position</strong> — after 2 rolls, close. Multiple rolls compound Gamma risk and transaction costs.</li>
  <li><strong>Never roll into the final 7 days</strong> — Gamma explosion makes the roll riskier than the original trade.</li>
</ol>
`,
      checklist: [
        'Distinguish legitimate roll reasons (time, profit lock) from illegitimate (avoiding loss)',
        'Execute the three roll types: out, up/down, up-and-out',
        'Apply the iron condor defense playbook when one wing is threatened',
        'Apply the "close or defend" decision framework to every threatened position'
      ]
    },

    {
      id: 'L52', title: 'Earnings & Event Trade Playbooks', tag: 'strategy',
      subtitle: 'Specific archetypes for the highest-risk, highest-edge events',
      body: `
<p class="lead">Earnings, FDA decisions, FOMC meetings, and major economic releases are the highest-volatility events in options trading. They offer the richest premiums and the most predictable IV dynamics — but also the highest gap risk. This lesson provides specific playbooks for each event archetype.</p>

<h3 class="block-title">Earnings Trade Playbook</h3>

<h4 class="sub-title">The IV Cycle Around Earnings</h4>
<table class="data">
  <thead><tr><th>Phase</th><th>IV Behavior</th><th>Optimal Action</th></tr></thead>
  <tbody>
    <tr><td>4–6 weeks before</td><td>IV normal, rising slowly</td><td>Buy straddles if directional uncertainty is high</td></tr>
    <tr><td>1–2 weeks before</td><td>IV elevated (15–25% above normal)</td><td>Sell iron condors if neutral; avoid buying</td></tr>
    <tr><td>2–3 days before</td><td>IV at peak (30–50% above normal)</td><td>Sell defined-risk premium; never buy</td></tr>
    <tr><td>Day of earnings</td><td>IV at maximum</td><td>No new trades; manage existing</td></tr>
    <tr><td>Day after earnings</td><td>IV crushed (collapses 20–50%)</td><td>Buy premium (cheap post-crush); sell new condors</td></tr>
  </tbody>
</table>

<div class="callout danger">
  <div class="callout-title">⚠ The Earnings Long Option Trap</div>
  <p>Buying a long call or put the day before earnings is the single most common retail mistake. IV is at peak elevation; the post-earnings IV crush will destroy 20–50% of the option's value even if the directional call is correct. <strong>The expected value of buying options into earnings is strongly negative</strong> — you need the move to exceed the IV-implied move AND overcome the crush.</p>
</div>

<h4 class="sub-title">Playbook 1: Pre-Earnings Iron Condor (Neutral)</h4>
<p><strong>Setup</strong>: 1–2 weeks before earnings, IV elevated, no strong directional view.</p>
<ol>
  <li>Sell iron condor with short strikes at ~16 Delta (1 stdev).</li>
  <li>Choose expiration that captures earnings (or the weekly after earnings).</li>
  <li>Wing width: $5–$10 depending on stock price.</li>
  <li><strong>Exit</strong>: close the day before earnings (don't hold through the binary event). Capture the IV premium, avoid the gap risk.</li>
</ol>
<p class="example"><div class="example-label">Pre-Earnings Iron Condor</div>
AAPL at $190, earnings in 10 days. IV Rank 65%. Sell 10-DTE iron condor: sell 180 put, buy 175 put, sell 200 call, buy 205 call. Credit: $2.50. Max loss: $250. <strong>Exit day before earnings</strong> at ~$1.00 (60% profit).
</p>

<h4 class="sub-title">Playbook 2: Post-Earnings IV Crush Buy (Directional)</h4>
<p><strong>Setup</strong>: day after earnings, IV crushed 30–50%, you have a directional view based on the earnings report.</p>
<ol>
  <li>Buy ATM or slightly OTM call/put (now cheap post-crush).</li>
  <li>Choose 30–60 DTE to give the directional thesis time to play out.</li>
  <li>Defined risk = premium paid.</li>
  <li><strong>Exit</strong>: 50% profit target or 50% stop, or 30 DTE time-stop.</li>
</ol>
<p><strong>Why this works</strong>: you're buying options when IV is cheap (post-crush) instead of expensive (pre-earnings). The IV headwind becomes a tailwind as vol normalizes.</p>

<h4 class="sub-title">Playbook 3: Post-Earnings CSP (Bullish)</h4>
<p><strong>Setup</strong>: stock drops on earnings (gap down), IV still elevated, you believe the drop is overdone.</p>
<ol>
  <li>Sell cash-secured put 10–15% below the post-earnings price.</li>
  <li>30–45 DTE to capture elevated IV.</li>
  <li>If assigned: you own the stock at a discount to pre-earnings price.</li>
  <li><strong>Exit</strong>: 50% profit or 21 DTE.</li>
</ol>

<h3 class="block-title">FOMC Trade Playbook</h3>
<p>Federal Reserve announcements (8 scheduled per year, plus emergency meetings) create predictable IV patterns around SPX options.</p>

<h4 class="sub-title">The FOMC IV Cycle</h4>
<ul>
  <li><strong>2 weeks before</strong>: SPX IV begins rising (front-month more than back-month).</li>
  <li><strong>1 day before</strong>: front-month IV at premium of 2–4 vol points over normal.</li>
  <li><strong>2:00 PM ET announcement</strong>: immediate IV crush begins.</li>
  <li><strong>2:30 PM Powell press conference</strong>: second wave of vol (can go either direction).</li>
  <li><strong>Day after</strong>: IV normalized; term structure typically in contango.</li>
</ul>

<h4 class="sub-title">Playbook: Pre-FOMC 0DTE Iron Fly</h4>
<p><strong>Setup</strong>: FOMC announcement day, SPX 0DTE available.</p>
<ol>
  <li>At 1:00 PM ET (1 hour before announcement): sell 0DTE iron fly at ATM strike.</li>
  <li>Wings 25–50 points wide (depending on expected move).</li>
  <li><strong>Exit</strong>: close at 2:05 PM ET (immediately after announcement, before press conference vol).</li>
  <li>Capture the IV crush from the announcement itself.</li>
</ol>
<p><strong>Risk</strong>: if the announcement is surprisingly hawkish/dovish, SPX can move 1–2% in 5 minutes. The iron fly's defined risk caps the loss, but it can be the full max loss.</p>

<div class="callout warning">
  <div class="callout-title">⚠ FOMC Risk Management</div>
  <p>Never hold short premium through the 2:00 PM announcement. The 2–5 minute window after the release can produce 1–3% SPX moves that blow through iron condor wings. <strong>Close all short premium by 1:55 PM ET on FOMC days.</strong> Re-enter post-announcement if desired.</p>
</div>

<h3 class="block-title">FDA Approval Playbook (Biotech)</h3>
<p>FDA approval decisions create binary outcomes — the stock typically moves 20–50% in either direction.</p>

<h4 class="sub-title">Pre-FDA Straddle (Directional Uncertainty)</h4>
<p><strong>Setup</strong>: 2–4 weeks before PDUFA date (FDA decision deadline), IV elevated but not yet at peak.</p>
<ol>
  <li>Buy ATM straddle (call + put at same strike).</li>
  <li>Choose expiration capturing the PDUFA date.</li>
  <li><strong>Thesis</strong>: the expected move priced into IV is less than the actual binary outcome move.</li>
  <li><strong>Exit</strong>: day after PDUFA, regardless of outcome.</li>
</ol>
<p><strong>Risk</strong>: if the FDA decision is "as expected," the stock may move less than IV implied, and the straddle loses on both Theta and post-decision IV crush.</p>

<h4 class="sub-title">Pre-FDA Iron Condor (Defined Risk, Neutral)</h4>
<p><strong>Setup</strong>: 1 week before PDUFA, IV at peak.</p>
<ol>
  <li>Sell iron condor with very wide wings (the stock can move 30%+).</li>
  <li>Short strikes at 10 Delta (very OTM, ~90% probability of profit).</li>
  <li>Accept lower premium for higher probability.</li>
  <li><strong>Exit</strong>: day before PDUFA (don't hold through the binary event).</li>
</ol>

<h3 class="block-title">Economic Release Playbook (CPI, NFP, GDP)</h3>
<p>Major economic releases at 8:30 AM ET create overnight gap risk and 9:30 AM open volatility.</p>

<h4 class="sub-title">Pre-Release Risk Management</h4>
<ul>
  <li><strong>Day before release</strong>: reduce short premium exposure by 30–50%.</li>
  <li><strong>Close any 0DTE short premium</strong> the day before — don't hold overnight into 8:30 AM release.</li>
  <li><strong>Hedge tail</strong>: if holding significant short premium, buy SPY puts as event insurance.</li>
  <li><strong>No new trades</strong> after 11 AM the day before — wait until 9:45 AM the day after to re-enter.</li>
</ul>

<h3 class="block-title">The Event Risk Matrix</h3>
<table class="data">
  <thead><tr><th>Event</th><th>Typical Move</th><th>IV Behavior</th><th>Optimal Strategy</th></tr></thead>
  <tbody>
    <tr><td>Earnings (large cap)</td><td class="mono">±3–7%</td><td>Crush 20–40%</td><td>Pre-earnings iron condor; post-crush directional</td></tr>
    <tr><td>Earnings (high-beta)</td><td class="mono">±5–15%</td><td>Crush 30–50%</td><td>Wide iron condor; never hold through</td></tr>
    <tr><td>FOMC</td><td class="mono">±0.5–2%</td><td>Crush 2–4 vol pts</td><td>0DTE iron fly; close pre-announcement</td></tr>
    <tr><td>CPI/NFP</td><td class="mono">±0.5–1.5%</td><td>Crush 1–3 vol pts</td><td>Reduce exposure; no new trades</td></tr>
    <tr><td>FDA approval</td><td class="mono">±20–50%</td><td>Crush 50%+</td><td>Wide iron condor; pre-event straddle</td></tr>
    <tr><td>Geopolitical</td><td class="mono">±2–5% (unpredictable)</td><td>Spike 10–30 vol pts</td><td>Tail hedge; reduce short premium</td></tr>
  </tbody>
</table>

<h3 class="block-title">The Universal Event Rule</h3>
<div class="callout danger">
  <div class="callout-title">⚠ Never Hold Short Premium Through a Binary Event</div>
  <p>Unless you are explicitly trading the event (e.g., pre-earnings iron condor exited the day before), <strong>close all short premium before any binary event for the underlying</strong>. The gap risk is unpredictable; the defined-risk cap doesn't help if the stock gaps through both wings. The math is simple: one event-driven max loss wipes out 15–20 wins. Not worth it.</p>
</div>

<div class="callout pro">
  <div class="callout-title">🏛️ Institutional Insight</div>
  <p>Professional desks maintain an event calendar and systematically reduce exposure 24–48 hours before every binary event for every position. This is not a strategy — it's operational hygiene. Retail traders who hold short premium through earnings "because I think the stock will stay flat" are picking up pennies in front of a steamroller. <strong>The professional's edge isn't predicting the event; it's not being exposed to the event.</strong></p>
</div>

<h3 class="block-title">Course Completion — Your Path Forward</h3>
<p>You've completed 52 lessons covering: foundations, strategies, Greeks (including second-order), volatility surface, dealer positioning, income strategies, spreads, multi-leg structures, tail-risk hedging, what to avoid, risk management, tax, margin, backtesting, 0DTE, case studies, trading plans, psychology, routines, rolls, and event playbooks.</p>

<p><strong>The path forward</strong>:</p>
<ol>
  <li><strong>Weeks 1–4</strong>: Complete the 30-day capstone practice plan (Lesson 36) in paper trading.</li>
  <li><strong>Weeks 5–8</strong>: Draft your written trading plan (Lesson 47). Start a trade journal (Lesson 48).</li>
  <li><strong>Weeks 9–12</strong>: Begin live trading at 25% of target size. Focus on plan adherence, not P&L.</li>
  <li><strong>Month 4–6</strong>: Scale to 50% of target size. First monthly statistical review.</li>
  <li><strong>Month 7–12</strong>: Scale to full size. Quarterly strategy review. Annual plan update.</li>
</ol>

<p><strong>The professional's prayer</strong>: <em>"I will define risk on every position. I will follow my plan. I will journal every trade. I will close threatened positions rather than hoping. I will carry convex hedges through events. I will accept the recurring cost of insurance. I will not be LTCM. I will not be Volmageddon. I will be the trader who compounds slowly, survives crashes, and lets the math do the work."</em></p>
`,
      checklist: [
        'Apply the three earnings playbooks: pre-earnings condor, post-crush directional, post-earnings CSP',
        'Execute the FOMC playbook: close all short premium by 1:55 PM ET on announcement days',
        'Apply the FDA playbook: wide iron condors or pre-event straddles; never hold through binary event',
        'Complete the 30-day capstone, draft your trading plan, and begin live trading at 25% size'
      ]
    }

  ]
}

]; /* end COURSE */

/* ===========================================================================
   2. QUIZ DATA — one quiz per module, embedded at end of last lesson
   =========================================================================== */
const QUIZZES = {
  m0: {
    title: 'Foundations Quiz',
    questions: [
      { q: 'A call option gives the buyer the right to ___ 100 shares at the strike price.', options: ['Buy', 'Sell', 'Borrow', 'Lend'], correct: 0,
        explain: 'A call = right to BUY. A put = right to SELL.' },
      { q: 'What does the OCC novation process accomplish?', options: ['Eliminates commissions', 'Eliminates counterparty risk', 'Eliminates taxes', 'Eliminates bid-ask spreads'], correct: 1,
        explain: 'The OCC becomes buyer to every seller and seller to every buyer, eliminating counterparty risk.' },
      { q: 'An XYZ $50 call trades at $4 when XYZ is at $52. What is the extrinsic value?', options: ['$4', '$2', '$6', '$50'], correct: 1,
        explain: 'Intrinsic = $52 − $50 = $2. Extrinsic = $4 − $2 = $2.' },
      { q: 'When is a short ITM call most likely to be assigned early?', options: ['The day after ex-dividend', 'The day before ex-dividend', 'On expiration day', 'Never — assignment is random'], correct: 1,
        explain: 'Call holders exercise the day before ex-dividend to capture the dividend if it exceeds remaining time value.' }
    ]
  },
  m1: {
    title: 'Four Basic Strategies Quiz',
    questions: [
      { q: 'What is the max loss of a naked short call?', options: ['Premium received', 'Strike price', 'Theoretically unlimited', 'Account balance'], correct: 2,
        explain: 'Uncapped — the stock can rise without limit.' },
      { q: 'A long call has which combination of Greeks?', options: ['+Δ, +Γ, +Θ, +ν', '+Δ, +Γ, −Θ, +ν', '−Δ, +Γ, −Θ, +ν', '+Δ, −Γ, +Θ, −ν'], correct: 1,
        explain: 'Long call: positive Delta, positive Gamma, negative Theta, positive Vega.' },
      { q: 'You sell a $25 put for $1.05. What is your breakeven?', options: ['$25', '$26.05', '$23.95', '$1.05'], correct: 2,
        explain: 'Breakeven = strike − premium = $25 − $1.05 = $23.95.' },
      { q: 'Which strategy benefits from time decay (positive Theta)?', options: ['Long call', 'Long put', 'Short put', 'Long straddle'], correct: 2,
        explain: 'Short options earn Theta; long options pay Theta.' }
    ]
  },
  m2: {
    title: 'The Greeks Deep Dive Quiz',
    questions: [
      { q: 'You own an ATM call with Delta 0.50 and Gamma 0.05. Stock rises $2. New Delta?', options: ['0.55', '0.60', '0.50', '0.70'], correct: 1,
        explain: 'New Delta = 0.50 + (0.05 × 2) = 0.60.' },
      { q: 'You buy a call before earnings. Stock rises 5%, IV crushes from 50% to 25%. You lose money. Which Greek caused this?', options: ['Delta', 'Theta', 'Vega', 'Gamma'], correct: 2,
        explain: 'IV crush is a Vega event — long options lose value when IV falls.' },
      { q: 'Which position benefits from time passing (positive Theta)?', options: ['Long call', 'Long straddle', 'Short iron condor', 'Long put'], correct: 2,
        explain: 'Short premium structures (iron condor) have positive Theta.' },
      { q: 'Which second-order Greek explains why dealer hedging amplifies crashes?', options: ['Rho', 'Theta', 'Volga', 'Vanna'], correct: 3,
        explain: 'Vanna — Delta changes as IV changes, forcing dealers to re-hedge in feedback loops.' }
    ]
  },
  m3: {
    title: 'Income Strategies Quiz',
    questions: [
      { q: 'A covered call caps your:', options: ['Downside risk', 'Upside potential', 'Premium income', 'Voting rights'], correct: 1,
        explain: 'The short call caps your upside at strike + premium received.' },
      { q: 'The Wheel strategy combines:', options: ['Long calls and short puts', 'Cash-secured puts and covered calls', 'Iron condors and butterflies', 'Calendar spreads'], correct: 1,
        explain: 'The Wheel cycles between CSPs (waiting to buy) and covered calls (waiting to sell).' },
      { q: 'Why is a cash-secured put considered safer than a naked put?', options: ['Lower premiums required', 'Cash is set aside to cover assignment', 'No assignment risk', 'Higher IV requirement'], correct: 1,
        explain: 'Cash-secured = cash set aside = no margin call risk if assigned.' },
      { q: 'By put-call parity, a covered call is economically equivalent to:', options: ['A long straddle', 'A short put (same strike)', 'A calendar spread', 'An iron condor'], correct: 1,
        explain: 'Long stock + short call = short put (synthetic), per put-call parity.' }
    ]
  },
  m4: {
    title: 'Spreads Quiz',
    questions: [
      { q: 'A bull call spread has which net Greeks profile?', options: ['+Δ, high +ν, high −Θ', '+Δ, low ν, low Θ', '−Δ, high +ν', '~0 Δ, high +ν'], correct: 1,
        explain: 'Short leg offsets Vega and Theta of long leg, leaving mostly directional Delta.' },
      { q: 'You sell a $50/$45 bull put spread for $0.70 credit. Max loss?', options: ['$70', '$430', '$500', '$570'], correct: 1,
        explain: 'Max loss = spread width − credit = $5 − $0.70 = $4.30 × 100 = $430.' },
      { q: 'Calendar spreads are best in which IV environment?', options: ['High IV', 'Low IV', 'Extreme IV', 'IV doesn\'t matter'], correct: 1,
        explain: 'Low IV = cheap premium, but calendar is long back-month Vega — benefits if IV rises.' },
      { q: 'A diagonal spread is also called the:', options: ['Iron condor', 'Poor man\'s covered call', 'Straddle', 'Collar'], correct: 1,
        explain: 'Long ITM LEAPS + short OTM monthly call = substitute for owning stock + covered call.' }
    ]
  },
  m5: {
    title: 'Advanced Multi-Leg Quiz',
    questions: [
      { q: 'A long straddle consists of:', options: ['Long call + long put same strike', 'Short call + short put same strike', 'Long call + short put', 'Bull spread + bear spread'], correct: 0,
        explain: 'Long straddle = ATM call + ATM put, same expiration. Profits from big moves either direction.' },
      { q: 'Why is a naked short straddle forbidden in professional practice?', options: ['Commissions too high', 'Uncapped risk in both directions', 'Liquidity is too low', 'OCC forbids it'], correct: 1,
        explain: 'Uncapped risk in both directions — convert to iron butterfly to define risk.' },
      { q: 'Iron condor short strikes at 16-Delta correspond to what statistical concept?', options: ['1 standard deviation', '2 standard deviations', '50% probability', '95% confidence'], correct: 0,
        explain: '16-Delta ≈ 1 standard deviation — 68% probability stock stays within range.' },
      { q: 'A collar finances the protective put by:', options: ['Selling shares', 'Selling an OTM call', 'Buying more puts', 'Selling a VIX call'], correct: 1,
        explain: 'Sell OTM call — premium received offsets put premium paid.' }
    ]
  },
  m6: {
    title: 'Tail-Risk Hedging Quiz',
    questions: [
      { q: 'Protective puts beat stop-loss orders because:', options: ['They cost less', 'They survive overnight gaps', 'They have higher ROI', 'They pay dividends'], correct: 1,
        explain: 'Stop orders fill at next available price after a gap; puts guarantee the strike price.' },
      { q: 'SPX index options are which exercise style?', options: ['American, physical', 'European, cash-settled', 'Bermudan, physical', 'American, cash-settled'], correct: 1,
        explain: 'SPX = European exercise, cash settlement. No early assignment risk.' },
      { q: 'A 1×2 put ratio spread has which tail behavior?', options: ['Full tail protection', 'Capped protection, then becomes unhedged below K2', 'No protection', 'Uncapped protection'], correct: 1,
        explain: 'Below the short puts strike, the position becomes net short puts — unhedged tail.' },
      { q: 'The Universa approach allocates what % annually to far-OTM puts?', options: ['0.1%', '1–2%', '5%', '10%'], correct: 1,
        explain: '1–2% annual cost in exchange for convex tail protection that pays 50–100%+ in crashes.' }
    ]
  },
  m7: {
    title: 'What to Avoid Quiz',
    questions: [
      { q: 'Which trade is FORBIDDEN by professional risk rules?', options: ['Cash-secured put', 'Covered call', 'Naked short call', 'Iron condor'], correct: 2,
        explain: 'Naked short call = uncapped risk. Always use bear call spread instead.' },
      { q: 'Why does buying options into earnings typically lose money?', options: ['Commissions spike', 'IV crush post-earnings exceeds directional gain', 'Liquidity dries up', 'Earnings are illegal to trade'], correct: 1,
        explain: 'IV crush: implied volatility collapses 20–50% post-announcement.' },
      { q: 'After a losing trade, the disciplined response is to:', options: ['Double position size', 'Reduce size 50% and recompose', 'Stop trading forever', 'Switch to 0DTE'], correct: 1,
        explain: 'Revenge trading (doubling down) is the pattern that destroys accounts.' },
      { q: 'The single most effective rule to prevent account blow-ups is:', options: ['Daily loss limit', 'Higher leverage', 'Faster execution', 'More strategies'], correct: 0,
        explain: 'Daily loss limit auto-stops trading after a defined drawdown — prevents cascade losses.' }
    ]
  },
  m8: {
    title: 'Risk Management Quiz',
    questions: [
      { q: 'Kelly Criterion sizing for options is typically applied at what fraction?', options: ['Full Kelly', 'Half Kelly', 'Quarter Kelly', 'Double Kelly'], correct: 2,
        explain: 'Quarter Kelly — sacrifices some compounding for dramatically reduced drawdowns.' },
      { q: 'Iron condor recommended max risk per trade (as % of account):', options: ['0.5%', '2–3%', '10%', '25%'], correct: 1,
        explain: '2–3% — negative skew means one loss wipes many wins; sizing is non-negotiable.' },
      { q: 'The professional exit for a credit spread at 50% of credit is:', options: ['Hold to expiration for full premium', 'Take profit', 'Roll down', 'Add size'], correct: 1,
        explain: '50% profit-take — institutional standard. Last 50% has worse risk/reward.' },
      { q: 'Which strategy ranks HIGHEST on risk-adjusted return?', options: ['Naked short call', '0DTE long call', 'Cash-secured put', 'Long straddle'], correct: 2,
        explain: 'CSP: defined risk, positive Theta, negative Vega, structural VRP edge, 70–80% POP.' }
    ]
  },
  m9: {
    title: 'Platforms Quiz',
    questions: [
      { q: 'Webull\'s primary advantage for options learners is:', options: ['Lowest commissions', 'Built-in Greeks and P&L diagrams, free', 'Best API access', 'Multi-leg ratio spread support'], correct: 1,
        explain: 'Webull shows real-time Greeks and P&L diagrams without subscription — ideal for learning.' },
      { q: 'IBKR TWS Risk Navigator provides:', options: ['Real-time portfolio Greeks and what-if stress tests', 'Commission-free trading', 'Mobile-first UI', 'Free real-time OPRA data'], correct: 0,
        explain: 'Portfolio-level Greeks, what-if scenarios, historical stress tests — institutional-grade.' },
      { q: 'Professional premium sellers enter at what DTE?', options: ['1 DTE (0DTE)', '7 DTE', '30–45 DTE', '180+ DTE (LEAPS)'], correct: 2,
        explain: '30–45 DTE captures accelerated Theta curve while avoiding Gamma explosion of final weeks.' },
      { q: 'The 21 DTE exit rule exists because:', options: ['Commissions reset', 'Gamma risk explodes near expiration', 'OCC closes positions automatically', 'Brokers charge higher fees'], correct: 1,
        explain: 'Gamma accelerates dramatically in final 3 weeks — exit before it dominates Theta.' }
    ]
  },
  m10: {
    title: 'Practitioner Essentials Quiz',
    questions: [
      { q: 'Put-call parity states that:', options: ['Calls and puts are interchangeable', 'C − P = S − PV(K) — long call + short put = long stock + short bond', 'Calls always cost more than puts', 'Put prices are derived from stock prices only'], correct: 1,
        explain: 'The no-arbitrage relationship: long call + short put (same strike/exp) = long stock + PV(K) in cash.' },
      { q: 'Which volatility shape do equity options typically exhibit?', options: ['Smile (symmetric)', 'Smirk — higher IV for OTM puts than OTM calls', 'Reverse skew', 'Flat (constant IV across strikes)'], correct: 1,
        explain: 'Equity puts trade at higher IV than calls due to crash protection demand and dealer hedging.' },
      { q: 'When dealer gamma exposure (GEX) is positive:', options: ['Volatility amplifies (trending)', 'Volatility is suppressed (mean-reversion)', 'Markets always crash', 'No effect on intraday vol'], correct: 1,
        explain: 'Positive dealer gamma = dealers buy dips and sell rips = mean-reversion, low realized vol.' },
      { q: 'Which options receive Section 1256 tax treatment (60/40)?', options: ['AAPL equity options', 'SPY ETF options', 'SPX index options', 'Individual stock LEAPS'], correct: 2,
        explain: 'Broad-based index options (SPX, NDX, RUT) get 60/40 treatment; ETFs (SPY) and equities do not.' },
      { q: 'Portfolio Margin requires what minimum account equity?', options: ['$2,000', '$25,000', '$50,000', '$110,000'], correct: 3,
        explain: 'PM requires $110K minimum (was $100K). Below this, account reverts to Reg T rules.' },
      { q: 'Beta-weighting portfolio Delta means:', options: ['Selling beta exposure', 'Converting all position Deltas to a single reference (e.g., SPY shares)', 'Eliminating directional risk', 'Doubling position size'], correct: 1,
        explain: 'Beta-weighting converts Deltas across underlyings to SPY-equivalent shares for unified risk view.' },
      { q: 'The August 2024 Yen carry unwind taught:', options: ['VIX never spikes more than 50%', 'Macro regime change can produce 3+ sigma moves in one session', '0DTE is risk-free', 'Equity options are exempt from tax'], correct: 1,
        explain: 'VIX spiked from 16 to 65 (+306%) in one day on the BoJ rate hike — a modern Volmageddon.' },
      { q: 'LTCM (1998) failed primarily because:', options: ['They traded SPX only', 'They combined short OTM puts with 25:1 leverage and correlation assumptions', 'They ignored Theta', 'They used European options'], correct: 1,
        explain: 'Short OTM puts + 25:1 leverage + correlation breakdown in Russia default = catastrophic loss.' }
    ]
  },
  m11: {
    title: 'Plan & Execution Quiz',
    questions: [
      { q: 'The single most effective defense against emotional decision-making is:', options: ['More technical analysis', 'A written trading plan with pre-committed rules', 'Larger position sizes', 'Faster execution software'], correct: 1,
        explain: 'Pre-committing rules before emotions arise removes the emotional component from exit decisions.' },
      { q: 'The daily loss limit rule is:', options: ['Optional — depends on mood', 'Non-negotiable — stop trading when hit, no exceptions', 'Only for beginners', 'Flexible based on recent win rate'], correct: 1,
        explain: 'The daily loss limit is the single rule that prevents revenge-trading cascades. Non-negotiable.' },
      { q: 'After a losing trade, the disciplined response is to:', options: ['Double position size to recover', 'Reduce size by 50% and recompose for 24 hours', 'Stop trading permanently', 'Switch to 0DTE for quick recovery'], correct: 1,
        explain: 'Revenge trading (doubling down) destroys accounts. Reduce size 50% after any loss.' },
      { q: 'How many trades should you collect before judging a strategy?', options: ['5–10 trades', '20 trades', '100+ trades', '1 year regardless of trade count'], correct: 2,
        explain: 'Statistical significance requires sample size. With 100+ trades, statistics speak.' },
      { q: 'When should you roll a losing position?', options: ['Always — never realize a loss', 'Only if the thesis is intact and the roll improves EV', 'Only when the stock moves against you', 'Never — rolling is always bad'], correct: 1,
        explain: 'Rolling to avoid a loss is the Martingale trap. Roll only if thesis is intact and EV improves.' },
      { q: 'On FOMC announcement days, you should:', options: ['Increase short premium for the IV crush', 'Close all short premium by 1:55 PM ET', 'Buy 0DTE OTM calls for the move', 'Do nothing — FOMC doesn\'t affect options'], correct: 1,
        explain: 'Never hold short premium through the 2:00 PM announcement. Close by 1:55 PM ET.' },
      { q: 'The pre-market routine should take approximately:', options: ['5 minutes', '15 minutes', '30–45 minutes', '2 hours'], correct: 2,
        explain: '30–45 minutes covers macro, events, earnings, GEX, open positions, new trade planning, and mental prep.' },
      { q: 'Plan adherence target for professional traders:', options: ['50%', '75%', '90%+', '100% is unrealistic'], correct: 2,
        explain: 'Plan adherence below 90% means the problem is discipline, not strategy. Target 95%+.' }
    ]
  }
};


/* ===========================================================================
   3. APP STATE & UTILITIES
   =========================================================================== */
const STATE = {
  view: 'lessons',       // 'lessons' | 'tools' | 'simulator'
  currentLessonId: 'L01',
  expandedModules: new Set(['m0']),
  completed: new Set(),
  sim: {
    cash: 100000,
    positions: [],
    underlying: 'SPY',
    price: 500,
    day: 1,
    history: []
  }
};

function $(sel) { return document.querySelector(sel); }
function $$(sel) { return Array.from(document.querySelectorAll(sel)); }
function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(window._toastT);
  window._toastT = setTimeout(() => t.classList.remove('show'), 2500);
}
function fmt(n, d=2) {
  if (typeof n !== 'number' || !isFinite(n)) return '—';
  return n.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
}
function fmt$(n) { return '$' + fmt(Math.abs(n), 2).replace('-', ''); }

/* ===========================================================================
   4. THEME
   =========================================================================== */
function initTheme() {
  const saved = localStorage.getItem('opt-theme') || 'light';
  document.documentElement.setAttribute('data-theme', saved);
  $('#themeIcon').textContent = saved === 'dark' ? '☀️' : '🌙';
  $('#themeToggle').addEventListener('click', () => {
    const cur = document.documentElement.getAttribute('data-theme');
    const next = cur === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('opt-theme', next);
    $('#themeIcon').textContent = next === 'dark' ? '☀️' : '🌙';
  });
}

/* ===========================================================================
   5. PROGRESS TRACKING
   =========================================================================== */
function loadProgress() {
  try {
    const data = JSON.parse(localStorage.getItem('opt-progress') || '{}');
    STATE.completed = new Set(data.completed || []);
    STATE.currentLessonId = data.currentLessonId || 'L01';
    STATE.expandedModules = new Set(data.expanded || ['m0']);
  } catch (e) { /* fresh */ }
}
function saveProgress() {
  localStorage.setItem('opt-progress', JSON.stringify({
    completed: Array.from(STATE.completed),
    currentLessonId: STATE.currentLessonId,
    expanded: Array.from(STATE.expandedModules)
  }));
  updateProgressUI();
}
function totalLessonCount() {
  return COURSE.reduce((n, m) => n + m.lessons.length, 0);
}
function updateProgressUI() {
  const total = totalLessonCount();
  const done = STATE.completed.size;
  const pct = Math.round((done / total) * 100);
  $('#progressText').textContent = pct + '% complete';
  $('#progressPct').textContent = pct;
  // Ring: circumference = 2 * pi * r = 2 * pi * 13 ≈ 81.68
  const circumference = 81.68;
  const offset = circumference - (pct / 100) * circumference;
  $('#progressRing').setAttribute('stroke-dashoffset', offset);
}
function toggleLessonComplete(lessonId) {
  if (STATE.completed.has(lessonId)) STATE.completed.delete(lessonId);
  else STATE.completed.add(lessonId);
  saveProgress();
  renderSidebar();
}
function isLessonComplete(lessonId) { return STATE.completed.has(lessonId); }

/* ===========================================================================
   6. SIDEBAR — module tree
   =========================================================================== */
function renderSidebar() {
  const tree = $('#moduleTree');
  tree.innerHTML = '';
  COURSE.forEach((mod, mi) => {
    const expanded = STATE.expandedModules.has(mod.id);
    const block = document.createElement('div');
    block.className = 'module-block' + (expanded ? ' expanded' : '');
    block.innerHTML = `
      <div class="module-header" data-module="${mod.id}">
        <span class="module-num">${mi}</span>
        <span class="module-name">${mod.title}</span>
        <span class="module-toggle">▶</span>
      </div>
      <div class="lesson-list"></div>
    `;
    const list = block.querySelector('.lesson-list');
    mod.lessons.forEach((les, li) => {
      const a = document.createElement('a');
      a.className = 'lesson-link' +
        (STATE.currentLessonId === les.id ? ' active' : '') +
        (isLessonComplete(les.id) ? ' completed' : '');
      a.innerHTML = `
        <span class="lesson-check"></span>
        <span class="lesson-num">${les.id}</span>
        <span class="lesson-title">${les.title}</span>
      `;
      a.addEventListener('click', (e) => {
        e.preventDefault();
        STATE.currentLessonId = les.id;
        if (!STATE.expandedModules.has(mod.id)) STATE.expandedModules.add(mod.id);
        saveProgress();
        renderSidebar();
        renderLesson();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
      list.appendChild(a);
    });
    block.querySelector('.module-header').addEventListener('click', () => {
      if (STATE.expandedModules.has(mod.id)) STATE.expandedModules.delete(mod.id);
      else STATE.expandedModules.add(mod.id);
      saveProgress();
      renderSidebar();
    });
    tree.appendChild(block);
  });
}

/* ===========================================================================
   7. LESSON RENDERING
   =========================================================================== */
function findLesson(id) {
  for (const mod of COURSE) {
    const les = mod.lessons.find(l => l.id === id);
    if (les) return { mod, les };
  }
  return null;
}
function lessonGlobalIndex(id) {
  let i = 0;
  for (const mod of COURSE) {
    for (const les of mod.lessons) {
      if (les.id === id) return i;
      i++;
    }
  }
  return 0;
}
function lessonNavId(id, dir) {
  const flat = [];
  COURSE.forEach(m => m.lessons.forEach(l => flat.push(l.id)));
  const i = flat.indexOf(id);
  if (i === -1) return null;
  const ni = i + dir;
  if (ni < 0 || ni >= flat.length) return null;
  return flat[ni];
}
function renderLesson() {
  const found = findLesson(STATE.currentLessonId);
  if (!found) { $('#mainContent').innerHTML = '<p>Lesson not found.</p>'; return; }
  const { mod, les } = found;
  const idx = lessonGlobalIndex(les.id);
  const total = totalLessonCount();
  const prevId = lessonNavId(les.id, -1);
  const nextId = lessonNavId(les.id, 1);
  const isLastInModule = mod.lessons[mod.lessons.length - 1].id === les.id;
  const quiz = QUIZZES[mod.id];

  const html = `
    <div class="reading-progress"><div class="reading-progress-fill"></div></div>
    <div class="breadcrumb">
      <span>${mod.title}</span>
      <span class="breadcrumb-sep">/</span>
      <span>Lesson ${idx + 1} of ${total}</span>
    </div>
    <div class="lesson-header">
      <span class="lesson-tag tag-${les.tag}">${les.tag}</span>
      <h1 class="lesson-title">${les.title}</h1>
      <p class="lesson-subtitle">${les.subtitle}</p>
    </div>
    <div class="lesson-body">${les.body}</div>
    ${les.checklist && les.checklist.length ? renderChecklist(les) : ''}
    ${isLastInModule && quiz ? renderQuiz(mod.id, quiz) : ''}
    <div class="lesson-nav">
      ${prevId ? `<a class="btn btn-secondary btn-nav" data-nav="${prevId}"><span class="nav-label">← Previous</span><span class="nav-title">${findLesson(prevId).les.title}</span></a>` : '<div></div>'}
      <button class="btn ${isLessonComplete(les.id) ? 'btn-accent' : 'btn-primary'}" id="completeBtn">
        ${isLessonComplete(les.id) ? '✓ Completed' : 'Mark complete'}
      </button>
      ${nextId ? `<a class="btn btn-primary btn-nav next" data-nav="${nextId}"><span class="nav-label">Next →</span><span class="nav-title">${findLesson(nextId).les.title}</span></a>` : '<div></div>'}
    </div>
  `;
  $('#mainContent').innerHTML = html;

  // Wire interactions
  $$('#mainContent [data-nav]').forEach(el => {
    el.addEventListener('click', () => {
      STATE.currentLessonId = el.dataset.nav;
      saveProgress();
      renderSidebar();
      renderLesson();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });
  $('#completeBtn').addEventListener('click', () => {
    toggleLessonComplete(les.id);
    renderLesson();
    toast(isLessonComplete(les.id) ? '✓ Lesson marked complete' : '✓ Marked as incomplete');
  });
  // Checklist interactions
  $$('#mainContent .checklist li').forEach(li => {
    li.addEventListener('click', (e) => {
      if (e.target.tagName === 'INPUT') {
        li.classList.toggle('checked', e.target.checked);
      } else {
        const cb = li.querySelector('input');
        cb.checked = !cb.checked;
        li.classList.toggle('checked', cb.checked);
      }
    });
  });
  // Quiz grading
  $$('#mainContent .quiz').forEach(qsec => {
    const btn = qsec.querySelector('.grade-btn');
    if (btn) btn.addEventListener('click', () => gradeQuiz(qsec));
    const rbtn = qsec.querySelector('.reset-btn');
    if (rbtn) rbtn.addEventListener('click', () => resetQuiz(qsec));
  });
}

function renderChecklist(les) {
  return `
    <div class="card">
      <div class="card-title">✓ Lesson Checklist</div>
      <ul class="checklist">
        ${les.checklist.map((c, i) => `
          <li><input type="checkbox" id="cl-${les.id}-${i}"><label for="cl-${les.id}-${i}">${c}</label></li>
        `).join('')}
      </ul>
    </div>
  `;
}

/* ===========================================================================
   8. QUIZ RENDERING & GRADING
   =========================================================================== */
function renderQuiz(modId, quiz) {
  return `
    <div class="quiz" data-quiz="${modId}">
      <div class="quiz-header">
        <span class="quiz-title">📝 ${quiz.title}</span>
        <span class="text-muted text-xs">Pass with ≥ 75%</span>
      </div>
      ${quiz.questions.map((q, qi) => `
        <div class="quiz-question" data-correct="${q.correct}">
          <div class="quiz-q-text">Q${qi+1}. ${q.q}</div>
          <div class="quiz-options">
            ${q.options.map((o, oi) => `
              <label class="quiz-option">
                <input type="radio" name="q-${modId}-${qi}" value="${oi}">
                <span>${o}</span>
              </label>
            `).join('')}
          </div>
          <div class="quiz-feedback"></div>
        </div>
      `).join('')}
      <div class="quiz-actions">
        <button class="btn btn-primary grade-btn">Submit answers</button>
        <button class="btn btn-secondary reset-btn">Reset</button>
      </div>
      <div class="quiz-score"></div>
    </div>
  `;
}
function gradeQuiz(qsec) {
  const questions = qsec.querySelectorAll('.quiz-question');
  let correct = 0;
  questions.forEach(q => {
    const correctIdx = parseInt(q.dataset.correct);
    const selected = q.querySelector('input[type="radio"]:checked');
    const feedback = q.querySelector('.quiz-feedback');
    q.querySelectorAll('.quiz-option').forEach(opt => opt.classList.remove('correct', 'incorrect'));
    if (!selected) {
      feedback.textContent = '⚠ Please select an answer.';
      feedback.className = 'quiz-feedback incorrect show';
      return;
    }
    const selIdx = parseInt(selected.value);
    if (selIdx === correctIdx) {
      correct++;
      selected.closest('.quiz-option').classList.add('correct');
      feedback.textContent = '✓ Correct. ' + (q.closest('.quiz').querySelector('.quiz-question') ? '' : '');
      const qData = QUIZZES[qsec.dataset.quiz].questions[Array.from(questions).indexOf(q)];
      feedback.textContent = '✓ Correct! ' + (qData.explain || '');
      feedback.className = 'quiz-feedback correct show';
    } else {
      selected.closest('.quiz-option').classList.add('incorrect');
      q.querySelectorAll('.quiz-option').forEach((opt, oi) => {
        if (oi === correctIdx) opt.classList.add('correct');
      });
      const qData = QUIZZES[qsec.dataset.quiz].questions[Array.from(questions).indexOf(q)];
      feedback.textContent = '✗ Incorrect. ' + (qData.explain || '');
      feedback.className = 'quiz-feedback incorrect show';
    }
  });
  const pct = Math.round((correct / questions.length) * 100);
  const passed = pct >= 75;
  const scoreEl = qsec.querySelector('.quiz-score');
  scoreEl.textContent = `Score: ${correct}/${questions.length} (${pct}%) — ${passed ? '✓ PASSED' : '✗ Review and retry'}`;
  scoreEl.className = 'quiz-score show ' + (passed ? 'pass' : 'fail');
  toast(passed ? '🎉 Quiz passed!' : '📚 Review and try again');
}
function resetQuiz(qsec) {
  qsec.querySelectorAll('input[type="radio"]').forEach(r => r.checked = false);
  qsec.querySelectorAll('.quiz-option').forEach(o => o.classList.remove('correct', 'incorrect'));
  qsec.querySelectorAll('.quiz-feedback').forEach(f => f.className = 'quiz-feedback');
  qsec.querySelector('.quiz-score').className = 'quiz-score';
}

/* ===========================================================================
   9. TABS — switch between Lessons / Tools / Simulator
   =========================================================================== */
function initTabs() {
  $$('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      $$('.tab-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      STATE.view = btn.dataset.view;
      const sidebar = $('#sidebar');
      if (STATE.view === 'lessons') {
        sidebar.classList.add('visible');
        renderLesson();
      } else {
        sidebar.classList.remove('visible');
        if (STATE.view === 'tools') renderTools();
        else if (STATE.view === 'simulator') renderSimulator();
      }
    });
  });
}

/* ===========================================================================
   10. TOOLS VIEW — landing + panels
   =========================================================================== */
function renderTools() {
  $('#mainContent').innerHTML = `
    <div class="lesson-header">
      <span class="lesson-tag tag-foundations">tools</span>
      <h1 class="lesson-title">Interactive Tools</h1>
      <p class="lesson-subtitle">Six professional-grade utilities for analyzing options trades</p>
    </div>
    <div class="tools-grid">
      <a class="tool-card" data-tool="calc">
        <div class="tool-icon calc">🧮</div>
        <div class="tool-title">Risk Calculator</div>
        <div class="tool-desc">Position sizing, max loss, breakeven, R/R ratio based on account size and risk %.</div>
      </a>
      <a class="tool-card" data-tool="matrix">
        <div class="tool-icon matrix">🧠</div>
        <div class="tool-title">Decision Matrix</div>
        <div class="tool-desc">Bias × IV environment → recommended strategy with rationale.</div>
      </a>
      <a class="tool-card" data-tool="pnl">
        <div class="tool-icon pnl">📈</div>
        <div class="tool-title">P&L Diagram Builder</div>
        <div class="tool-desc">Canvas payoff diagrams for any strategy — long call, spreads, condors, more.</div>
      </a>
      <a class="tool-card" data-tool="greeks">
        <div class="tool-icon greeks">Σ</div>
        <div class="tool-title">Greeks Visualizer</div>
        <div class="tool-desc">Interactive sliders for stock price, time, IV — see Greeks update in real time.</div>
      </a>
      <a class="tool-card" data-tool="simulator">
        <div class="tool-icon calc">🎯</div>
        <div class="tool-title">Trading Simulator</div>
        <div class="tool-desc">$100K paper account, mock option chain, multi-leg trades, daily P&L evolution.</div>
      </a>
      <a class="tool-card" data-tool="lessons">
        <div class="tool-icon pnl">📚</div>
        <div class="tool-title">Back to Lessons</div>
        <div class="tool-desc">Return to the course outline and continue your learning path.</div>
      </a>
    </div>
    <div id="toolPanel"></div>
  `;
  $$('#mainContent [data-tool]').forEach(card => {
    card.addEventListener('click', (e) => {
      e.preventDefault();
      const tool = card.dataset.tool;
      if (tool === 'simulator') {
        $$('.tab-btn').forEach(b => b.classList.toggle('active', b.dataset.view === 'simulator'));
        STATE.view = 'simulator';
        $('#sidebar').classList.remove('visible');
        renderSimulator();
      } else if (tool === 'lessons') {
        $$('.tab-btn').forEach(b => b.classList.toggle('active', b.dataset.view === 'lessons'));
        STATE.view = 'lessons';
        $('#sidebar').classList.add('visible');
        renderLesson();
      } else {
        openTool(tool);
      }
    });
  });
}
function openTool(tool) {
  const panel = $('#toolPanel');
  if (tool === 'calc') panel.innerHTML = riskCalcHTML();
  else if (tool === 'matrix') panel.innerHTML = decisionMatrixHTML();
  else if (tool === 'pnl') panel.innerHTML = pnlBuilderHTML();
  else if (tool === 'greeks') panel.innerHTML = greeksVizHTML();
  // Wire interactions
  if (tool === 'calc') wireRiskCalc();
  if (tool === 'matrix') wireDecisionMatrix();
  if (tool === 'pnl') wirePnlBuilder();
  if (tool === 'greeks') wireGreeksViz();
  panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/* ===========================================================================
   11. RISK CALCULATOR
   =========================================================================== */
function riskCalcHTML() {
  return `
    <div class="tool-panel">
      <div class="tool-panel-header">
        <div class="tool-panel-icon" style="background: var(--primary-light); color: var(--primary);">🧮</div>
        <div class="tool-panel-title">Position Risk Calculator</div>
      </div>
      <p class="lead">Size your trades by risk, not premium. Enter your account size, risk %, and trade parameters to compute max loss, breakeven, and risk/reward.</p>
      <div class="form-grid">
        <div class="form-field"><label>Account size ($)</label><input type="number" id="rc-acct" value="100000" step="1000"></div>
        <div class="form-field"><label>Risk per trade (%)</label><input type="number" id="rc-risk" value="2" step="0.1" min="0.1" max="20"></div>
        <div class="form-field"><label>Strategy type</label><select id="rc-strat">
          <option value="long">Long option (debit)</option>
          <option value="credit">Credit spread</option>
          <option value="csp">Cash-secured put</option>
          <option value="condor">Iron condor</option>
        </select></div>
        <div class="form-field"><label>Premium per contract ($)</label><input type="number" id="rc-prem" value="2.50" step="0.05"></div>
        <div class="form-field"><label>Spread width (for spreads, $)</label><input type="number" id="rc-width" value="5" step="1"></div>
        <div class="form-field"><label>Contracts</label><input type="number" id="rc-qty" value="1" min="1" step="1"></div>
      </div>
      <div class="calc-result" id="rc-result"></div>
    </div>
  `;
}
function wireRiskCalc() {
  ['rc-acct','rc-risk','rc-strat','rc-prem','rc-width','rc-qty'].forEach(id => {
    $('#' + id).addEventListener('input', updateRiskCalc);
  });
  updateRiskCalc();
}
function updateRiskCalc() {
  const acct = parseFloat($('#rc-acct').value) || 0;
  const riskPct = parseFloat($('#rc-risk').value) || 0;
  const strat = $('#rc-strat').value;
  const prem = parseFloat($('#rc-prem').value) || 0;
  const width = parseFloat($('#rc-width').value) || 0;
  const qty = parseInt($('#rc-qty').value) || 1;
  const riskBudget = acct * (riskPct / 100);
  const totalPrem = prem * 100 * qty;

  let maxLoss, maxGain, breakeven, rr;
  if (strat === 'long') {
    maxLoss = totalPrem;
    maxGain = Infinity;
    breakeven = 'strike + premium';
    rr = 'Variable';
  } else if (strat === 'credit') {
    const creditPerContract = prem * 100;
    const credit = creditPerContract * qty;
    const maxLossPerContract = width * 100 - creditPerContract;
    maxLoss = maxLossPerContract * qty;
    maxGain = credit;
    breakeven = 'short strike ± credit';
    rr = (maxGain > 0 && maxLoss > 0) ? (maxGain / maxLoss).toFixed(2) + ':1' : '—';
  } else if (strat === 'csp') {
    const credit = prem * 100 * qty;
    maxLoss = (width * 100 * qty) - credit;  // width = strike here
    maxGain = credit;
    breakeven = 'strike − premium';
    rr = (maxGain > 0 && maxLoss > 0) ? (maxGain / maxLoss).toFixed(2) + ':1' : '—';
  } else if (strat === 'condor') {
    const credit = prem * 100 * qty;
    maxLoss = (width * 100 * qty) - credit;
    maxGain = credit;
    breakeven = 'short strikes ± credit';
    rr = (maxGain > 0 && maxLoss > 0) ? (maxGain / maxLoss).toFixed(2) + ':1' : '—';
  }
  const fits = maxLoss <= riskBudget;
  const recommendedQty = maxLoss > 0 ? Math.floor(riskBudget / (maxLoss / qty)) : qty;
  $('#rc-result').innerHTML = `
    <div class="calc-result-row">
      <span class="calc-result-label">Risk budget (${riskPct}% of account)</span>
      <span class="calc-result-value">$${fmt(riskBudget, 0)}</span>
    </div>
    <div class="calc-result-row">
      <span class="calc-result-label">Total premium ${strat === 'long' ? 'paid' : 'received'}</span>
      <span class="calc-result-value">$${fmt(totalPrem, 0)}</span>
    </div>
    <div class="calc-result-row">
      <span class="calc-result-label">Max loss</span>
      <span class="calc-result-value ${maxLoss > riskBudget ? 'neg' : ''}">$${fmt(maxLoss, 0)}</span>
    </div>
    <div class="calc-result-row">
      <span class="calc-result-label">Max gain</span>
      <span class="calc-result-value">${maxGain === Infinity ? '∞' : '$' + fmt(maxGain, 0)}</span>
    </div>
    <div class="calc-result-row">
      <span class="calc-result-label">Risk / reward</span>
      <span class="calc-result-value">${rr}</span>
    </div>
    <div class="calc-result-row">
      <span class="calc-result-label">Breakeven</span>
      <span class="calc-result-value" style="font-size: 14px;">${breakeven}</span>
    </div>
    <div class="calc-result-row" style="border-top: 2px solid rgba(255,255,255,0.3); margin-top: 8px; padding-top: 12px;">
      <span class="calc-result-label">Position fits risk budget?</span>
      <span class="calc-result-value">${fits ? '✓ Yes' : '✗ No — reduce size'}</span>
    </div>
    ${!fits ? `<div class="calc-result-row"><span class="calc-result-label">Recommended contracts</span><span class="calc-result-value">${recommendedQty}</span></div>` : ''}
  `;
}

/* ===========================================================================
   12. DECISION MATRIX
   =========================================================================== */
function decisionMatrixHTML() {
  return `
    <div class="tool-panel">
      <div class="tool-panel-header">
        <div class="tool-panel-icon" style="background: var(--purple-light); color: var(--purple);">🧠</div>
        <div class="tool-panel-title">Strategy Decision Matrix</div>
      </div>
      <p class="lead">Select your market bias and IV environment to see the institutional recommended strategy with rationale.</p>
      <div class="form-grid">
        <div class="form-field"><label>Market bias</label><select id="dm-bias">
          <option value="bullish">Bullish (expect price up)</option>
          <option value="bearish">Bearish (expect price down)</option>
          <option value="neutral">Neutral (expect sideways)</option>
          <option value="volatile">Volatile (expect big move, direction unknown)</option>
        </select></div>
        <div class="form-field"><label>IV environment</label><select id="dm-iv">
          <option value="low">Low IV Rank (&lt; 30) — options cheap</option>
          <option value="moderate">Moderate IV (30–50)</option>
          <option value="high">High IV Rank (&gt; 50) — options expensive</option>
        </select></div>
      </div>
      <div class="matrix-output" id="dm-output"></div>
      <div style="margin-top: 16px;">
        <h4 class="sub-title">Strategy reference table</h4>
        <table class="data">
          <thead><tr><th>Bias</th><th>Low IV</th><th>High IV</th></tr></thead>
          <tbody>
            <tr><td>Bullish</td><td>Long call / Bull call spread</td><td>Cash-secured put / Bull put spread</td></tr>
            <tr><td>Bearish</td><td>Long put / Bear put spread</td><td>Bear call spread / Covered call (if long)</td></tr>
            <tr><td>Neutral</td><td>Calendar spread</td><td>Iron condor</td></tr>
            <tr><td>Volatile</td><td>Long straddle / strangle</td><td>Sell iron fly (post-IV crush)</td></tr>
          </tbody>
        </table>
      </div>
    </div>
  `;
}
function wireDecisionMatrix() {
  $('#dm-bias').addEventListener('change', updateDecisionMatrix);
  $('#dm-iv').addEventListener('change', updateDecisionMatrix);
  updateDecisionMatrix();
}
function updateDecisionMatrix() {
  const bias = $('#dm-bias').value;
  const iv = $('#dm-iv').value;
  const map = {
    'bullish_low': { name: '📈 Long Call or Bull Call Spread', rationale: 'IV is cheap → buy premium. Long call gives uncapped upside with defined risk. Bull call spread reduces cost and neutralizes Theta/Vega.' },
    'bullish_moderate': { name: '📈 Bull Call Spread or Cash-Secured Put', rationale: 'Either side works. Bull call spread if you have a specific price target. CSP if you want to own the stock at a discount.' },
    'bullish_high': { name: '💰 Cash-Secured Put or Bull Put Spread', rationale: 'IV is expensive → sell premium. CSP collects fat premium while waiting to buy at a discount. Bull put spread caps risk and frees capital.' },
    'bearish_low': { name: '🛡️ Long Put or Bear Put Spread', rationale: 'IV is cheap → puts are cost-effective. Long put for portfolio insurance or directional bet. Bear put spread for defined risk.' },
    'bearish_moderate': { name: '🛡️ Bear Put Spread or Bear Call Spread', rationale: 'Either side. Bear put spread (debit) if you want defined risk. Bear call spread (credit) if you want to collect premium.' },
    'bearish_high': { name: '📉 Bear Call Spread or Covered Call', rationale: 'IV is expensive → sell premium. Bear call spread if you don\'t own the stock. Covered call (with rolled-up strike) if you do.' },
    'neutral_low': { name: '📅 Calendar Spread', rationale: 'Low IV = front-month premium thin, but you\'re long back-month Vega. Calendar spread captures Theta differential while being long volatility.' },
    'neutral_moderate': { name: '⚖️ Iron Condor or Calendar Spread', rationale: 'Either works. Iron condor for credit income. Calendar for Theta/Vega play.' },
    'neutral_high': { name: '🎯 Iron Condor (defined risk)', rationale: 'High IV + neutral view = the sweet spot. Sell iron condor to collect premium from both sides. Define max loss; exit at 21 DTE.' },
    'volatile_low': { name: '🦑 Long Straddle / Long Strangle', rationale: 'Low IV + expecting big move = buy straddle. Options are cheap; any volatility expansion helps via Vega.' },
    'volatile_moderate': { name: '🦑 Long Straddle (gamma scalping)', rationale: 'Buy ATM straddle, scalp the underlying to convert Gamma to cash, pay for Theta. Works when realized vol > implied vol.' },
    'volatile_high': { name: '⚠️ Wait or Sell Post-Crush', rationale: 'High IV with expected volatility expansion is rare — IV already prices it in. Wait for the event, then sell the IV crush via iron fly or strangle.' }
  };
  const r = map[bias + '_' + iv];
  $('#dm-output').innerHTML = `
    <div class="matrix-strategy">${r.name}</div>
    <div class="matrix-rationale">${r.rationale}</div>
  `;
}

/* ===========================================================================
   13. P&L DIAGRAM BUILDER (canvas)
   =========================================================================== */
function pnlBuilderHTML() {
  return `
    <div class="tool-panel">
      <div class="tool-panel-header">
        <div class="tool-panel-icon" style="background: var(--accent-light); color: var(--accent-dark);">📈</div>
        <div class="tool-panel-title">P&L Diagram Builder</div>
      </div>
      <p class="lead">Select a strategy and parameters to see the payoff diagram at expiration. Profit (green) above $0, loss (red) below.</p>
      <div class="form-grid">
        <div class="form-field"><label>Strategy</label><select id="pb-strat">
          <option value="longcall">Long Call</option>
          <option value="longput">Long Put</option>
          <option value="shortcall">Short Call</option>
          <option value="shortput">Short Put (Cash-Secured)</option>
          <option value="bullcallspread">Bull Call Spread</option>
          <option value="bearputspread">Bear Put Spread</option>
          <option value="bullputspread">Bull Put Spread (Credit)</option>
          <option value="bearcallspread">Bear Call Spread (Credit)</option>
          <option value="longstraddle">Long Straddle</option>
          <option value="ironcondor">Iron Condor</option>
          <option value="ironfly">Iron Butterfly</option>
          <option value="coveredcall">Covered Call</option>
          <option value="collar">Collar</option>
        </select></div>
        <div class="form-field"><label>Underlying price ($)</label><input type="number" id="pb-spot" value="100" step="1"></div>
        <div class="form-field"><label>Strike 1 ($)</label><input type="number" id="pb-k1" value="100" step="1"></div>
        <div class="form-field"><label>Strike 2 ($)</label><input type="number" id="pb-k2" value="105" step="1"></div>
        <div class="form-field"><label>Strike 3 ($)</label><input type="number" id="pb-k3" value="95" step="1"></div>
        <div class="form-field"><label>Premium ($/share)</label><input type="number" id="pb-prem" value="2.50" step="0.05"></div>
      </div>
      <div class="pnl-canvas-wrap">
        <canvas class="pnl-canvas" id="pb-canvas" width="900" height="320"></canvas>
      </div>
      <div id="pb-stats" class="stats-grid"></div>
    </div>
  `;
}
function wirePnlBuilder() {
  ['pb-strat','pb-spot','pb-k1','pb-k2','pb-k3','pb-prem'].forEach(id => {
    $('#' + id).addEventListener('input', drawPnL);
  });
  drawPnL();
}
function computePnL(strat, spot, k1, k2, k3, prem, price) {
  // Returns P&L at given underlying price `price` at expiration
  // All per-share (multiply by 100 for per-contract)
  switch (strat) {
    case 'longcall':
      return Math.max(0, price - k1) - prem;
    case 'longput':
      return Math.max(0, k1 - price) - prem;
    case 'shortcall':
      return prem - Math.max(0, price - k1);
    case 'shortput':
      return prem - Math.max(0, k1 - price);
    case 'bullcallspread':
      return Math.max(0, Math.min(price - k1, k2 - k1)) - prem;
    case 'bearputspread':
      return Math.max(0, Math.min(k1 - price, k1 - k2)) - prem;
    case 'bullputspread':
      return prem - Math.max(0, Math.min(k1 - price, k1 - k2));
    case 'bearcallspread':
      return prem - Math.max(0, Math.min(price - k1, k2 - k1));
    case 'longstraddle':
      return Math.max(0, price - k1) + Math.max(0, k1 - price) - prem;
    case 'ironcondor':
      // k3 (low put long), k1 (low put short), k2 (high call short), k? — simplify: use k1, k2, k3 + (k2 + (k2-k1)) as high call long
      const highCallLong = k2 + (k2 - k1);
      const putSpread = Math.max(0, k1 - price) - Math.max(0, k3 - price);
      const callSpread = Math.max(0, price - k2) - Math.max(0, price - highCallLong);
      return prem - putSpread - callSpread;
    case 'ironfly':
      // short ATM straddle at k1, long put at k3, long call at k2
      const straddle = Math.max(0, price - k1) + Math.max(0, k1 - price);
      const longPut = Math.max(0, k3 - price);
      const longCall = Math.max(0, price - k2);
      return prem - straddle + longPut + longCall;
    case 'coveredcall':
      return (price - spot) + prem - Math.max(0, price - k1);
    case 'collar':
      return (price - spot) + Math.max(0, k3 - price) - prem - Math.max(0, price - k1);
    default:
      return 0;
  }
}
function drawPnL() {
  const canvas = $('#pb-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const strat = $('#pb-strat').value;
  const spot = parseFloat($('#pb-spot').value) || 100;
  const k1 = parseFloat($('#pb-k1').value) || 100;
  const k2 = parseFloat($('#pb-k2').value) || 105;
  const k3 = parseFloat($('#pb-k3').value) || 95;
  const prem = parseFloat($('#pb-prem').value) || 2.5;
  // Make canvas responsive
  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.getBoundingClientRect();
  canvas.width = rect.width * dpr;
  canvas.height = 320 * dpr;
  ctx.scale(dpr, dpr);
  const W = rect.width, H = 320;
  ctx.clearRect(0, 0, W, H);

  // Compute range of prices
  const range = Math.max(spot * 0.4, 30);
  const pMin = Math.max(0, spot - range);
  const pMax = spot + range;
  const N = 200;
  const prices = [];
  const pnls = [];
  for (let i = 0; i <= N; i++) {
    const p = pMin + (pMax - pMin) * (i / N);
    prices.push(p);
    pnls.push(computePnL(strat, spot, k1, k2, k3, prem, p));
  }
  const pnlMax = Math.max(...pnls, 1);
  const pnlMin = Math.min(...pnls, -1);
  const pnlRange = Math.max(pnlMax - pnlMin, Math.abs(pnlMax) * 2, 10);

  // Theme-aware colors
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  const textColor = isDark ? '#CBD5E1' : '#475569';
  const gridColor = isDark ? '#334155' : '#E2E8F0';
  const profitColor = '#10B981';
  const lossColor = '#EF4444';
  const zeroColor = isDark ? '#64748B' : '#94A3B8';

  const padL = 50, padR = 20, padT = 20, padB = 40;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const x = p => padL + ((p - pMin) / (pMax - pMin)) * plotW;
  const y = v => padT + plotH/2 - (v / (pnlRange/1.5)) * plotH/2;
  const y0 = y(0);

  // Grid
  ctx.strokeStyle = gridColor;
  ctx.lineWidth = 1;
  ctx.font = '11px Inter, sans-serif';
  ctx.fillStyle = textColor;
  // Vertical gridlines (price)
  const gridSteps = 6;
  for (let i = 0; i <= gridSteps; i++) {
    const p = pMin + (pMax - pMin) * (i / gridSteps);
    const xp = x(p);
    ctx.beginPath();
    ctx.moveTo(xp, padT);
    ctx.lineTo(xp, padT + plotH);
    ctx.stroke();
    ctx.textAlign = 'center';
    ctx.fillText('$' + p.toFixed(0), xp, padT + plotH + 15);
  }
  // Horizontal gridlines (P&L)
  const pnlStep = pnlRange / 4;
  for (let i = -2; i <= 2; i++) {
    const v = i * pnlStep / 2;
    const yp = y(v);
    ctx.strokeStyle = v === 0 ? zeroColor : gridColor;
    ctx.beginPath();
    ctx.moveTo(padL, yp);
    ctx.lineTo(padL + plotW, yp);
    ctx.stroke();
    ctx.textAlign = 'right';
    ctx.fillText('$' + v.toFixed(0), padL - 5, yp + 3);
  }

  // Zero line emphasized
  ctx.strokeStyle = zeroColor;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(padL, y0);
  ctx.lineTo(padL + plotW, y0);
  ctx.stroke();

  // Spot vertical line
  ctx.strokeStyle = textColor;
  ctx.setLineDash([4, 4]);
  ctx.beginPath();
  ctx.moveTo(x(spot), padT);
  ctx.lineTo(x(spot), padT + plotH);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.textAlign = 'center';
  ctx.fillText('spot $' + spot.toFixed(0), x(spot), padT - 5);

  // Fill profit (green) and loss (red) regions
  // Build path for fill
  ctx.beginPath();
  ctx.moveTo(x(prices[0]), y0);
  prices.forEach((p, i) => ctx.lineTo(x(p), y(pnls[i])));
  ctx.lineTo(x(prices[prices.length - 1]), y0);
  ctx.closePath();
  // Create gradient fill
  const grad = ctx.createLinearGradient(0, padT, 0, padT + plotH);
  grad.addColorStop(0, 'rgba(16, 185, 129, 0.25)');
  grad.addColorStop(0.5, 'rgba(16, 185, 129, 0.05)');
  grad.addColorStop(0.5, 'rgba(239, 68, 68, 0.05)');
  grad.addColorStop(1, 'rgba(239, 68, 68, 0.25)');
  ctx.fillStyle = grad;
  ctx.fill();

  // P&L line
  ctx.strokeStyle = isDark ? '#818CF8' : '#4F46E5';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  prices.forEach((p, i) => {
    const yp = y(pnls[i]);
    const xp = x(p);
    if (i === 0) ctx.moveTo(xp, yp);
    else ctx.lineTo(xp, yp);
  });
  ctx.stroke();

  // Mark strikes
  [k1, k2, k3].forEach((k, i) => {
    if (k <= 0 || k < pMin || k > pMax) return;
    const xp = x(k);
    ctx.strokeStyle = ['#0EA5E9', '#F59E0B', '#EC4899'][i];
    ctx.setLineDash([2, 4]);
    ctx.beginPath();
    ctx.moveTo(xp, padT);
    ctx.lineTo(xp, padT + plotH);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = ['#0EA5E9', '#F59E0B', '#EC4899'][i];
    ctx.textAlign = 'center';
    ctx.fillText('K' + (i+1) + '=$' + k.toFixed(0), xp, padT + plotH + 30);
  });

  // Title
  ctx.fillStyle = textColor;
  ctx.font = '600 13px Inter, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(strat.toUpperCase() + ' — Payoff at expiration', padL, 14);

  // Stats
  const maxGain = Math.max(...pnls);
  const maxLoss = Math.min(...pnls);
  const breakevens = prices.filter((p, i) => {
    if (i === 0) return false;
    return (pnls[i] >= 0 && pnls[i-1] < 0) || (pnls[i] < 0 && pnls[i-1] >= 0);
  });
  const beText = breakevens.length ? breakevens.map(b => '$' + b.toFixed(2)).join(', ') : 'none';
  $('#pb-stats').innerHTML = `
    <div class="stat-card"><div class="stat-label">Max gain</div><div class="stat-value pos">${maxGain === Infinity || maxGain > 10000 ? 'Uncapped' : '$' + fmt(maxGain, 2)}</div></div>
    <div class="stat-card"><div class="stat-label">Max loss</div><div class="stat-value neg">$${fmt(Math.abs(maxLoss), 2)}</div></div>
    <div class="stat-card"><div class="stat-label">Breakeven(s)</div><div class="stat-value">${beText}</div></div>
    <div class="stat-card"><div class="stat-label">Current P&L</div><div class="stat-value">${fmt(computePnL(strat, spot, k1, k2, k3, prem, spot), 2)}</div></div>
  `;
}

/* ===========================================================================
   14. GREEKS VISUALIZER
   =========================================================================== */
function greeksVizHTML() {
  return `
    <div class="tool-panel">
      <div class="tool-panel-header">
        <div class="tool-panel-icon" style="background: var(--info-light); color: var(--info-dark);">Σ</div>
        <div class="tool-panel-title">Greeks Visualizer</div>
      </div>
      <p class="lead">Adjust the sliders to see how each Greek changes with the underlying price, time to expiration, and implied volatility. Calculations use the Black-Scholes-Merton model.</p>
      <div class="greeks-viz-grid">
        <div class="greeks-viz-controls">
          <div class="slider-row">
            <label>Underlying price <span class="val" id="gv-spot-v">$100</span></label>
            <input type="range" id="gv-spot" min="50" max="150" step="1" value="100">
          </div>
          <div class="slider-row">
            <label>Strike price <span class="val" id="gv-strike-v">$100</span></label>
            <input type="range" id="gv-strike" min="50" max="150" step="1" value="100">
          </div>
          <div class="slider-row">
            <label>Days to expiration <span class="val" id="gv-dte-v">30</span></label>
            <input type="range" id="gv-dte" min="1" max="365" step="1" value="30">
          </div>
          <div class="slider-row">
            <label>Implied volatility (%) <span class="val" id="gv-iv-v">25</span></label>
            <input type="range" id="gv-iv" min="5" max="100" step="1" value="25">
          </div>
          <div class="slider-row">
            <label>Risk-free rate (%) <span class="val" id="gv-r-v">4.5</span></label>
            <input type="range" id="gv-r" min="0" max="10" step="0.1" value="4.5">
          </div>
          <div class="slider-row">
            <label>Option type</label>
            <select id="gv-type">
              <option value="call">Call</option>
              <option value="put">Put</option>
            </select>
          </div>
        </div>
        <div>
          <div class="greeks-display" id="gv-display"></div>
          <div class="pnl-canvas-wrap" style="margin-top: 16px;">
            <canvas class="pnl-canvas" id="gv-canvas" width="500" height="280"></canvas>
          </div>
          <p class="text-muted text-sm mt-3" id="gv-note"></p>
        </div>
      </div>
    </div>
  `;
}
function wireGreeksViz() {
  ['gv-spot','gv-strike','gv-dte','gv-iv','gv-r','gv-type'].forEach(id => {
    $('#' + id).addEventListener('input', updateGreeksViz);
  });
  updateGreeksViz();
}
// Black-Scholes-Merton
function normPdf(x) { return Math.exp(-0.5 * x * x) / Math.sqrt(2 * Math.PI); }
function normCdf(x) {
  // Abramowitz & Stegun approximation
  const a1 =  0.254829592, a2 = -0.284496736, a3 =  1.421413741;
  const a4 = -1.453152027, a5 =  1.061405429, p  =  0.3275911;
  const sign = x < 0 ? -1 : 1;
  x = Math.abs(x) / Math.sqrt(2);
  const t = 1.0 / (1.0 + p * x);
  const y = 1.0 - (((((a5*t + a4)*t) + a3)*t + a2)*t + a1) * t * Math.exp(-x*x);
  return 0.5 * (1.0 + sign * y);
}
function blackScholes(S, K, T, r, sigma, type) {
  if (T <= 0 || sigma <= 0) {
    const intrinsic = type === 'call' ? Math.max(0, S - K) : Math.max(0, K - S);
    return { price: intrinsic, delta: type === 'call' ? (S > K ? 1 : 0) : (S < K ? -1 : 0), gamma: 0, theta: 0, vega: 0, rho: 0 };
  }
  const d1 = (Math.log(S/K) + (r + 0.5*sigma*sigma)*T) / (sigma*Math.sqrt(T));
  const d2 = d1 - sigma*Math.sqrt(T);
  const nd1 = normPdf(d1);
  let price, delta, theta, rho, vega;
  vega = S * nd1 * Math.sqrt(T) / 100;  // per 1% IV change (consistent with Rho convention)
  const gamma = nd1 / (S * sigma * Math.sqrt(T));
  if (type === 'call') {
    price = S * normCdf(d1) - K * Math.exp(-r*T) * normCdf(d2);
    delta = normCdf(d1);
    theta = (-(S * nd1 * sigma) / (2*Math.sqrt(T)) - r*K*Math.exp(-r*T)*normCdf(d2)) / 365;
    rho = K * T * Math.exp(-r*T) * normCdf(d2) / 100;
  } else {
    price = K * Math.exp(-r*T) * normCdf(-d2) - S * normCdf(-d1);
    delta = normCdf(d1) - 1;
    theta = (-(S * nd1 * sigma) / (2*Math.sqrt(T)) + r*K*Math.exp(-r*T)*normCdf(-d2)) / 365;
    rho = -K * T * Math.exp(-r*T) * normCdf(-d2) / 100;
  }
  return { price, delta, gamma, theta, vega, rho };
}
function updateGreeksViz() {
  const S = parseFloat($('#gv-spot').value);
  const K = parseFloat($('#gv-strike').value);
  const dte = parseFloat($('#gv-dte').value);
  const iv = parseFloat($('#gv-iv').value) / 100;
  const r = parseFloat($('#gv-r').value) / 100;
  const type = $('#gv-type').value;
  const T = dte / 365;
  $('#gv-spot-v').textContent = '$' + S;
  $('#gv-strike-v').textContent = '$' + K;
  $('#gv-dte-v').textContent = dte;
  $('#gv-iv-v').textContent = (iv*100).toFixed(0);
  $('#gv-r-v').textContent = (r*100).toFixed(1);
  const g = blackScholes(S, K, T, r, iv, type);
  const moneyness = S > K ? (type === 'call' ? 'ITM' : 'OTM') : S < K ? (type === 'call' ? 'OTM' : 'ITM') : 'ATM';
  $('#gv-display').innerHTML = `
    <div class="greek-tile delta"><div class="greek-tile-name">Delta</div><div class="greek-tile-val">${g.delta.toFixed(3)}</div></div>
    <div class="greek-tile gamma"><div class="greek-tile-name">Gamma</div><div class="greek-tile-val">${g.gamma.toFixed(4)}</div></div>
    <div class="greek-tile theta"><div class="greek-tile-name">Theta/day</div><div class="greek-tile-val">${g.theta.toFixed(3)}</div></div>
    <div class="greek-tile vega"><div class="greek-tile-name">Vega/1%</div><div class="greek-tile-val">${g.vega.toFixed(3)}</div></div>
    <div class="greek-tile rho"><div class="greek-tile-name">Rho/1%</div><div class="greek-tile-val">${g.rho.toFixed(3)}</div></div>
  `;
  $('#gv-note').innerHTML = `<strong>${type.toUpperCase()} @ K=$${K}, ${dte} DTE, IV=${(iv*100).toFixed(0)}%, r=${(r*100).toFixed(1)}%</strong> — Moneyness: <strong>${moneyness}</strong>. Theoretical price: <strong>$${g.price.toFixed(2)}</strong> ($${(g.price*100).toFixed(0)} per contract).`;
  drawGreeksCurve(g, S, K, T, r, iv, type);
}
function drawGreeksCurve(g, S, K, T, r, iv, type) {
  const canvas = $('#gv-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.getBoundingClientRect();
  canvas.width = rect.width * dpr;
  canvas.height = 280 * dpr;
  ctx.scale(dpr, dpr);
  const W = rect.width, H = 280;
  ctx.clearRect(0, 0, W, H);
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  const textColor = isDark ? '#CBD5E1' : '#475569';
  const gridColor = isDark ? '#334155' : '#E2E8F0';

  // Plot Delta curve across a range of underlying prices
  const pMin = Math.max(1, S * 0.5), pMax = S * 1.5;
  const N = 100;
  const deltas = [], gammas = [];
  for (let i = 0; i <= N; i++) {
    const p = pMin + (pMax - pMin) * (i / N);
    const g2 = blackScholes(p, K, T, r, iv, type);
    deltas.push(g2.delta);
    gammas.push(g2.gamma);
  }
  const dMin = -1.1, dMax = 1.1;
  const gMax = Math.max(...gammas) * 1.1;
  const padL = 40, padR = 15, padT = 30, padB = 30;
  const plotW = W - padL - padR, plotH = H - padT - padB;
  const x = i => padL + (i / N) * plotW;
  const yD = v => padT + plotH/2 - (v / dMax) * plotH/2;
  const yG = v => padT + plotH - (v / gMax) * plotH;

  // Grid
  ctx.strokeStyle = gridColor;
  ctx.fillStyle = textColor;
  ctx.font = '11px Inter, sans-serif';
  for (let i = 0; i <= 4; i++) {
    const p = pMin + (pMax - pMin) * (i / 4);
    const xp = padL + (i / 4) * plotW;
    ctx.beginPath();
    ctx.moveTo(xp, padT);
    ctx.lineTo(xp, padT + plotH);
    ctx.stroke();
    ctx.textAlign = 'center';
    ctx.fillText('$' + p.toFixed(0), xp, padT + plotH + 15);
  }
  // Zero line
  ctx.strokeStyle = isDark ? '#64748B' : '#94A3B8';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(padL, yD(0));
  ctx.lineTo(padL + plotW, yD(0));
  ctx.stroke();
  ctx.textAlign = 'right';
  ctx.fillText('0', padL - 5, yD(0) + 3);
  ctx.fillText('+1', padL - 5, yD(1) + 3);
  ctx.fillText('-1', padL - 5, yD(-1) + 3);

  // Delta curve
  ctx.strokeStyle = '#0EA5E9';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  deltas.forEach((d, i) => {
    const xp = x(i), yp = yD(d);
    if (i === 0) ctx.moveTo(xp, yp);
    else ctx.lineTo(xp, yp);
  });
  ctx.stroke();
  // Gamma curve (scaled, dashed)
  ctx.strokeStyle = '#8B5CF6';
  ctx.lineWidth = 2;
  ctx.setLineDash([4, 3]);
  ctx.beginPath();
  gammas.forEach((g, i) => {
    const xp = x(i), yp = yG(g);
    if (i === 0) ctx.moveTo(xp, yp);
    else ctx.lineTo(xp, yp);
  });
  ctx.stroke();
  ctx.setLineDash([]);

  // Spot line
  ctx.strokeStyle = textColor;
  ctx.setLineDash([3, 3]);
  const spotX = padL + ((S - pMin) / (pMax - pMin)) * plotW;
  ctx.beginPath();
  ctx.moveTo(spotX, padT);
  ctx.lineTo(spotX, padT + plotH);
  ctx.stroke();
  ctx.setLineDash([]);

  // Legend
  ctx.font = '600 11px Inter, sans-serif';
  ctx.fillStyle = '#0EA5E9';
  ctx.textAlign = 'left';
  ctx.fillText('━ Delta', padL, 14);
  ctx.fillStyle = '#8B5CF6';
  ctx.fillText('-- Gamma', padL + 60, 14);

  // Title
  ctx.fillStyle = textColor;
  ctx.font = '11px Inter, sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText('Delta & Gamma vs underlying price', W - padR, 14);
}

/* ===========================================================================
   15. TRADING SIMULATOR
   =========================================================================== */
const SIM_UNDERLYINGS = {
  SPY:  { name: 'SPY (S&P 500 ETF)',   price: 500,  vol: 0.15 },
  QQQ:  { name: 'QQQ (Nasdaq 100)',    price: 420,  vol: 0.20 },
  AAPL: { name: 'AAPL (Apple)',        price: 190,  vol: 0.25 },
  TSLA: { name: 'TSLA (Tesla)',        price: 240,  vol: 0.55 },
  NVDA: { name: 'NVDA (Nvidia)',       price: 850,  vol: 0.45 },
  SPX:  { name: 'SPX (S&P 500 Index)', price: 5000, vol: 0.15 }
};
function simGenOptionChain(underlying, spot) {
  const u = SIM_UNDERLYINGS[underlying];
  const iv = u.vol + (Math.random() - 0.5) * 0.05;
  const dtes = [7, 14, 30, 45, 60, 90];
  // Strike range around spot
  const step = underlying === 'SPX' ? 25 : underlying === 'SPY' || underlying === 'QQQ' ? 5 : underlying === 'NVDA' ? 10 : 5;
  const strikes = [];
  const atm = Math.round(spot / step) * step;
  for (let i = -5; i <= 5; i++) strikes.push(atm + i * step);
  const chain = {};
  dtes.forEach(dte => {
    chain[dte] = { calls: {}, puts: {} };
    const T = dte / 365;
    strikes.forEach(K => {
      const gC = blackScholes(spot, K, T, 0.045, iv, 'call');
      const gP = blackScholes(spot, K, T, 0.045, iv, 'put');
      chain[dte].calls[K] = { bid: gC.price * 0.97, ask: gC.price * 1.03, delta: gC.delta, gamma: gC.gamma, theta: gC.theta, vega: gC.vega, iv: iv*100 };
      chain[dte].puts[K]  = { bid: gP.price * 0.97, ask: gP.price * 1.03, delta: gP.delta, gamma: gP.gamma, theta: gP.theta, vega: gP.vega, iv: iv*100 };
    });
  });
  return chain;
}
function renderSimulator() {
  const u = SIM_UNDERLYINGS[STATE.sim.underlying];
  STATE.sim.price = u.price + (Math.random() - 0.5) * u.price * 0.02;
  const chain = simGenOptionChain(STATE.sim.underlying, STATE.sim.price);
  STATE.sim.chain = chain;
  STATE.sim.iv = u.vol;
  const positions = STATE.sim.positions;
  const posValue = positions.reduce((sum, p) => sum + p.currentValue, 0);
  const unrealizedPnL = positions.reduce((sum, p) => sum + p.pnl, 0);
  const accountValue = STATE.sim.cash + posValue;
  $('#mainContent').innerHTML = `
    <div class="lesson-header">
      <span class="lesson-tag tag-platform">simulator</span>
      <h1 class="lesson-title">Paper Trading Simulator</h1>
      <p class="lesson-subtitle">$100,000 paper account · mock option chain · daily P&L evolution · multi-leg trades</p>
    </div>
    <div class="callout warning">
      <div class="callout-title">⚠ Educational simulator</div>
      <p>This is a simplified mock for learning Greeks and P&L dynamics. It does not replicate real liquidity, slippage, or market microstructure. Use it to practice trade construction and observe how Greeks evolve.</p>
    </div>
    <div class="sim-account">
      <div class="sim-account-stat"><div class="label">Cash</div><div class="value">$${fmt(STATE.sim.cash, 0)}</div></div>
      <div class="sim-account-stat"><div class="label">Positions value</div><div class="value">$${fmt(posValue, 0)}</div></div>
      <div class="sim-account-stat"><div class="label">Unrealized P&L</div><div class="value ${unrealizedPnL >= 0 ? 'pos' : 'neg'}">${unrealizedPnL >= 0 ? '+' : ''}$${fmt(unrealizedPnL, 0)}</div></div>
      <div class="sim-account-stat"><div class="label">Account value</div><div class="value">$${fmt(accountValue, 0)}</div></div>
      <div class="sim-account-stat"><div class="label">Day</div><div class="value">${STATE.sim.day}</div></div>
    </div>
    <div class="sim-layout">
      <div>
        <div class="sim-section">
          <div class="sim-section-title">📊 Market — <select id="sim-underlying">
            ${Object.entries(SIM_UNDERLYINGS).map(([k,v]) => `<option value="${k}" ${k===STATE.sim.underlying?'selected':''}>${v.name}</option>`).join('')}
          </select></div>
          <div class="stats-grid" style="grid-template-columns: 1fr 1fr;">
            <div class="stat-card"><div class="stat-label">Current price</div><div class="stat-value">$${fmt(STATE.sim.price, 2)}</div></div>
            <div class="stat-card"><div class="stat-label">Implied volatility</div><div class="stat-value">${(STATE.sim.iv*100).toFixed(1)}%</div></div>
          </div>
          <div class="sim-tick-row">
            <span class="sim-clock">Day ${STATE.sim.day} · ${STATE.sim.underlying} @ $${fmt(STATE.sim.price, 2)}</span>
            <button class="btn btn-primary btn-sm" id="sim-tick">⏩ Advance 1 day</button>
            <button class="btn btn-secondary btn-sm" id="sim-tick7">⏩ 7 days</button>
            <button class="btn btn-secondary btn-sm" id="sim-reset">↻ Reset account</button>
          </div>
        </div>
        <div class="sim-section">
          <div class="sim-section-title">📋 Option Chain <select id="sim-dte">
            ${[7,14,30,45,60,90].map(d => `<option value="${d}">${d} DTE</option>`).join('')}
          </select></div>
          <div class="option-chain" id="sim-chain"></div>
        </div>
      </div>
      <div>
        <div class="sim-section">
          <div class="sim-section-title">💼 Open positions</div>
          <div id="sim-positions"></div>
        </div>
        <div class="sim-section">
          <div class="sim-section-title">📝 Trade ticket</div>
          <div id="sim-ticket"></div>
        </div>
      </div>
    </div>
  `;
  $('#sim-underlying').addEventListener('change', () => {
    STATE.sim.underlying = $('#sim-underlying').value;
    STATE.sim.day = 1;
    renderSimulator();
  });
  $('#sim-dte').addEventListener('change', renderSimChain);
  $('#sim-tick').addEventListener('click', () => simAdvance(1));
  $('#sim-tick7').addEventListener('click', () => simAdvance(7));
  $('#sim-reset').addEventListener('click', () => {
    if (confirm('Reset simulator? All positions and P&L will be cleared.')) {
      STATE.sim = { cash: 100000, positions: [], underlying: STATE.sim.underlying, price: SIM_UNDERLYINGS[STATE.sim.underlying].price, day: 1, history: [] };
      renderSimulator();
      toast('✓ Simulator reset to $100,000');
    }
  });
  renderSimChain();
  renderSimPositions();
  renderSimTicket();
}
function renderSimChain() {
  const dte = parseInt($('#sim-dte').value);
  const chain = STATE.sim.chain[dte];
  const u = SIM_UNDERLYINGS[STATE.sim.underlying];
  let html = '<table><thead><tr><th>Call Bid</th><th>Call Ask</th><th>Strike</th><th>Put Bid</th><th>Put Ask</th></tr></thead><tbody>';
  // Sort strikes descending
  const strikes = Object.keys(chain.calls).map(Number).sort((a,b) => b - a);
  strikes.forEach(K => {
    const c = chain.calls[K], p = chain.puts[K];
    html += `<tr>
      <td class="mono"><a class="bid-ask" data-action="buy" data-type="call" data-strike="${K}" data-dte="${dte}" data-side="ask" data-price="${c.ask.toFixed(2)}">$${c.bid.toFixed(2)}</a></td>
      <td class="mono"><a class="bid-ask" data-action="buy" data-type="call" data-strike="${K}" data-dte="${dte}" data-side="ask" data-price="${c.ask.toFixed(2)}">$${c.ask.toFixed(2)}</a></td>
      <td class="mono" style="background: var(--bg-alt); font-weight: 700;">$${K}</td>
      <td class="mono"><a class="bid-ask" data-action="buy" data-type="put" data-strike="${K}" data-dte="${dte}" data-side="ask" data-price="${p.ask.toFixed(2)}">$${p.bid.toFixed(2)}</a></td>
      <td class="mono"><a class="bid-ask" data-action="buy" data-type="put" data-strike="${K}" data-dte="${dte}" data-side="ask" data-price="${p.ask.toFixed(2)}">$${p.ask.toFixed(2)}</a></td>
    </tr>`;
  });
  html += '</tbody></table>';
  html += '<p class="text-muted text-xs mt-2">Click ask to BUY (long), bid to SELL (short). Each contract = 100 shares. Cash-secured required for short puts.</p>';
  $('#sim-chain').innerHTML = html;
  $$('#sim-chain .bid-ask').forEach(a => {
    a.addEventListener('click', () => {
      const side = a.dataset.side === 'ask' ? 'buy' : 'sell';
      simOpenTicket({
        action: side === 'buy' ? 'BUY TO OPEN' : 'SELL TO OPEN',
        type: a.dataset.type,
        strike: parseFloat(a.dataset.strike),
        dte: parseInt(a.dataset.dte),
        price: parseFloat(a.dataset.price),
        underlying: STATE.sim.underlying,
        spot: STATE.sim.price
      });
    });
  });
}
function simOpenTicket(t) {
  $('#sim-ticket').innerHTML = `
    <div class="card">
      <div class="card-title">Order ticket</div>
      <div class="form-grid">
        <div class="form-field"><label>Action</label><input type="text" value="${t.action}" readonly></div>
        <div class="form-field"><label>Underlying</label><input type="text" value="${t.underlying}" readonly></div>
        <div class="form-field"><label>Type</label><input type="text" value="${t.type.toUpperCase()}" readonly></div>
        <div class="form-field"><label>Strike</label><input type="text" value="$${t.strike}" readonly></div>
        <div class="form-field"><label>DTE</label><input type="text" value="${t.dte}" readonly></div>
        <div class="form-field"><label>Premium ($/share)</label><input type="text" value="${t.price.toFixed(2)}" readonly></div>
        <div class="form-field"><label>Quantity (contracts)</label><input type="number" id="sim-qty" value="1" min="1" max="50"></div>
        <div class="form-field"><label>Total cost / credit</label><input type="text" id="sim-total" value="$${(t.price*100).toFixed(0)}" readonly></div>
      </div>
      <div id="sim-greeks-preview" class="greeks-display mt-3"></div>
      <div class="quiz-actions">
        <button class="btn btn-primary" id="sim-submit">Submit order</button>
        <button class="btn btn-secondary" id="sim-cancel">Cancel</button>
      </div>
    </div>
  `;
  const T = t.dte / 365;
  const iv = STATE.sim.iv;
  const g = blackScholes(STATE.sim.price, t.strike, T, 0.045, iv, t.type);
  $('#sim-greeks-preview').innerHTML = `
    <div class="greek-tile delta"><div class="greek-tile-name">Delta</div><div class="greek-tile-val">${g.delta.toFixed(3)}</div></div>
    <div class="greek-tile gamma"><div class="greek-tile-name">Gamma</div><div class="greek-tile-val">${g.gamma.toFixed(4)}</div></div>
    <div class="greek-tile theta"><div class="greek-tile-name">Theta/day</div><div class="greek-tile-val">${g.theta.toFixed(3)}</div></div>
    <div class="greek-tile vega"><div class="greek-tile-name">Vega/1%</div><div class="greek-tile-val">${g.vega.toFixed(3)}</div></div>
  `;
  $('#sim-qty').addEventListener('input', () => {
    const q = parseInt($('#sim-qty').value) || 1;
    $('#sim-total').value = '$' + (t.price * 100 * q).toFixed(0);
  });
  $('#sim-submit').addEventListener('click', () => {
    const qty = parseInt($('#sim-qty').value) || 1;
    const isBuy = t.action.includes('BUY');
    const cost = t.price * 100 * qty;
    if (isBuy && cost > STATE.sim.cash) {
      toast('⚠ Insufficient cash for this order');
      return;
    }
    if (isBuy) STATE.sim.cash -= cost;
    else STATE.sim.cash += cost;
    STATE.sim.positions.push({
      id: Date.now(),
      action: t.action,
      underlying: t.underlying,
      type: t.type,
      strike: t.strike,
      dte: t.dte,
      entryPremium: t.price,
      qty: qty,
      isLong: isBuy,
      entryDay: STATE.sim.day,
      entrySpot: STATE.sim.price,
      currentValue: cost,
      pnl: 0,
      greeks: g
    });
    toast(`✓ Order filled: ${t.action} ${qty} ${t.underlying} ${t.dte}DTE $${t.strike} ${t.type.toUpperCase()} @ $${t.price.toFixed(2)}`);
    renderSimulator();
  });
  $('#sim-cancel').addEventListener('click', renderSimTicket);
}
function renderSimTicket() {
  $('#sim-ticket').innerHTML = `
    <div class="empty-state" style="padding: 24px;">
      <div class="icon">📝</div>
      <div class="title">No active order</div>
      <p>Click a bid or ask in the option chain to open a trade ticket.</p>
    </div>
  `;
}
function renderSimPositions() {
  const positions = STATE.sim.positions;
  if (!positions.length) {
    $('#sim-positions').innerHTML = `
      <div class="empty-state" style="padding: 24px;">
        <div class="icon">💼</div>
        <div class="title">No open positions</div>
        <p>Execute a trade from the option chain to see positions here.</p>
      </div>
    `;
    return;
  }
  let html = '';
  positions.forEach(p => {
    const pnlClass = p.pnl >= 0 ? 'pos' : 'neg';
    html += `
      <div class="position-row">
        <div>
          <strong>${p.action.includes('BUY') ? 'LONG' : 'SHORT'} ${p.qty} ${p.underlying} ${p.dte}DTE $${p.strike} ${p.type.toUpperCase()}</strong><br>
          <span class="text-muted text-xs">Entry: $${p.entryPremium.toFixed(2)} · Current: $${(p.currentValue/(p.qty*100)).toFixed(2)} · Δ${p.greeks.delta.toFixed(2)} Θ${p.greeks.theta.toFixed(3)}</span>
        </div>
        <span class="position-pnl ${pnlClass}">${p.pnl >= 0 ? '+' : ''}$${fmt(p.pnl, 0)}</span>
        <button class="btn btn-secondary btn-sm" data-close="${p.id}">Close</button>
      </div>
    `;
  });
  $('#sim-positions').innerHTML = html;
  $$('#sim-positions [data-close]').forEach(btn => {
    btn.addEventListener('click', () => simClosePosition(parseInt(btn.dataset.close)));
  });
}
function simClosePosition(id) {
  const p = STATE.sim.positions.find(x => x.id === id);
  if (!p) return;
  if (p.isLong) STATE.sim.cash += p.currentValue;
  else STATE.sim.cash -= p.currentValue;
  STATE.sim.positions = STATE.sim.positions.filter(x => x.id !== id);
  toast(`✓ Position closed. P&L: ${p.pnl >= 0 ? '+' : ''}$${fmt(p.pnl, 0)}`);
  renderSimulator();
}
function simAdvance(days) {
  for (let d = 0; d < days; d++) {
    STATE.sim.day++;
    // Random walk underlying
    const u = SIM_UNDERLYINGS[STATE.sim.underlying];
    const dailyVol = u.vol / Math.sqrt(252);
    const z = (Math.random() + Math.random() + Math.random() + Math.random() + Math.random() + Math.random() - 3) / Math.sqrt(0.5); // approx normal
    STATE.sim.price = Math.max(1, STATE.sim.price * (1 + dailyVol * z));
    // IV mean-reversion
    STATE.sim.iv = STATE.sim.iv * 0.95 + u.vol * 0.05;
    // Update positions
    STATE.sim.positions.forEach(p => {
      const newDte = Math.max(1, p.dte - (STATE.sim.day - p.entryDay));
      const T = newDte / 365;
      const g = blackScholes(STATE.sim.price, p.strike, T, 0.045, STATE.sim.iv, p.type);
      p.greeks = g;
      const newVal = g.price * 100 * p.qty;
      if (p.isLong) {
        p.pnl = newVal - (p.entryPremium * 100 * p.qty);
      } else {
        p.pnl = (p.entryPremium * 100 * p.qty) - newVal;
      }
      p.currentValue = newVal;
      p.dte = newDte;
    });
    // Remove expired
    STATE.sim.positions = STATE.sim.positions.filter(p => p.dte > 0);
  }
  renderSimulator();
  toast(`⏩ Advanced ${days} day${days>1?'s':''}. Day ${STATE.sim.day}.`);
}

/* ===========================================================================
   16. EXPORT / IMPORT / RESET
   =========================================================================== */
function initExportImport() {
  $('#exportBtn').addEventListener('click', () => {
    const data = {
      version: '1.0',
      date: new Date().toISOString(),
      completed: Array.from(STATE.completed),
      currentLessonId: STATE.currentLessonId,
      expanded: Array.from(STATE.expandedModules)
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `options-progress-${new Date().toISOString().slice(0,10)}.json`;
    a.click();
    toast('✓ Progress exported');
  });
  $('#importBtn').addEventListener('click', () => $('#importFile').click());
  $('#importFile').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const data = JSON.parse(ev.target.result);
        if (data.completed) STATE.completed = new Set(data.completed);
        if (data.currentLessonId) STATE.currentLessonId = data.currentLessonId;
        if (data.expanded) STATE.expandedModules = new Set(data.expanded);
        saveProgress();
        renderSidebar();
        renderLesson();
        toast('✓ Progress imported');
      } catch (err) {
        toast('✗ Invalid file');
      }
    };
    reader.readAsText(file);
  });
  $('#resetBtn').addEventListener('click', () => {
    if (!confirm('Reset ALL progress? This cannot be undone.')) return;
    STATE.completed = new Set();
    STATE.currentLessonId = 'L01';
    STATE.expandedModules = new Set(['m0']);
    saveProgress();
    renderSidebar();
    renderLesson();
    toast('✓ Progress reset');
  });
}

/* ===========================================================================
   17. SIDEBAR TOGGLE, FULLSCREEN, READING PROGRESS, KEYBOARD SHORTCUTS
   =========================================================================== */
function initLayoutFeatures() {
  // Sidebar toggle
  const sidebarToggle = $('#sidebarToggle');
  if (sidebarToggle) {
    sidebarToggle.addEventListener('click', () => {
      document.body.classList.toggle('sidebar-collapsed');
      const collapsed = document.body.classList.contains('sidebar-collapsed');
      localStorage.setItem('opt-sidebar-collapsed', collapsed);
      toast(collapsed ? 'Sidebar hidden' : 'Sidebar shown');
    });
    // Restore saved state
    if (localStorage.getItem('opt-sidebar-collapsed') === 'true') {
      document.body.classList.add('sidebar-collapsed');
    }
  }

  // Fullscreen toggle
  const fullscreenToggle = $('#fullscreenToggle');
  const fullscreenExit = $('#fullscreenExit');
  function enterFullscreen() {
    document.body.classList.add('fullscreen-mode');
    localStorage.setItem('opt-fullscreen', 'true');
    toast('Fullscreen mode — press Esc to exit');
  }
  function exitFullscreen() {
    document.body.classList.remove('fullscreen-mode');
    localStorage.removeItem('opt-fullscreen');
  }
  if (fullscreenToggle) fullscreenToggle.addEventListener('click', enterFullscreen);
  if (fullscreenExit) fullscreenExit.addEventListener('click', exitFullscreen);

  // Back to top
  const backToTop = $('#backToTop');
  if (backToTop) {
    backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  // Reading progress + back-to-top visibility on scroll
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = scrollHeight > 0 ? Math.min(100, (scrollTop / scrollHeight) * 100) : 0;
        // Update reading progress bar
        const rpFill = $('.reading-progress-fill');
        if (rpFill) rpFill.style.width = pct + '%';
        // Show/hide back-to-top
        if (backToTop) {
          if (scrollTop > 400) backToTop.classList.add('show');
          else backToTop.classList.remove('show');
        }
        ticking = false;
      });
      ticking = true;
    }
  });

  // Keyboard shortcuts
  document.addEventListener('keydown', (e) => {
    // Don't trigger if typing in an input/textarea/select
    const tag = e.target.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

    if (e.key === 'Escape') {
      if (document.body.classList.contains('fullscreen-mode')) {
        exitFullscreen();
      }
    } else if (e.key === 'f' || e.key === 'F') {
      e.preventDefault();
      if (document.body.classList.contains('fullscreen-mode')) exitFullscreen();
      else enterFullscreen();
    } else if (e.key === 't' || e.key === 'T') {
      e.preventDefault();
      $('#themeToggle')?.click();
    } else if (e.key === 's' || e.key === 'S') {
      e.preventDefault();
      $('#sidebarToggle')?.click();
    } else if (e.key === 'ArrowLeft') {
      // Previous lesson (only in lessons view)
      if (STATE.view === 'lessons') {
        const prevBtn = $('[data-nav]'); // first data-nav is the prev button
        const navBtns = $$('#mainContent [data-nav]');
        // prev button is the first one with text containing "Previous"
        const prevBtnEl = navBtns.find(b => b.textContent.includes('Previous'));
        if (prevBtnEl) prevBtnEl.click();
      }
    } else if (e.key === 'ArrowRight') {
      // Next lesson
      if (STATE.view === 'lessons') {
        const navBtns = $$('#mainContent [data-nav]');
        const nextBtnEl = navBtns.find(b => b.textContent.includes('Next'));
        if (nextBtnEl) nextBtnEl.click();
      }
    }
  });

  // Restore fullscreen if saved
  if (localStorage.getItem('opt-fullscreen') === 'true') {
    document.body.classList.add('fullscreen-mode');
  }
}

/* ===========================================================================
   18. INIT
   =========================================================================== */
function init() {
  initTheme();
  loadProgress();
  initTabs();
  initExportImport();
  initLayoutFeatures();
  renderSidebar();
  renderLesson();
  updateProgressUI();
}
document.addEventListener('DOMContentLoaded', init);
