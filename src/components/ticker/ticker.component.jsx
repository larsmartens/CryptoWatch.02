import React from 'react';
import { TickerTape } from 'react-tradingview-embed';

// Module-level constant: the widget re-injects its script whenever the
// props object changes identity.
const TICKER_PROPS = {
  showSymbolLogo: true,
  isTransparent: false,
  displayMode: 'adaptive',
  colorTheme: 'dark',
  symbols: [
    { proName: 'BITSTAMP:ETHUSD', title: 'ETH/USD' },
    { proName: 'BITSTAMP:BTCUSD', title: 'BTC/USD' },
    { proName: 'BINANCE:BNBUSDT', title: 'BNB/USDT' },
    { proName: 'BINANCE:ADAUSD', title: 'ADA/USD' },
    { proName: 'BINANCE:DOTUSDT', title: 'DOT/USDT' },
    { proName: 'BINANCE:UNIUSDT', title: 'UNI/USDT' }
  ]
};

// memo: the widget creates a new ref on every render and would reload
// the TradingView script each time the App re-renders.
const Ticker = React.memo(() => (
  <div className='homepage'>
    <TickerTape widgetProps={TICKER_PROPS} />
  </div>
));

export default Ticker;
