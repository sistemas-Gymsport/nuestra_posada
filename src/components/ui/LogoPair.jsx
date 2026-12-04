import { memo } from 'react';
import { eventConfig } from '../../config/eventConfig';

const LogoPair = memo(function LogoPair({ size = 'md', priority = false, className = '', reveal }) {
  const { primary, partner } = eventConfig.companies;
  const loading = priority ? 'eager' : 'lazy';
  return (
    <div className={`logo-pair logo-pair--${size} ${className}`} data-reveal={reveal}>
      <span className="logo-plaque logo-plaque--gs">
        <img src={primary.logo} width={primary.width} height={primary.height} alt={primary.alt} loading={loading} decoding="async" fetchPriority={priority ? 'high' : undefined} />
      </span>
      <span className="logo-pair__amp" aria-hidden="true">&amp;</span>
      <span className="logo-plaque logo-plaque--geo">
        <img src={partner.logo} width={partner.width} height={partner.height} alt={partner.alt} loading={loading} decoding="async" fetchPriority={priority ? 'high' : undefined} />
      </span>
    </div>
  );
});

export default LogoPair;
