// Market Concepts — broader frameworks (options risk, market structure,
// session timing) rather than single chart patterns or indicators. Uses the
// same long-form `content` block format as academyData.js, plus two block
// types rendered by AcademyExplorer's ContentBlocks:
//   { heading: '...' }  — a subsection heading
//   { example: '...' }  — a highlighted worked example
export const marketConceptCategories = ['Options', 'Market Structure', 'Timing & Cycles'];

export const marketConcepts = [
  {
    id: 'the-greeks',
    name: 'The Greeks',
    category: 'Options',
    desc: 'The risk metrics that isolate how sensitive an option\'s price is to the stock, time, volatility, and interest rates — one factor at a time.',
    content: [
      `Options pricing depends on more than just where the underlying stock is trading. It also depends on how much time is left until expiration, how volatile the market expects the stock to be, and even the prevailing interest rate. The Greeks are a set of risk metrics that isolate exactly how sensitive an option's price is to each of those individual factors, one at a time. Together, they let a trader look at a position and understand precisely what is driving its value, and what would happen to that value if any single condition in the market changed while everything else held still. That makes them essential not just for pricing options, but for actually managing the risk of holding them.`,
      {
        title: 'At a glance',
        levels: [
          { label: 'Delta', text: 'Price change for a $1 move in the underlying stock.', tone: 'neutral' },
          { label: 'Gamma', text: 'How quickly delta itself changes as the stock moves.', tone: 'neutral' },
          { label: 'Theta', text: 'Value lost each day purely from the passage of time.', tone: 'neutral' },
          { label: 'Vega', text: 'Price change for a one-point move in implied volatility.', tone: 'neutral' },
          { label: 'Rho', text: 'Price change for a one-point move in the risk-free interest rate.', tone: 'neutral' },
        ],
      },
      { heading: 'Delta' },
      `Delta measures how much an option's price is expected to move for a $1 move in the underlying stock. It is the most intuitive of the Greeks, since it answers the most basic question a trader has about an option: how much exposure to the stock am I actually holding?`,
      { example: `Suppose a call option on BigCorp has a delta of 0.35. That means a $1 increase in BigCorp's stock price should translate into roughly a 35-cent increase in the price of the call. If BigCorp shares are trading at $20 and the call is trading at $2, a move up to $21 in the stock should push the call to roughly $2.35, all else being equal.` },
      `Delta also functions as a rough proxy for the probability that an option will expire in the money, and it is the metric traders lean on most when hedging a position, since it tells them how many shares of stock they would need to buy or sell to offset the option's directional exposure.`,
      { heading: 'Gamma' },
      `Where delta measures an option's exposure to the stock at a single moment, gamma measures how quickly that exposure itself changes as the stock moves. It is, in effect, the rate of change of delta, and it gives traders a more precise picture of how their position's directional risk will evolve rather than assuming delta stays fixed.`,
      { example: `If an option has a delta of 40 and a gamma of 10, a $1 increase in the underlying stock would push that option's delta up to 50. The position isn't just gaining value from the stock's move, it's also becoming more sensitive to the stock's next move, which is exactly what gamma captures.` },
      `Gamma is highest when an option is at the money, and it tapers off as the option moves further in or out of the money. That matters because high gamma means an option's delta, and therefore its behavior, can shift very quickly. A position with high gamma can see outsized swings in profit and loss even from a relatively small move in the underlying, which is why gamma is often treated as a measure of how unstable a position's risk really is.`,
      { heading: 'Theta' },
      `Theta measures how much value an option loses purely from the passage of time, independent of anything else happening in the market. Options are wasting assets. Every day that passes brings the contract closer to expiration, and that erodes the value of the time premium built into its price, a process traders call time decay.`,
      { example: `For a long option position, theta is usually expressed as a negative number, showing how much of the position's value disappears each day if nothing else changes. A call option priced at $5.00 with a theta of -0.10 will lose about ten cents of value per day from time decay alone, all else being equal.` },
      `That decay is not linear. It accelerates as expiration approaches, which is why theta becomes a much larger concern for options in their final weeks of life than for options with months of time remaining.`,
      { heading: 'Vega' },
      `Vega measures how sensitive an option's price is to changes in implied volatility, the market's expectation of how much the underlying stock is likely to move going forward. Specifically, vega tells a trader how much an option's price should change for a one percentage point move in implied volatility.`,
      { example: `Suppose implied volatility sits at 14 percent and an option has a vega of 0.15. If implied volatility rises to 15 percent, a $5.00 call option would be expected to rise to roughly $5.15, purely from that shift in volatility, with the stock price itself unchanged.` },
      `Vega tends to be highest for options with a long time to expiration, since there is more time for volatility to have an effect on the outcome, and it fades as expiration nears. This makes vega a particularly important consideration for longer-dated options, where changes in the market's expected volatility can move the option's price meaningfully even if the stock itself barely moves at all.`,
      { heading: 'Rho' },
      `Rho measures how sensitive an option's price is to changes in the risk-free interest rate, typically benchmarked against U.S. Treasury yields. It shows how much an option's price is expected to change for a one percentage point move in that rate. Rho matters less day to day than the other Greeks, but it becomes more relevant during periods of shifting monetary policy.`,
      `Rising interest rates tend to modestly increase the value of call options while decreasing the value of put options, and falling rates work in the opposite direction.`,
      { example: `A call option with a rho of 0.25 and a theoretical value of $2.50 would be expected to rise to roughly $2.75 if interest rates climbed from 5 percent to 6 percent, all else being equal.` },
    ],
  },
  {
    id: 'power-of-3',
    name: 'Power of 3',
    category: 'Market Structure',
    desc: 'An ICT framework that reads price action as three institutional phases: accumulation, manipulation, and distribution.',
    content: [
      `The Power of 3 is a trading concept popularized by Michael Huddleston, known online as "The Inner Circle Trader" or ICT. It's built around the idea that price action isn't random — it's shaped by the behavior of large institutional participants, often called "smart money," who need to build and unwind sizable positions without moving the market against themselves. The framework breaks that process into three distinct phases: accumulation, manipulation, and distribution. Learning to recognize each phase is meant to help a trader anticipate what the market is actually doing, avoid the traps set for retail traders along the way, and position trades in the direction smart money is really headed rather than the direction it appears to be headed.`,
      { heading: 'Accumulation' },
      `The first phase is a quiet one. Price consolidates in a defined range while institutional traders slowly build their position, doing so gradually enough that it doesn't push price meaningfully in either direction. On the chart, this shows up as range-bound movement between clear support and resistance, with small candles and low volatility. Volume tends to stay muted throughout, with only occasional spikes near the edges of the range. Accumulation often coincides with quieter trading sessions, such as the Asian session for many global markets, when overall participation is lower. This phase is essentially the calm before the storm, and the correct response to it is patience rather than action: mark the high and low of the range and wait.`,
      { heading: 'Manipulation' },
      `The second phase is where the trap gets set. Price makes a false breakout, either above resistance or below support, just far enough to trigger the stop-loss orders that retail traders have clustered right outside the accumulation range. That stop-hunt accomplishes two things at once: it shakes out traders who entered too early or too aggressively, and it generates the liquidity smart money needs to fill the rest of its position.`,
      `This phase often comes with a misleading surge in volume and a sharp, erratic move that looks like the start of a real breakout but isn't. The tell is how quickly price reverses back into the range once the false breakout has run its course. Recognizing manipulation as it happens, rather than mistaking it for the real move, is the single hardest and most valuable skill in trading this framework.`,
      { heading: 'Distribution' },
      `The third phase is the real move. Once the weak hands have been flushed out during manipulation, smart money distributes its position by driving price decisively in the actual intended direction. This phase looks structurally different from manipulation: the trend direction is clear, momentum builds with larger candles and higher volume, and pullbacks are shallow and infrequent. Unlike the false breakout in the manipulation phase, the breakout here is confirmed and sustained rather than immediately reversed.`,
      {
        title: 'Trading the framework',
        intro: 'The practical approach follows the three phases in order.',
        levels: [
          { label: 'Accumulation', text: 'Wait and watch: identify the range, mark it with horizontal lines at the high and low, and take no position yet.', tone: 'muted' },
          { label: 'Manipulation', text: 'Avoid getting trapped by the false breakout. More experienced traders may trade against it once price shows a quick reversal back into the range, though this carries real risk and is generally considered an advanced play. The safer approach is to let manipulation finish playing out before doing anything.', tone: 'negative' },
          { label: 'Distribution', text: 'Enter in the direction of the confirmed breakout, ideally on a retest that shows the move is holding, with targets set from prior support and resistance levels or a measured move projected from the range, and a stop placed just outside the manipulation phase\'s reversal point.', tone: 'positive' },
        ],
      },
      { example: `A stock trades between $20 and $22 for several sessions — the accumulation phase. Price then spikes to $23, only to drop back to $21 almost immediately — the manipulation phase, a liquidity grab that traps traders who bought the breakout above $22. Price then breaks below $20 on strong volume and sustained momentum — the distribution phase, confirming the real direction of the move. A trader following this framework would enter short on that confirmed break below $20, targeting a prior support zone around $18, with a stop placed just above the manipulation high near $23.` },
    ],
  },
  {
    id: 'ceiling-effect',
    name: 'Ceiling Effect',
    category: 'Market Structure',
    desc: 'How price behaves as it tests a resistance level — and how that reaction reveals whether the level will hold.',
    content: [
      `The ceiling effect describes what happens when a particular price level acts as resistance, causing an advancing price to stall, reverse, or retrace as it approaches or touches that level. It's the same underlying idea as ordinary resistance, but framed around the behavior that happens right at the level itself: a "test" of the ceiling, where the market's reaction to that test reveals whether the level is actually going to hold.`,
      `A ceiling test occurs whenever price approaches a former high or an established resistance level. Traders anticipate these tests in advance, and their resulting buy and sell decisions around that level are themselves part of what shapes the market's momentum as price arrives there.`,
      {
        title: 'How a ceiling test plays out',
        levels: [
          { label: 'Magnet effect', text: 'The tendency for certain price levels to draw price toward them. When enough traders recognize a level as significant resistance, they cluster their orders around it, and the resulting concentration of activity — or the simple lack of buying or selling conviction anywhere else — can itself pull price toward that level even before any real test begins.', tone: 'neutral' },
          { label: 'Bounce effect', text: 'Price reaches the ceiling and reverses away from it. A clean bounce is read as evidence of the resistance level\'s real strength, and it gives traders a chance to confirm or add to positions in line with the prevailing trend.', tone: 'positive' },
          { label: 'Tease break trap', text: 'Price pushes through the ceiling, appears to break out, but fails to follow through and gets pulled back down, often right back to testing the ceiling from the other side. This is one of the more common ways traders get caught out — entering the moment resistance is cleared, only to watch the move fail. Patience around a fresh breakout is more valuable than speed.', tone: 'negative' },
        ],
      },
      { heading: 'Reading a ceiling in practice' },
      `The process starts with identifying the level itself, using past highs or established resistance zones from technical analysis, and watching for chart patterns, such as rounded arches or repeated touches, that suggest a ceiling test is likely to happen again. Once a breakout occurs, the critical next step is watching whether price comes back to retest the former ceiling. That retest is often what separates a legitimate breakout from a trap: a breakout that holds above the old ceiling on a pullback suggests real strength, while one that falls back below it suggests the move was premature or outright false. Traders often categorize breakouts along a spectrum, from premature (breaking out too early, without the momentum to sustain it) to ready-to-go (breaking out with real conviction behind it), as a way of gauging how much to trust the move.`,
      `How price behaves during that pullback to the ceiling matters just as much as the initial test. A strong bounce off the level on a pullback is read as bullish, a sign buyers are still defending the zone. A failure to bounce, where price simply grinds through the level instead, suggests sellers have taken control and the level may no longer hold.`,
      `From there, trade planning follows directly from how the ceiling test resolves. A strong bounce off the ceiling is often treated as a signal to enter in the direction of the established trend, buying a correction that confirms the level. Repeated failures to break above the ceiling, on the other hand, can signal a shorting opportunity, or a cue to exit an existing long position before the level gives way entirely. As with any resistance-based trade, risk management means placing a stop just beyond the ceiling itself, so that if price does break through and hold, the loss on a failed short or a premature exit stays controlled.`,
      { example: `Picture price advancing from Point A to Point B, continuing further to Point C, and then retracing back down from C toward B. Traders holding bullish positions often watch for price to test level B specifically, treating it as a safer, lower-risk entry than chasing price at the highs. If price reaches B and bounces strongly, that reaction reinforces B as a genuine ceiling and supports the case for the bullish trend continuing. If price instead breaks through B and fails to hold, that failure can trigger fresh selling pressure, and traders who were waiting for the bounce would need to reassess or exit rather than assume the level will hold a second time.` },
    ],
  },
  {
    id: 'sp-alternation-cycle',
    name: 'S&P Alternation Cycle',
    category: 'Timing & Cycles',
    desc: 'Reads the trading day as five ninety-minute windows alternating between impulse phases and reaction phases.',
    content: [
      `The S&P Alternation Cycle is a framework for reading the trading day as a repeating rhythm rather than a single, undifferentiated session. It divides the day into five ninety-minute windows that alternate between two kinds of behavior: impulse phases, which initiate real directional movement, and reaction phases, which test the strength of whatever move just happened without necessarily resolving anything new. The idea draws on behavioral patterns, arbitrage activity, and the natural ebb and flow of participation across a session, and it's meant to give a short-term trader a structural map of when the market is likely to actually go somewhere versus when it's more likely to simply digest.`,
      `The underlying logic is straightforward once the two phase types are understood. An impulse phase resolves an existing price imbalance and introduces new directional momentum. A reaction phase, by contrast, exists to gauge the strength of that prior move, typically through range-bound, lower-conviction price action that rarely produces a meaningful resolution of its own. Strung together across the day, this produces what the framework describes as a three-thrust, two-reaction cycle: three impulse phases doing the real directional work, separated by two reaction phases that test and confirm (or quietly undermine) what came before.`,
      {
        title: 'The five time zones (Eastern)',
        levels: [
          { label: '9:00–10:30 AM', text: 'OPEN — first impulse. Resolves the overnight imbalance left over from the prior session\'s close, shaped heavily by pre-market positioning and the volatility that comes with the first hour of trading. This phase often sets the tone for everything that follows.', tone: 'accent' },
          { label: '10:30 AM–12:00 PM', text: 'MID-MORNING — first reaction. Tests the strength of the OPEN move, and tends to be choppy or range-bound, rarely producing a meaningful resolution of its own. A trader expecting this phase to trend the way the OPEN did is usually disappointed.', tone: 'muted' },
          { label: '12:00–1:30 PM', text: 'LUNCH — second impulse. Despite lunch\'s reputation as a quiet, low-conviction stretch, this window is actually a key trend-shaping zone. It launches a new impulse that either extends the direction set during the OPEN or reverses it outright, resolving the morning\'s price structure one way or the other.', tone: 'accent' },
          { label: '1:30–3:00 PM', text: 'MID-AFTERNOON — second reaction, mirroring MID-MORNING\'s role. Tests the strength and structure of the LUNCH move through low-volume, countertrend behavior. It rarely resolves anything on its own, but can quietly build the pressure that determines how the final phase of the day unfolds.', tone: 'muted' },
          { label: '3:00–4:30 PM', text: 'CLOSE — third and final impulse. Resolves both prior impulses, the OPEN and the LUNCH, and is typically where institutional volume and positioning show up most heavily. It has no reaction phase within the equities session itself; the market\'s response plays out after hours and overnight through futures markets like Globex.', tone: 'accent' },
        ],
      },
      { heading: 'Reading the cycle' },
      `A few ideas tie the framework together. Each impulse phase digests whatever came before it and introduces fresh directional momentum, while each reaction phase evaluates that impulse without resolving anything new of its own. Timing isn't rigid. A genuinely strong trend can complete well before its ninety-minute window is up, while a weak or unusually volatile session can overshoot the boundary entirely. Major reversals are uncommon during reaction phases specifically, since these windows are built around testing rather than initiating, but when a reaction phase does fail to hold, the resulting move can be explosive precisely because it's unexpected.`,
      `Alignment between impulses is one of the more useful practical signals the framework offers. When the OPEN and LUNCH impulses both point in the same direction, the CLOSE has a high probability of continuing that same strength, since the day's structure has been reinforced twice already. When the impulses disagree — a strong OPEN followed by a weak or reversing LUNCH — the CLOSE is far more likely to turn choppy or reverse outright, since the day never built the kind of aligned conviction that tends to carry through to the final hour.`,
    ],
  },
  {
    id: 'three-day-swing',
    name: 'The 3-Day Swing',
    category: 'Timing & Cycles',
    desc: 'A short-term rhythm across three sessions: an impulse day, a pause day, and a decision day.',
    content: [
      `The 3-day swing is a short-term pattern that captures a recurring rhythm in how price momentum unfolds over a three-session window. It reflects the way market participants typically react to news, positioning, and overbought or oversold conditions, not as a single event but as a short sequence that plays out again and again. Traders use it to time entries and exits, particularly when it's combined with price structure, support and resistance, and volume cues rather than traded on its own.`,
      {
        title: 'The three days',
        levels: [
          { label: 'Day 1 · Impulse', text: 'A strong directional move, often driven by news, earnings, or a technical breakout. It sets the anchor that the rest of the swing is measured against.', tone: 'accent' },
          { label: 'Day 2 · Pause', text: 'A pause or countertrend day, where the market consolidates and digests whatever just happened, frequently forming an inside bar or retracing part of day one\'s move without fully reversing it.', tone: 'muted' },
          { label: 'Day 3 · Decision', text: 'Price either resumes the day one trend or fails and reverses sharply. This is the session traders watch most closely for confirmation of which outcome is actually unfolding.', tone: 'neutral' },
        ],
      },
      `A few characteristics tend to repeat across genuine 3-day swings. The pattern often follows a real catalyst — strong news, an earnings reaction, or a significant economic data release — rather than forming in a vacuum. Volume typically traces a recognizable shape across the three days: a spike on day one as the move gets established, a contraction on day two as the market pauses, and an expansion again on day three as the decision point is reached. The pattern tends to work best when it's aligned with the broader market trend or sector momentum rather than fighting against it, and day two frequently takes the shape of a recognizable structure in its own right — a bullish flag, a bearish pennant, or a simple inside bar. Because of that structure, the 3-day swing is a common setup for breakout traders, gap traders, and reversal scalpers alike, each reading day three's outcome slightly differently depending on their style.`,
      `The trade triggers come directly from how day three resolves. A breakout above day one's high on day three is read as a strong continuation signal, especially when day two formed a clean inside bar beforehand, since that combination shows the pause was genuine consolidation rather than a sign of exhaustion. A failure to break day one's high or low on day three, particularly one that comes with a pickup in volume, is read instead as a reversal setup, since it suggests the market tried to continue the original move and couldn't. Confirmation is typically sought from candlestick patterns, VWAP, or moving averages rather than from the three-day structure alone.`,
      {
        title: 'Four common variations',
        levels: [
          { label: 'Bullish swing', text: 'Up on day one, a pause or dip on day two (often an inside bar), and a breakout above day one\'s high on day three. Trigger: buy the breakout.', tone: 'positive' },
          { label: 'Bearish swing', text: 'The mirror image: down on day one, a pause or bounce on day two, and a breakdown below day one\'s low on day three. Trigger: short the breakdown.', tone: 'negative' },
          { label: 'Fakeout reversal', text: 'Starts like a bullish swing — up on day one, down on day two — but day three fails to resume the original uptrend. Traders read this as an opportunity to fade the weak breakout or take a short against it.', tone: 'negative' },
          { label: 'Double failure', text: 'Both day one and day three fail to hold their respective highs or lows. Considered a higher-probability reversal trade, since it shows the market struggling to sustain direction on both ends of the pattern rather than just one.', tone: 'accent' },
        ],
      },
    ],
  },
  {
    id: 'intraday-tendencies',
    name: 'Intraday Tendencies',
    category: 'Timing & Cycles',
    desc: 'How the character of price action shifts hour by hour as retail traders, institutions, and algorithms dominate different windows of the day.',
    content: [
      `Beyond candlestick patterns and multi-day structures, a session also tends to move through a recognizable sequence of behavioral phases over the course of a single trading day. These intraday tendencies aren't a formal technical indicator so much as an accumulated body of observation about how different types of participants — retail traders, institutions, algorithms — dominate different windows of the day, and how that shifting mix of participants changes the character of price action hour by hour. Reading the clock alongside the chart is part of what separates a trader who understands when a setup is more or less likely to work from one who treats every hour of the session the same.`,
      { heading: 'The first hour · 9:30–10:30 AM ET' },
      `The opening hour is sometimes called the gauntlet, and for good reason. Public participation dominates here, and with it comes some of the most emotional and reactive trading of the entire day. This single hour can account for as much as 60 percent of total daily volume, driven by overnight positioning unwinding and whatever pre-market catalysts shaped expectations heading into the open. The high and low established during this hour matter well beyond the hour itself, forming a range that frequently acts as dynamic support and resistance for the rest of the session.`,
      {
        title: 'Key moments inside the first hour',
        levels: [
          { label: '9:40–9:45 AM', text: 'The third-bar reversal. On the third five-minute candle of the session, a common reversal pattern tends to appear — a test and rejection of the opening move, showing the aggressive early buyers or sellers are running out of conviction. It works best with supporting evidence: a gap open outside the previous day\'s range, divergence on the NYSE TICK or otherwise weak volume confirmation, or an outright failure to hold the direction the gap initially suggested.', tone: 'neutral' },
          { label: '10:00 AM', text: 'The fade zone. A reversal attempt against the morning\'s initial trend frequently shows up here, sometimes triggered by a scheduled economic release such as JOLTS, PMI, or Consumer Confidence. If no reversal materializes, that\'s itself informative — the morning trend likely has enough strength to persist.', tone: 'neutral' },
          { label: '10:20 AM', text: 'The trend decision impulse. The final fifteen minutes of the first hour often produce a push that breaks the first hour\'s range outright — a common entry point for swing traders and systematic breakout strategies. Watch for a clean break in one direction versus the failure of whatever setup formed earlier in the hour.', tone: 'accent' },
        ],
      },
      { heading: 'Midday · 10:30 AM–1:30 PM ET' },
      `As the first hour's retail-driven activity fades, institutions take over a noticeably quieter period sometimes called the pros' time. Volume and volatility both contract, spreads tighten, and this window is generally considered a more deliberate time to place swing trades, manage existing risk, and enter positions with more measured sizing than the opening hour would allow. The first hour's range frequently contains price throughout this period, and a breakout that shows weak follow-through during this window is often read as an institutional trap rather than a genuine move. Fades against major levels also tend to become more reliable here, particularly once the morning's trend has clearly lost momentum.`,
      `A smaller but useful pivot point sits between 11:00 and 11:30 AM. If the first hour's range failed to produce any real resolution, this window can trigger a fresh trend initiation. If price is still stuck inside that range by this point, the more likely outcome is continued chop until after lunch.`,
      { heading: 'Lunchtime · 11:30 AM–1:30 PM ET' },
      `This stretch carries a blunt piece of trading folklore: trust nothing you see or hear. As professional participants step away, lower-conviction algorithms and retail flow take over, and the result is a high rate of false breakouts, false breakdowns, and outright stop-hunting. It's often a good window to exit morning trades into whatever favorable volatility shows up, but a poor window to initiate new ones. New positions during lunch are generally only justified when the trend is clean and persistent and there's confirmed structure behind it — genuine higher highs and higher lows backed by real volume — since TICK extremes and breadth divergence both become considerably less reliable signals during this period.`,
      { heading: 'Early afternoon · 1:30–3:00 PM ET' },
      `Participation resumes as the session moves into early afternoon. If the morning trend was clear and lunch stayed quiet, this window often sets up a continuation of that same move, and institutional orders frequently re-enter here to begin positioning ahead of the close. Price often tries to expand beyond the first hour's range again during this stretch, and volume tends to build gradually as the session approaches 2:30 PM.`,
      { heading: 'The 2:30 PM zone' },
      `Around 2:30 PM, a bias toward profit-taking often shows up, especially following an uptrend, and it's loosely tied to the bond market's 3:00 PM close, which can trigger shifts in equity positioning as that connection unwinds. If selling pressure fails to materialize at this point, buyers sometimes return aggressively instead. Fading rallies into this zone is a common approach, though only in the absence of strong TICK readings and volume that would confirm a genuine breakout rather than a fade setup. This window is also when less charitable observers suggest some participants may attempt to influence the tape ahead of the final-hour push, and it's worth watching high-beta names and ETFs in particular for early signs of reversal.`,
      { heading: 'The last hour · 3:00–4:00 PM ET' },
      `Once credit markets close for the day, equities are freed to trade somewhat more independently, and the result is often a surge in programmatic buy and sell activity, along with mutual fund rebalancing flows, that can produce sharp, institutionally-driven swings. The 3:00 to 3:30 PM window tends to behave as a trend continuation zone. If strength has persisted through the afternoon, this is often the stretch where it carries through toward the close. The final half hour, from 3:30 to 4:00 PM, is considerably harder to read, with price action growing noisier and more emotionally driven as the session winds down.`,
      {
        title: 'Into the close',
        levels: [
          { label: 'Before 3:30 PM', text: 'Close out intraday trades where possible.', tone: 'neutral' },
          { label: 'Swing positions', text: 'Adjust using VWAP and overall trend alignment as the close approaches.', tone: 'neutral' },
          { label: 'Final 10 minutes', text: 'Avoid initiating brand-new positions unless they\'re specifically part of a deliberate end-of-day strategy.', tone: 'negative' },
        ],
      },
      `As with the S&P Alternation Cycle and the 3-Day Swing, it's worth noting that this framework is an informal, trader-accumulated body of observation rather than a formally standardized indicator, and the exact timing of these windows can shift depending on the day's news flow, volatility regime, and overall market conditions.`,
    ],
  },
];
