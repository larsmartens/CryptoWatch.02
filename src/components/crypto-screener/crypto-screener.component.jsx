import React from 'react';
import { CryptocurrencyMarket } from 'react-tradingview-embed';

import './crypto-screener.styles.scss';

const SCREENER_PROPS = {
  width: '100%',
  height: '700',
  colorTheme: 'dark',
  defaultColumn: 'performance'
};

const Screener = React.memo(() => (
  <div className='screener'>
    <CryptocurrencyMarket widgetProps={SCREENER_PROPS} />
  </div>
));

export default Screener;
