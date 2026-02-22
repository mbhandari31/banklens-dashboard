import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  Legend,
} from 'recharts';
import { AlertTriangle, Shield, Clock, MapPin, CheckCircle, XCircle, Eye } from 'lucide-react';
import { KPICard } from '../KPICard';
import {
  riskKPIs,
  fraudAlerts,
  fraudByBranch,
  fraudByType,
} from '../../data/mockData';

const COLORS = ['#ef4444', '#f59e0b', '#3b82f6', '#8458ED', '#10b981'];

export function RiskDashboard() {
  const openAlerts = fraudAlerts.filter((a) => a.status === 'open');
  const investigatingAlerts = fraudAlerts.filter((a) => a.status === 'investigating');

  // Fake hourly data for fraud trend
  const hourlyFraudData = Array.from({ length: 24 }, (_, i) => ({
    hour: `${i}:00`,
    alerts: Math.floor(Math.random() * 8) + 1,
    amount: Math.floor(Math.random() * 50) + 10,
  }));

  return (
    <div className="dashboard-content">
      {/* KPI Grid */}
      <div className="kpi-grid">
        {riskKPIs.map((kpi, index) => (
          <KPICard key={index} data={kpi} />
        ))}
      </div>

      {/* Live Alerts Section */}
      <div className="charts-grid">
        <div className="chart-card">
          <div className="chart-header">
            <div>
              <h3 className="chart-title">Live Fraud Alerts</h3>
              <p className="chart-subtitle">Requires immediate attention</p>
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <span className="badge badge-danger">{openAlerts.length} Open</span>
              <span className="badge badge-warning">{investigatingAlerts.length} Investigating</span>
            </div>
          </div>
          <div className="alerts-container" style={{ maxHeight: '360px', overflowY: 'auto' }}>
            {fraudAlerts
              .filter((a) => a.status !== 'resolved' && a.status !== 'false_positive')
              .map((alert) => (
                <div
                  key={alert.id}
                  className={`alert-card ${alert.riskScore >= 80 ? 'high' : alert.riskScore >= 60 ? 'medium' : 'low'}`}
                >
                  <div className="alert-icon">
                    <AlertTriangle size={18} />
                  </div>
                  <div className="alert-content">
                    <div className="alert-header">
                      <span className="alert-title">{alert.rule}</span>
                      <span className="alert-amount">₹{(alert.amount / 100000).toFixed(2)} L</span>
                    </div>
                    <p className="alert-description">{alert.description}</p>
                    <div className="alert-meta">
                      <span><Shield size={12} /> Risk: {alert.riskScore}/100</span>
                      <span><MapPin size={12} /> {alert.location}</span>
                      <span><Clock size={12} /> {new Date(alert.timestamp).toLocaleTimeString()}</span>
                    </div>
                    <div style={{ marginTop: '12px', display: 'flex', gap: '8px' }}>
                      <button className="chart-action-btn" style={{ fontSize: '11px', padding: '4px 8px' }}>
                        <Eye size={12} /> Investigate
                      </button>
                      <button className="chart-action-btn" style={{ fontSize: '11px', padding: '4px 8px' }}>
                        <CheckCircle size={12} /> Mark Safe
                      </button>
                      <button className="chart-action-btn" style={{ fontSize: '11px', padding: '4px 8px' }}>
                        <XCircle size={12} /> Escalate
                      </button>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </div>

        <div className="chart-card">
          <div className="chart-header">
            <div>
              <h3 className="chart-title">Fraud by Type</h3>
              <p className="chart-subtitle">Distribution of fraud categories</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={360}>
            <PieChart>
              <Pie
                data={fraudByType}
                cx="50%"
                cy="50%"
                innerRadius={70}
                outerRadius={110}
                paddingAngle={3}
                dataKey="count"
                nameKey="type"
                label={({ name, payload }) => `${String(name || '').split(' ')[0]} ${(payload as { percentage: number })?.percentage || 0}%`}
                labelLine={false}
              >
                {fraudByType.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                formatter={(value, name, props) => [
                  `${value} cases (₹${(props.payload as { amount: number })?.amount || 0} L)`,
                  name,
                ]}
                contentStyle={{
                  backgroundColor: '#fff',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Fraud Trend & Branch Analysis */}
      <div className="charts-grid">
        <div className="chart-card">
          <div className="chart-header">
            <div>
              <h3 className="chart-title">24-Hour Fraud Activity</h3>
              <p className="chart-subtitle">Alerts and amounts by hour</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={hourlyFraudData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="hour" stroke="#6b7280" fontSize={10} interval={3} />
              <YAxis yAxisId="left" stroke="#ef4444" fontSize={12} />
              <YAxis yAxisId="right" orientation="right" stroke="#8458ED" fontSize={12} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#fff',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                }}
              />
              <Line
                yAxisId="left"
                type="monotone"
                dataKey="alerts"
                stroke="#ef4444"
                strokeWidth={2}
                dot={false}
                name="Alerts"
              />
              <Line
                yAxisId="right"
                type="monotone"
                dataKey="amount"
                stroke="#8458ED"
                strokeWidth={2}
                dot={false}
                name="Amount (L)"
              />
              <Legend />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <div className="chart-header">
            <div>
              <h3 className="chart-title">Fraud by Branch</h3>
              <p className="chart-subtitle">MTD comparison</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={fraudByBranch}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis
                dataKey="branchName"
                stroke="#6b7280"
                fontSize={10}
                tickFormatter={(value) => value.split(' ')[0]}
              />
              <YAxis stroke="#6b7280" fontSize={12} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#fff',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                }}
              />
              <Bar dataKey="fraudCount" fill="#ef4444" radius={[4, 4, 0, 0]} name="Cases" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Detailed Fraud Table */}
      <div className="data-table-container">
        <div className="table-header">
          <h3 className="table-title">All Fraud Alerts</h3>
          <div className="chart-actions">
            <button className="chart-action-btn active">All</button>
            <button className="chart-action-btn">Open</button>
            <button className="chart-action-btn">Investigating</button>
            <button className="chart-action-btn">Resolved</button>
          </div>
        </div>
        <table className="data-table">
          <thead>
            <tr>
              <th>Alert ID</th>
              <th>Account</th>
              <th>Rule</th>
              <th>Amount</th>
              <th>Risk Score</th>
              <th>Location</th>
              <th>Status</th>
              <th>Time</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {fraudAlerts.map((alert) => (
              <tr key={alert.id}>
                <td style={{ fontWeight: 600, color: '#8458ED' }}>{alert.id}</td>
                <td>{alert.accountId}</td>
                <td>
                  <span style={{ fontSize: '12px' }}>{alert.rule}</span>
                </td>
                <td style={{ fontWeight: 600 }}>₹{(alert.amount / 100000).toFixed(2)} L</td>
                <td>
                  <div className="risk-score">
                    <div className="risk-score-bar">
                      <div
                        className={`risk-score-fill ${
                          alert.riskScore >= 80 ? 'high' : alert.riskScore >= 60 ? 'medium' : 'low'
                        }`}
                        style={{ width: `${alert.riskScore}%` }}
                      />
                    </div>
                    <span style={{ fontWeight: 600 }}>{alert.riskScore}</span>
                  </div>
                </td>
                <td>{alert.location}</td>
                <td>
                  <span
                    className={`badge ${
                      alert.status === 'open'
                        ? 'badge-danger'
                        : alert.status === 'investigating'
                        ? 'badge-warning'
                        : alert.status === 'resolved'
                        ? 'badge-success'
                        : 'badge-neutral'
                    }`}
                  >
                    {alert.status}
                  </span>
                </td>
                <td style={{ fontSize: '12px' }}>
                  {new Date(alert.timestamp).toLocaleString()}
                </td>
                <td>
                  <button
                    className="chart-action-btn"
                    style={{ fontSize: '11px', padding: '4px 8px' }}
                  >
                    View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Branch Fraud Summary */}
      <div className="data-table-container">
        <div className="table-header">
          <h3 className="table-title">Branch Fraud Summary</h3>
        </div>
        <table className="data-table">
          <thead>
            <tr>
              <th>Branch</th>
              <th>Fraud Cases</th>
              <th>Amount (Lakhs)</th>
              <th>Change from Last Month</th>
              <th>Action Required</th>
            </tr>
          </thead>
          <tbody>
            {fraudByBranch.map((branch) => (
              <tr key={branch.branchId}>
                <td style={{ fontWeight: 600 }}>{branch.branchName}</td>
                <td>{branch.fraudCount}</td>
                <td>₹{branch.fraudAmount} L</td>
                <td>
                  <span
                    className={`trend ${branch.changeFromLastMonth > 0 ? 'down' : 'up'}`}
                  >
                    {branch.changeFromLastMonth > 0 ? '+' : ''}
                    {branch.changeFromLastMonth}%
                  </span>
                </td>
                <td>
                  {branch.changeFromLastMonth > 10 ? (
                    <span className="badge badge-danger">Review Required</span>
                  ) : branch.changeFromLastMonth > 0 ? (
                    <span className="badge badge-warning">Monitor</span>
                  ) : (
                    <span className="badge badge-success">On Track</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
