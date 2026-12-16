import React from 'react';
import { useParams } from 'react-router-dom';
import SocialChart from '../../components/social-chart/social-chart.component';
import DetailPanel from '../../components/detail-panel/detail-panel.component';

const AssetPage = () => {
  const { id } = useParams();
  // key={id} remounts the panels when navigating between assets,
  // since they copy the id into their state on construction.
  return (
    <div className='homepage' key={id}>
      <h1>{id}</h1>
      <DetailPanel id={id} />
      <SocialChart id={id} />
    </div>
  );
};

export default AssetPage;
