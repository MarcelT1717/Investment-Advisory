import {
  CandlestickChart, TrendingUp, Layers, Compass,
} from 'lucide-react';

export { marketConcepts, marketConceptCategories } from './marketConceptsData';

// Categories shown in AcademyExplorer's sidebar (embedded on /insights and
// standalone at /insights/market-intelligence). status: 'coming-soon'
// renders as a locked, non-expandable row until that category is built out.
export const academyCategories = [
  {
    id: 'chart-patterns',
    icon: CandlestickChart,
    title: 'Chart Patterns',
    desc: 'Recognize the recurring price formations traders watch for — from cups, flags, and triangles to single- and multi-candle signals.',
    count: '11 patterns',
    status: 'available',
  },
  {
    id: 'technical-indicators',
    icon: TrendingUp,
    title: 'Technical Indicators',
    desc: 'The trend and volatility tools used to read trend strength, direction, and stretched price — from the ADX to Bollinger Bands.',
    count: '3 indicators',
    status: 'available',
  },
  {
    id: 'price-action-tools',
    icon: Layers,
    title: 'Price Action Tools',
    desc: 'The concepts institutional and "smart money" traders use to read price directly — fair value gaps, balanced price ranges, and the zones where price tends to react.',
    count: `${3} tools`,
    status: 'available',
  },
  {
    id: 'market-concepts',
    icon: Compass,
    title: 'Market Concepts',
    desc: 'The broader frameworks behind the chart — options risk, institutional market structure, and how the trading day tends to unfold.',
    count: '6 concepts',
    status: 'available',
  },
];

// Browsed via AcademyExplorer's sidebar, grouped by `type` (see
// chartPatternTypes). Each entry carries a real annotated chart (`image`)
// and long-form `content` — same block format as technicalIndicators.
export const chartPatterns = [
  {
    id: 'cup-handle',
    name: 'Cup & Handle',
    type: 'Continuation',
    difficulty: 'Intermediate',
    image: '/images/cup-and-handle.png',
    imageAlt: 'Uptrend that pulls back into a rounded cup, climbs back to the prior peak, forms a small downward-sloping handle, then breaks above the resistance line',
    description: 'A bullish continuation pattern shaped like a teacup — a rounded "cup" followed by a small "handle" off the right side, then a breakout to new highs.',
    content: [
      'The cup and handle is a bullish continuation pattern. On a chart it looks like a teacup: a rounded "cup" followed by a small "handle" off the right side. It shows up inside an existing uptrend. The cup marks a period of consolidation, and the handle is a brief pullback that comes right before a breakout to new highs.',
      'The cup starts from a peak in the original uptrend. Price pulls back and curves down to a rounded bottom, then climbs back up toward the level of the starting peak. The rounded shape matters. It shows selling pressure fading gradually and buyers steadily taking control, rather than a sharp V-shaped bounce. As a rule of thumb, the cup dips about 15% to 50% from the peak, and that depth is what traders look for. A decline of more than 50% from the peak invalidates the pattern.',
      'Once price climbs back near the old peak, it usually stalls and pulls back slightly, which forms the handle. The handle typically drifts downward in a small channel, and it is the last pause before the breakout. The upper line of that channel is the resistance level traders watch.',
      {
        title: 'Entries come in two stages',
        levels: [
          { label: '1 · Handle breakout', text: 'A buy when price clears the upper resistance line of the handle, which serves as the trigger line for the first order.', tone: 'positive' },
          { label: '2 · Peak breakout', text: 'A buy on the breakout of the initial peak, the level where the cup began. A move through that peak is read as confirmation that the original uptrend has resumed and new highs should follow.', tone: 'positive' },
        ],
      },
    ],
  },
  {
    id: 'ascending-triangle',
    name: 'Ascending Triangle',
    type: 'Continuation',
    difficulty: 'Beginner',
    image: '/images/ascending_triangle.png',
    imageAlt: 'Uptrend consolidating between a flat resistance line at 110 and a rising support line of higher lows, then breaking out above resistance',
    description: 'A bullish continuation pattern formed by a flat resistance line and a rising support line of higher lows, resolving in a breakout above the flat top.',
    content: [
      'An ascending triangle is a continuation pattern built from two converging trendlines — a rising line of support along the bottom, connecting a series of higher lows, and a flat, horizontal line of resistance along the top, connecting a series of roughly equal highs. The shape itself tells the story: buyers are growing more aggressive, willing to step in and bid the price higher with each pullback, while sellers keep defending the exact same ceiling. That\'s a tug-of-war that tends to resolve in the buyers\' favor.',
      'The pattern typically forms as a consolidation within an existing uptrend, though it can also appear as a standalone base.',
      {
        title: 'How to identify one',
        levels: [
          { label: 'Rising support', text: 'At least two to three rising valleys (higher lows) that can be connected with a trendline sloping upward.', tone: 'positive' },
          { label: 'Flat resistance', text: 'At least two to three prior highs that line up closely enough to be connected with a flat, horizontal line.', tone: 'neutral' },
        ],
      },
      'The more times price tests that horizontal resistance without breaking through, the more significant the eventual breakout tends to be — each failed attempt adds pressure, like a spring being compressed tighter with every test.',
      'The trade itself is straightforward: traders wait for price to break above the flat top and, ideally, hold above it rather than immediately falling back inside the pattern. That breakout and hold is read as confirmation that buyers have finally overwhelmed the sellers defending that resistance level, and it\'s typically treated as a signal to enter long, with a stop placed back below the most recent higher low or the broken resistance line itself.',
    ],
  },
  {
    id: 'bull-flag',
    name: 'Bull Flag (High Tight)',
    type: 'Continuation',
    difficulty: 'Intermediate',
    image: '/images/bull-flag-high-tight.png',
    imageAlt: 'A sharp four-candle rally forming the flag pole, followed by a tight downward-sloping channel, then a breakout as the uptrend resumes',
    description: 'A continuation pattern that signals a pause inside an existing uptrend: a sharp rally (the pole), a tight consolidation (the flag), then another move higher.',
    content: [
      'A bull flag is a continuation pattern that signals a pause inside an existing uptrend, not a reversal. It forms in three stages: a sharp price rise, a period of consolidation, and then another move higher once the consolidation resolves. The name comes from the shape on the chart, with the steep rise as the pole and the consolidation as the flag hanging off it.',
      {
        title: 'Anatomy of the pattern',
        levels: [
          { label: 'The pole', text: 'What separates a real bull flag from ordinary sideways trading, and it has to come first. A valid pole is a strong, decisive advance, usually at least three large consecutive daily closes higher, which shows buyers were firmly in control before the pause began. Without a pole like that, a sideways consolidation is just a sideways consolidation.', tone: 'positive' },
          { label: 'The flag', text: 'Typically a downward-sloping channel, or a small triangle, bounded either by two roughly parallel trendlines or by a series of lower highs and higher lows that narrow toward each other. Price should stay inside those boundaries as it bounces back and forth.', tone: 'negative' },
          { label: 'Volume', text: 'Should diminish through the consolidation. That drying-up is a meaningful confirmation, because it suggests the pullback comes from a lack of selling conviction rather than real distribution — the setup that tends to precede a continuation instead of a reversal.', tone: 'neutral' },
        ],
      },
      'The "high and tight" version is considered the strongest form. It pairs an unusually steep pole with a flag that stays shallow and orderly relative to the size of that move, bouncing repeatedly inside a narrow price range instead of giving back much of the advance. A pole that steep with a pullback that small suggests buyers barely paused before resuming.',
      'Traders generally act on a break above the flag\'s upper boundary, ideally on a pickup in volume that confirms the consolidation is over. A stop is commonly placed below the flag\'s lower boundary or the most recent swing low inside the flag, since a break down through that level would invalidate the pattern.',
    ],
  },
  {
    id: 'dragonfly-doji',
    name: 'Dragonfly Doji',
    type: 'Candlestick',
    difficulty: 'Beginner',
    image: '/images/dragonfly-doji.png',
    imageAlt: 'Downtrend of red candles ending in a T-shaped dragonfly doji with a long lower wick, followed by green candles reversing higher',
    description: 'A bullish reversal candle found at the bottom of a downtrend, shaped like a "T" — a long lower shadow with almost no body and almost no upper wick.',
    content: [
      'A dragonfly doji is a reversal pattern found at the bottom of a downtrend, shaped like a "T" — a long lower shadow with almost no body and almost no upper wick. It forms when the open, high, and close all land at roughly the same price, meaning sellers pushed the market sharply lower during the session, only for buyers to step in and drive price all the way back to where it started.',
      'That long lower shadow tells the real story: the market tested where demand was hiding, found it, and got rejected. It\'s read as a signal that selling pressure may be exhausted and a new uptrend could be forming — traders looking to act on it typically wait for a break above the top of the candle before entering long, rather than trading the doji itself.',
      'It\'s worth noting the dragonfly doji is relatively rare, and on its own it isn\'t a reliable signal — like most single-candle patterns, it carries far more weight when it shows up alongside other confirmation, such as support nearby or a pickup in volume.',
    ],
  },
  {
    id: 'gravestone-doji',
    name: 'Gravestone Doji',
    type: 'Candlestick',
    difficulty: 'Beginner',
    image: '/images/gravestone-doji.png',
    imageAlt: 'Uptrend of green candles ending in an upside-down-T gravestone doji with a long upper wick, followed by red candles reversing lower',
    description: 'The bearish mirror of the dragonfly, found at the top of an uptrend — a long upper shadow with almost no body and almost no lower wick.',
    content: [
      'A gravestone doji is the mirror image of the dragonfly — a bearish reversal pattern found at the top of an uptrend. It\'s shaped like an upside-down "T": a long upper shadow with almost no body and almost no lower wick. It forms when the open, low, and close all land at roughly the same price, meaning buyers pushed the market sharply higher during the session, only for sellers to step in and drag price all the way back down to where it started.',
      'That long upper shadow tells the story: the market tested how far buyers were willing to pay, found the ceiling, and got rejected. It\'s read as a sign that buying pressure may be exhausted and a reversal to the downside could be forming — traders often use it to look for short entries or to exit existing long positions, especially when the pattern shows up after a sustained rally and is followed by confirming bearish candles.',
      'Like its bullish counterpart, the gravestone doji is relatively uncommon and isn\'t a reliable signal in isolation — it carries the most weight when it appears at a clear resistance level or is confirmed by the candles that follow.',
    ],
  },
  {
    id: 'long-legged-doji',
    name: 'Long-Legged Doji',
    type: 'Candlestick',
    difficulty: 'Beginner',
    image: '/images/long-legged-doji.png',
    imageAlt: 'Uptrend that stalls at a cross-shaped long-legged doji with long wicks above and below, after which price drifts lower',
    description: 'The clearest expression of indecision in candlestick charting — little or no body, with long shadows extending both above and below.',
    content: [
      'The long-legged doji is the clearest expression of indecision in candlestick charting. The open and close land almost exactly together, leaving little or no body, while long shadows extend both above and below — giving the candle the shape of a plus sign or cross. Where the dragonfly and gravestone dojis show a one-sided rejection, the long-legged doji shows both sides fighting for control and neither side winning.',
      {
        title: 'Context determines the read',
        levels: [
          { label: 'After an uptrend', text: 'Treated as a potential bearish reversal — buyers pushed price up and down but couldn\'t hold the highs, a sign the uptrend may be losing steam.', tone: 'negative' },
          { label: 'After a downtrend', text: 'Read as a potential bullish reversal, for the mirror-image reason: sellers tried to press price lower but couldn\'t hold it down.', tone: 'positive' },
        ],
      },
      'What the pattern really captures is equilibrium — buying and selling pressure have reached a standstill. On its own, that doesn\'t guarantee a reversal; it simply tells traders the trend has lost the conviction it had, and what happens on the next few candles usually decides which way the market resolves.',
    ],
  },
  {
    id: 'four-price-doji',
    name: 'Four Price Doji',
    type: 'Candlestick',
    difficulty: 'Beginner',
    image: '/images/four-price-doji.png',
    imageAlt: 'A row of small candles with one flat horizontal line circled — a four price doji where open, high, low and close are identical',
    description: 'The rarest member of the doji family — open, high, low, and close all print at the same price, leaving a single flat line.',
    content: [
      'The four-price doji is the rarest and most extreme member of the doji family. In a single trading period, the open, high, low, and close all print at the same price, so there\'s no body and no wicks to draw — just a thin horizontal line, sometimes described as looking like a minus sign on the chart.',
      'It forms when a security trades in an essentially unchanged price for the entire session, which almost always points to extremely thin volume — pre-market and after-hours sessions, illiquid tickers, or very short timeframes where little trading actually takes place. On a standard daily chart of an actively traded stock, it\'s a genuine rarity.',
      'Because it reflects a complete stalemate rather than a fight between buyers and sellers, the four-price doji is one of the weaker signals in candlestick analysis. If it shows up in the middle of an active trend, it can be read as a pause — or, if the market genuinely stalls there, as an early hint of exhaustion — but on its own it isn\'t enough to act on. Most traders treat it as background noise unless it\'s followed by a decisive candle that confirms a breakout in one direction.',
      'For that reason, this pattern calls for patience rather than a trade. If it does appear at a meaningful level, the standard approach is to wait for confirmation from the next candle before entering, and to place a stop just beyond that confirmation candle (or the doji\'s price level) rather than trading the doji itself. It\'s also worth treating a four-price doji as a liquidity warning — a flat line like this in what should be an active market can mean wider spreads and higher slippage risk, not just market indecision.',
    ],
  },
  {
    id: 'morning-star-doji',
    name: 'Morning Star Doji',
    type: 'Candlestick',
    difficulty: 'Intermediate',
    image: '/images/morning-star-doji.png',
    imageAlt: 'Downtrend ending in three boxed candles — a long bearish candle, a doji, and a long bullish candle — followed by a reversal higher',
    description: 'A three-candle bullish reversal pattern at the bottom of a downtrend: a long bearish candle, a doji, then a long bullish candle closing back into the first.',
    content: [
      'The Morning Star Doji is a three-candle bullish reversal pattern that shows up at the bottom of a downtrend, and it\'s one of the more reliable reversal signals in candlestick analysis precisely because it captures the full emotional arc of a trend running out of steam.',
      {
        title: 'The three candles',
        levels: [
          { label: '1 · Bearish', text: 'A long, decisive bearish candle — sellers firmly in control, closing near the lows.', tone: 'negative' },
          { label: '2 · Doji', text: 'Open and close nearly equal, often gapping down from the first candle\'s close, reflecting a market that has stalled. Neither buyers nor sellers can push price meaningfully in either direction — the selling pressure that defined the prior candle has effectively vanished.', tone: 'neutral' },
          { label: '3 · Bullish', text: 'A long bullish candle that opens above the doji and closes well back into the body of that first bearish candle, confirming that buyers have decisively taken over.', tone: 'positive' },
        ],
      },
      'Read together, the three candles tell a story: dominance, hesitation, and reversal. That\'s what makes the doji version more reliable than the standard Morning Star — the pause is more pronounced, and the higher the indecision built into that middle candle, the more convincing the turn tends to be. For the pattern to mean anything, though, it has to appear after a clear, established downtrend; the same three candles showing up in a sideways or already-rising market don\'t carry the same significance.',
      'In practice, traders typically wait for the third candle to close before acting, ideally near a level of known support. A stop can be placed just below the third candle\'s low for a tighter risk profile, or below the doji\'s low for more room. As with any single-pattern signal, confidence increases with confirmation — a breakout above nearby resistance, a pickup in volume on the reversal candles, or bullish follow-through in the sessions after. On its own, a Morning Star Doji can occasionally turn out to be nothing more than a pause before the downtrend resumes, so it\'s best treated as a signal to watch closely rather than an automatic trade.',
    ],
  },
  {
    id: 'engulfing',
    name: 'Engulfing Candle',
    type: 'Candlestick',
    difficulty: 'Beginner',
    image: '/images/bullish_engulfing_candle.png',
    imageAlt: 'A small bearish candle followed by a larger bullish candle that opens below its close and closes above its open, engulfing its body',
    description: 'A two-candle reversal pattern where a larger candle\'s body completely covers, or "engulfs," the body of the smaller candle before it.',
    content: [
      'An engulfing candle is a two-candle reversal pattern where a larger candle\'s body completely covers, or "engulfs," the body of the smaller candle that came before it. That size difference is the whole story — one session\'s price action is swallowed entirely by the next, and that shift in scale is read as a shift in who\'s in control of the market.',
      {
        title: 'Bullish vs. bearish',
        levels: [
          { label: 'Bullish engulfing', text: 'A small bearish candle is immediately followed by a larger bullish candle whose body fully engulfs it — the new candle opens at or below the prior candle\'s close, then closes above the prior candle\'s open. Appearing after a downtrend, it points to a potential reversal to the upside: sellers pushed price down, then buyers stepped in hard enough to erase the entire prior session and then some.', tone: 'positive' },
          { label: 'Bearish engulfing', text: 'The mirror image — a small bullish candle followed by a larger bearish candle that swallows it whole — and carries the same logic in reverse when it shows up after an uptrend.', tone: 'negative' },
        ],
      },
      'Traders who act on a bullish engulfing candle typically enter a long position at the open of the candle that follows it, rather than during the engulfing candle itself.',
      'Size matters here more than in most candlestick patterns. A large engulfing candle relative to the one it swallows reflects a stronger, more decisive shift in sentiment and carries more weight as a reversal signal. A marginal or barely-engulfing candle is a weaker signal and more prone to failing.',
    ],
  },
  {
    id: 'outside-bar',
    name: 'Outside Bar',
    type: 'Candlestick',
    difficulty: 'Advanced',
    image: '/images/outside-bar.png',
    imageAlt: 'A large red outside bar whose high and low exceed the prior bar, followed by a bullish bar with a dashed buy-trigger line above its high',
    description: 'A bar whose high is above the previous bar\'s high and whose low is below the previous bar\'s low, engulfing the entire bar before it.',
    content: [
      'An outside bar forms when the current bar\'s high sits above the previous bar\'s high and its low sits below the previous bar\'s low, meaning the entire bar engulfs the one before it. That increased range shows both bulls and bears were willing to be aggressive within the same bar, but where the bar actually closes determines what that aggression really meant.',
      {
        title: 'Reading the close',
        levels: [
          { label: 'Near the middle', text: 'Neither side really won, and despite the large range, the bar functions as little more than a one-bar trading range.', tone: 'muted' },
          { label: 'Near an extreme', text: 'One side did win, and the bar can behave like a genuine reversal bar or trend bar in that direction.', tone: 'accent' },
        ],
      },
      'Because an outside bar shows real participation from both sides, it\'s treated as a setup bar for a breakout in either direction. The standard approach is to place entry stops both above and below the bar. Once one side fills, the other unfilled stop is typically doubled in size and converted into a reversal order, so that if the first breakout fails, the position flips rather than simply stopping out. There are also situations where a trader enters on the outside bar itself rather than waiting for either breakout, specifically when it\'s clear that traders on one side are trapped, which tends to happen most reliably after a strong preceding move.',
      'Context decides whether an outside bar is worth trading at all. When it shows up as the second entry in a strong reversal, following a trendline break or a trend channel line overshoot, it can make an excellent entry bar, since it confirms the reversal with real two-sided participation right at the turn. When it forms in the middle of an established trading range, it\'s generally meaningless on its own and shouldn\'t be used to generate a trade, unless it\'s followed by a small bar forming near the bar\'s high or low, which can set up a fade back toward the opposite end of the range. An outside bar inside a trading range also reveals something about the balance of the market itself: both sides are essentially agreeing to sell near the top of the range and buy near the bottom, each expecting price to travel back toward the opposite extreme of the bar, which is part of what keeps a range intact.',
      'When the bar immediately following an outside bar is an inside bar, the three-bar sequence — inside, outside, inside — is called an ioi pattern, and it sets up a potential entry in the direction the final inside bar eventually breaks out of. As with any setup, context still matters more than the shape itself: the entry is only worth taking if there\'s real reason to believe the market can travel far enough to reach a profit target. An ioi pattern forming at a new swing high, for example, can make a downside breakout an attractive short, since it often functions as a second entry, with the low of the outside bar effectively serving as the first entry point that already tested that direction.',
      'Not every ioi pattern is tradable, though. If the pattern forms inside choppy, directionless price action often called Barb Wire — particularly when the inside bar is large and sits near the center of the outside bar rather than toward one edge — it\'s generally better to wait for a cleaner, stronger setup rather than force a trade on the ioi alone.',
    ],
  },
  {
    id: 'ii-pattern',
    name: 'ii Pattern',
    type: 'Candlestick',
    difficulty: 'Advanced',
    image: '/images/ii-pattern.png',
    imageAlt: 'A large parent bar followed by two progressively smaller inside bars within its range, then a green breakout bar closing above the parent bar\'s high',
    description: 'Two inside bars in a row, the second sitting inside the first and matching its size or smaller — two consecutive contractions in range.',
    content: [
      'An ii pattern is built from two inside bars in a row, with the second sitting inside the first and matching its size or smaller. It\'s a sharper, more specific version of the ordinary inside bar setup: instead of just one small bar inside a larger one, there are two consecutive contractions, each tighter than the one before. A three-bar version, an iii pattern, is considered even stronger, since three straight contractions show an even more extreme squeeze in range.',
      'Context is what gives the pattern meaning. An inside bar showing up after a swing move can mark the end of that swing, particularly when its close runs against the prevailing trend and other supporting signals are present — a trendline, a trend channel line overshoot, a High 2 or Low 2 setup, or a new swing high forming within a trading range. An ii pattern carries that same logic, just with more conviction behind it, because two tightening bars in a row show both sides of the market losing energy at the same time, right at a point where the trend may already be vulnerable.',
      'What the pattern really represents is a moment of balance. By the time price has contracted twice in a row, the weaker side has caught up to the stronger side, at least temporarily, and neither the bulls nor the bears have enough left to push convincingly in either direction. That balance is precisely why the pattern tends to produce two very different outcomes depending on which side wins the breakout.',
      {
        title: 'Two breakout outcomes',
        levels: [
          { label: 'With-Trend', text: 'Especially after a long, protracted move or a recent trendline break, a with-trend breakout often turns out to be nothing more than a scalp. It has a real chance of reversing either before or after its profit target is reached — a failure pattern sometimes called a Failed Final Flag, since the ii often forms as the last small flag before a trend genuinely runs out of room.', tone: 'muted' },
          { label: 'Countertrend', text: 'A countertrend breakout, or a reversal that follows a failed with-trend breakout, tends to behave very differently and often leads to a much larger move. Because the ii reflects a genuine, if temporary, balance between buyers and sellers, a decisive countertrend push out of that balance can carry real weight — especially once the side that just took control with the with-trend breakout starts to lose it again.', tone: 'accent' },
        ],
      },
      'That\'s the pattern traders watch for most closely: if the With-Trend side wins the initial breakout, the odds are good the countertrend side will try to take control back shortly after.',
      'Stops on an ii pattern are placed beyond the opposite side of both bars that make up the pattern, not just the second bar, even though the second bar is technically the signal bar. When the two bars are relatively large, a tighter stop just beyond the second bar alone can sometimes be used instead, trading a bit of extra risk of getting stopped out for a smaller initial loss.',
      'Once the entry bar closes, the stop is typically tightened, and many traders will consider reversing the position at one tick beyond the entry bar if the move starts to fail. Failures are common soon after ii breakouts, particularly when the pattern forms in the middle of the day\'s range rather than at a clear extreme, so staying alert to a possible reversal in the next several bars matters as much as the initial entry itself.',
      'One more detail worth knowing: a 5-minute ii pattern is often, structurally, the same thing as a 1-minute double top or double bottom with a pullback, which is itself a reversal pattern. That relationship helps explain why a pattern as small and unassuming as an ii can sometimes set up a genuinely large countertrend move, since underneath the surface it\'s really a well-known reversal structure playing out on a smaller timeframe.',
    ],
  },
];

export const chartPatternTypes = ['Continuation', 'Candlestick'];

// Long-form entries use \`content\`: an ordered list of blocks rendered by
// AcademyExplorer — a plain string is a paragraph, and
// { title, levels: [{ label, text, tone }] } is a labeled reference list
// (tone: 'muted' | 'neutral' | 'positive' | 'negative' | 'accent').
// An optional \`image\` replaces the SVG illustration with a real chart and
// switches the detail panel to a stacked, full-width layout.
export const technicalIndicators = [
  {
    id: 'adx',
    name: 'Average Directional Index (ADX)',
    category: 'Trend',
    image: '/images/adx_indicator_example (1).png',
    imageAlt: 'Candlestick price chart above its ADX, +DI and -DI lines, showing ADX rising through 25 as a range turns into a strong uptrend, then fading as the trend stalls',
    desc: 'Measures how strong a price trend is — not which direction it\'s heading — on a 0–100 scale, with +DI and -DI showing which side is in control.',
    content: [
      'The Average Directional Index measures how strong a price trend is — not which direction it\'s heading. Traders use it to tell the difference between a market that\'s genuinely trending and one that\'s simply chopping sideways, a distinction that matters because trend-following strategies tend to fail badly in choppy conditions.',
      'ADX is plotted as a single line ranging from 0 to 100. Because it\'s non-directional, a rising ADX only tells you the current trend is gaining strength — it says nothing about whether that trend is up or down. Direction comes from two companion lines, +DI and -DI. When +DI sits above -DI, buyers are in control and ADX is measuring the strength of that uptrend; when -DI sits above +DI, sellers are in control instead.',
      {
        title: 'Reading the ADX',
        levels: [
          { label: 'Below 20', text: 'A flat or range-bound market; mean-reversion strategies tend to outperform.', tone: 'muted' },
          { label: '20–25', text: 'A trend may be forming, but confirmation is still needed.', tone: 'neutral' },
          { label: 'Above 25', text: 'The trend is established; trend-following strategies become more reliable.', tone: 'positive' },
          { label: 'Above 50', text: 'A very strong trend, but also an overextended one — worth caution rather than complacency.', tone: 'accent' },
        ],
      },
      'ADX works best paired with a DI crossover: a +DI cross above -DI while ADX climbs past 20–25 is a common signal to watch for long entries; a -DI cross above +DI under the same conditions points to building downside momentum.',
    ],
  },
  {
    id: 'sma',
    name: 'Simple Moving Average (SMA)',
    category: 'Trend',
    image: '/images/sma-chart.png',
    imageAlt: 'Downtrend with price below a falling SMA, a turn where the SMA acts as potential resistance, then an uptrend with price above a rising SMA',
    desc: 'Averages the closing price over a set number of periods to smooth out noise and show the underlying trend direction.',
    content: [
      'A simple moving average smooths out price by calculating the average closing price over a specified number of periods, updating continuously as each new period closes. A 10-day SMA, for example, only ever looks at the 10 most recent closes — each new trading day adds the latest close and drops the oldest one, so the average is always rolling forward with fresh data rather than staying fixed.',
      'Because it filters out the noise of individual candles, the SMA is one of the simplest and most widely used tools for reading trend. The logic is straightforward: when the SMA is sloping upward, the trend is considered up; when it\'s sloping downward, the trend is considered down. Price\'s position relative to the line adds a second layer of confirmation — price trading above a rising SMA is read as bullish, while price trading below a falling SMA is read as bearish.',
      {
        title: 'Choosing the length',
        intro: 'The specific length of the moving average determines what kind of trend it\'s measuring.',
        levels: [
          { label: '200-period', text: 'One of the most widely watched long-term trend proxies in all of technical analysis — when a security is trading above its 200-day average, it\'s broadly considered to be in a long-term uptrend, and vice versa.', tone: 'neutral' },
          { label: '50-period', text: 'Commonly used to gauge the intermediate-term trend, often watched alongside the 200-period average for crossover signals (the "golden cross" and "death cross" are built from exactly this pair).', tone: 'neutral' },
          { label: '10 / 20 / 21', text: 'Shorter SMAs read shorter-term trends and are more sensitive to recent price action, reacting faster but also generating more false signals in choppy markets.', tone: 'neutral' },
        ],
      },
      'The moving average line itself can also act as dynamic support or resistance. In a downtrend, the declining SMA often caps rallies from below, acting as resistance each time price attempts to recover; in an uptrend, the rising SMA often catches pullbacks from above, acting as support each time price dips back toward it.',
    ],
  },
  {
    id: 'bollinger-bands',
    name: 'Bollinger Bands',
    category: 'Volatility',
    image: '/images/bollinger-bands.png',
    imageAlt: 'Candlestick chart with upper and lower Bollinger Bands around a dashed moving average, showing a squeeze, a volatile breakout with wide bands, and a buy signal off the lower band',
    desc: 'Plots bands two standard deviations around a moving average, widening and narrowing as volatility expands or contracts.',
    content: [
      'Bollinger Bands are a volatility indicator built around a moving average, designed to show whether a security is trading toward the expensive or cheap end of its recent range. The indicator consists of three lines: a middle band (typically a 20-period simple moving average), and an upper and lower band each set two standard deviations away from that average. Because standard deviation is a direct measure of volatility, the bands aren\'t fixed in width — they expand and contract on their own as the market\'s behavior changes.',
      'That expansion and contraction is the core of how the indicator is read. When volatility rises, the bands widen apart; when volatility falls, they contract and pull in close to the moving average. A tight contraction is known as a squeeze, and it\'s one of the more reliable warning signs in technical analysis — it doesn\'t predict direction, but it does flag that the market has compressed into an unusually quiet state, and quiet states in price action tend to resolve into a breakout or breakdown rather than persist indefinitely.',
      'The bands also give traders a rough, dynamic read on overbought and oversold conditions. Price pushing up against or beyond the upper band is generally read as overbought — stretched to the high end of its normal range — while price pushing down against or beyond the lower band is read as oversold. Because the bands are relative to the security\'s own recent volatility rather than fixed price levels, this reading adjusts automatically as conditions change, which is part of what makes the indicator useful across very different market environments.',
      {
        title: 'Basic signals',
        levels: [
          { label: 'Buy signal', text: 'Price touches or pierces the lower band and then turns back up toward the middle band — a sign that the oversold extreme may be exhausting itself and a reversal could be forming.', tone: 'positive' },
          { label: 'Sell signal', text: 'Price touches or pierces the upper band and turns back down toward the middle, suggesting the overbought extreme is running out of steam.', tone: 'negative' },
        ],
      },
      'Like any single indicator, Bollinger Band signals are treated as more reliable when they line up with other confirmation — a candlestick reversal pattern at the band, a shift in momentum, or a squeeze that has just started to release.',
    ],
  },
];

export const indicatorCategories = ['Trend', 'Volatility'];

// Price-action / "smart money" concepts — read directly off candles rather
// than a plotted indicator, so each gets its own illustration kind (see
// patternIllustrations.js's 'zones' kind) that layers shaded price zones
// and labeled levels on top of a candle sequence.
export const priceActionTools = [
  {
    id: 'fair-value-gap',
    name: 'Fair Value Gap',
    category: 'Smart Money Concepts',
    description: 'A Fair Value Gap (FVG) is an imbalance left behind when strong buying or selling pressure drives price to move so quickly that it leaves a gap on the chart. Look at a three-candle sequence: if the high of the first candle doesn\'t overlap the low of the third candle, the space between them is the FVG — drawn as a box from the first candle\'s high to the third candle\'s low. Price tends to return to that zone before continuing in the direction of the original move.',
    keyPoints: [
      'When price returns to a bullish FVG, it tends to reverse and rise again — if price falls through the bottom of the zone, the FVG is considered invalid and should no longer be used.',
      'Works best on intraday time frames — 3-minute, 5-minute, and 15-minute charts are the most commonly used.',
      'A common approach: enter as price approaches a previously identified FVG, target the opposite end of the gap, and place a stop-loss beyond the gap\'s furthest point.',
    ],
  },
  {
    id: 'inverse-fair-value-gap',
    name: 'Inverse Fair Value Gap',
    category: 'Smart Money Concepts',
    description: 'An Inverse Fair Value Gap (IFVG) forms when a Fair Value Gap is invalidated — broken by a candle\'s wick or close. Once that happens, the zone flips roles: a bearish FVG that gets broken through becomes a bullish IFVG. Because it marks a broken imbalance rather than a fresh one, an IFVG can signal a shift in the market\'s momentum and a potential trend reversal.',
    keyPoints: [
      'A bullish IFVG starts out as a bearish FVG — once price wicks through or closes through it, that FVG is invalidated and becomes a bullish IFVG.',
      'When price comes back to a bullish IFVG, the zone can be used as an area for potential long trade entries.',
      'If price falls back through the bottom of a bullish IFVG zone, it is invalid and should no longer be used.',
    ],
  },
  {
    id: 'balanced-price-range',
    name: 'Balanced Price Range',
    category: 'Smart Money Concepts',
    description: 'An overlapping area between two Fair Value Gaps (FVGs). To spot one, look for an FVG that overlaps an opposite FVG — the overlapping area between the two becomes the Balanced Price Range (BPR). Because two separate imbalances line up in the same zone, a BPR tends to draw more attention from larger, "smart money" participants than a single FVG on its own.',
    keyPoints: [
      'Use a BPR as an entry area on trend pullbacks — a bullish BPR for long entries in an uptrend, a bearish BPR for short entries in a downtrend.',
      'Before continuing a major move, price frequently retests the BPR — that retest is the key moment to watch for an entry or exit.',
      'A bullish BPR sitting in the discount zone (between the 0 and 0.5 levels of the recent range) is considered a higher-quality long setup.',
      'A common risk framework: set the stop loss beyond the BPR and target roughly a 1:2 risk-to-reward trade on the retest.',
    ],
  },
];

export const priceActionCategories = ['Smart Money Concepts'];
