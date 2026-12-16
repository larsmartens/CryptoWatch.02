import React from 'react';
import { AdvancedChart } from "react-tradingview-embed";
import FirstChart from '../../components/firstchart/first-chart.components';

// studies is not a typed prop of AdvancedChart, so it goes through widgetPropsAny.
const CHART_STUDIES = {
  studies: [
    "MACD@tv-basicstudies",
    "StochasticRSI@tv-basicstudies",
    "TripleEMA@tv-basicstudies"
  ]
};

class SocialChart extends React.Component {
    constructor(props) {
      super(props);
  
      this.state = {
        id: this.props.id
      }

      // Created once: the widget reloads its script whenever the props object changes.
      // Layout values match what react-tradingview-embed 1.x sent for this chart.
      this.chartProps = {
        symbol: this.state.id.replace(/['"]+/g, '') + "USD" || 'BTCUSD',
        interval: "1D",
        range: "ytd",
        style: "1",
        theme: "dark",
        width: "100%",
        height: 610,
        toolbar_bg: "#f1f3f6",
        allow_symbol_change: true,
        container_id: "advanced-chart-" + this.state.id
      };
    }
  
      
      componentDidMount() {
            // console.log(this.state.id)
    }
    render() {
      return (
        <div>
          <div>
        <AdvancedChart
                widgetProps={this.chartProps}
                widgetPropsAny={CHART_STUDIES}
              />
              <div>
                  <div>
            <FirstChart id={this.state.id}/>
         
            </div>
              </div>
        </div>
        </div>
  
      );
    }
  }
  
  export default SocialChart;
  