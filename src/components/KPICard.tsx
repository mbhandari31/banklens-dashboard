import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import type { KPICard as KPICardType } from '../types';

interface KPICardProps {
  data: KPICardType;
}

export function KPICard({ data }: KPICardProps) {
  const { title, value, change, changeType, subtitle } = data;

  const getChangeIcon = () => {
    if (changeType === 'positive') return <TrendingUp size={14} />;
    if (changeType === 'negative') return <TrendingDown size={14} />;
    return <Minus size={14} />;
  };

  const formatChange = () => {
    const prefix = change > 0 ? '+' : '';
    return `${prefix}${change}%`;
  };

  return (
    <div className="kpi-card">
      <div className="kpi-header">
        <span className="kpi-title">{title}</span>
      </div>
      <div className="kpi-value">{value}</div>
      <div className="kpi-footer">
        <span className={`kpi-change ${changeType}`}>
          {getChangeIcon()}
          {formatChange()}
        </span>
        {subtitle && <span className="kpi-subtitle">{subtitle}</span>}
      </div>
    </div>
  );
}
