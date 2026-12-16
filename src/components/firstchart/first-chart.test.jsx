import React from 'react';
import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, cleanup, waitFor } from '@testing-library/react';

import FirstChart from './first-chart.components';

// react-vis sizes FlexibleXYPlot from the container; jsdom reports 0 by default.
const realRect = Element.prototype.getBoundingClientRect;

describe('FirstChart', () => {
  afterEach(() => {
    cleanup();
    Element.prototype.getBoundingClientRect = realRect;
    vi.unstubAllGlobals();
  });

  it('renders both axes once chart data has loaded', async () => {
    Element.prototype.getBoundingClientRect = () => ({ width: 720, height: 350, top: 0, left: 0, right: 720, bottom: 350 });
    const timeSeries = [0, 1, 2].map(i => ({
      time: 1700000000 + i * 86400,
      market_cap: 1e12 + i * 1e10,
      market_cap_global: 2.5e12,
      market_dominance: 40 + i,
      social_score: 1e6,
      social_dominance: 30
    }));
    vi.stubGlobal('fetch', vi.fn(async url => ({
      json: async () => (String(url).includes('data=feeds') ? { data: [] } : { data: [{ timeSeries }] })
    })));

    const { container } = render(<FirstChart id='BTC' />);

    await waitFor(() => {
      expect(container.querySelectorAll('.rv-xy-plot__axis--horizontal')).toHaveLength(1);
      expect(container.querySelectorAll('.rv-xy-plot__axis--vertical')).toHaveLength(1);
    });
  });
});
