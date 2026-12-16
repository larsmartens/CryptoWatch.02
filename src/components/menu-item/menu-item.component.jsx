import React from 'react';
import { useNavigate } from 'react-router-dom';

import './menu-item.styles.scss';

const MenuItem = ({ title, imageUrl, size, linkUrl, symbol }) => {
  const navigate = useNavigate();
  return (
    <div
      className={`${size} menu-item`}
      onClick={() => navigate(linkUrl, { state: { title } })}
    >
      <div
        className='background-image'
        style={{
          backgroundImage: `url(${imageUrl})`
        }}
      />
      <div className='content'>
        {title.length > 7 ? <h1 className='title'>{symbol}</h1>: <h1 className='title'>{title.toUpperCase()}</h1>} 
        <span className='subtitle'>{symbol}</span>
      </div>
    </div>
  );
};

export default MenuItem;
