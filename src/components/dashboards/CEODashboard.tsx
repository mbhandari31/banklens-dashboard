import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';
import { AlertTriangle, TrendingUp, TrendingDown, Clock, MapPin } from 'lucide-react';
import { KPICard } from '../KPICard';
import {
  ceoKPIs,
  revenueMonthlyData,
  branchRevenueData,
  productRevenueData,
  fraudAlerts,
  revenueLeakageData,
} from '../../data/mockData';

const COLORS = ['#8458ED', '#10b981', '#f59e0b', '#3b82f6', '#ef4444', '#6b7280', '#ec4899'];

export function CEODashboard() {
  const topBranches = [...branchRevenueData]
    .sort((a, b) => b.revenue - a.revenue)
    .slice(0, 5);

  const activeAlerts = fraudAlerts.filter((a) => a.status === 'open' || a.status === 'investigating');

  return (
    <div className="dashboard-content">
      {/* KPI Grid */}
      <div className="kpi-grid">
        {ceoKPIs.map((kpi, index) => (
          <KPICard key={index} data={kpi} />
        ))}
      </div>

      {/* Charts Row 1 */}
      <div className="charts-grid">
        {/* Revenue Trend */}
        <div className="chart-card">
          <div className="chart-header">
            <div>
              <h3 className="chart-title">Revenue vs Target</h3>
              <p className="chart-subtitle">Monthly trend (in Cr)</p>
            </div>
            <div className="chart-actions">
              <button className="chart-action-btn active">Monthly</button>
              <button className="chart-action-btn">Quarterly</button>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={revenueMonthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="month" stroke="#6b7280" fontSize={12} />
              <YAxis stroke="#6b7280" fontSize={12} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#fff',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                }}
              />
              <Line
                type="monotone"
                dataKey="actual"
                stroke="#8458ED"
                strokeWidth={2}
                dot={{ fill: '#8458ED', strokeWidth: 2 }}
                name="Actual"
              />
              <Line
                type="monotone"
                dataKey="target"
                stroke="#d1d5db"
                strokeWidth={2}
                strokeDasharray="5 5"
                dot={false}
                name="Target"
              />
              <Legend />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Product Revenue */}
        <div className="chart-card">
          <div className="chart-header">
            <div>
              <h3 className="chart-title">Revenue by Product</h3>
              <p className="chart-subtitle">Product contribution breakdown</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie
                data={productRevenueData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={2}
                dataKey="revenue"
                nameKey="product"
                label={({ name, payload }) => `${String(name || '').split(' ')[0]} ${(payload as { percentage: number })?.percentage?.toFixed(0) || 0}%`}
                labelLine={false}
              >
                {productRevenueData.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                formatter={(value) => [`₹${value} Cr`, 'Revenue']}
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

      {/* Charts Row 2 */}
      <div className="charts-grid">
        {/* Branch Performance */}
        <div className="chart-card">
          <div className="chart-header">
            <div>
              <h3 className="chart-title">Top 5 Branches by Revenue</h3>
              <p className="chart-subtitle">Performance vs target</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={topBranches} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis type="number" stroke="#6b7280" fontSize={12} />
              <YAxis
                dataKey="branchName"
                type="category"
                width={140}
                stroke="#6b7280"
                fontSize={11}
                tickFormatter={(value) => value.length > 18 ? value.substring(0, 18) + '...' : value}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#fff',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                }}
                formatter={(value) => [`₹${value} Cr`]}
              />
              <Bar dataKey="revenue" fill="#8458ED" radius={[0, 4, 4, 0]} name="Revenue" />
              <Bar dataKey="target" fill="#e5e7eb" radius={[0, 4, 4, 0]} name="Target" />
              <Legend />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Revenue Leakage */}
        <div className="chart-card">
          <div className="chart-header">
            <div>
              <h3 className="chart-title">Revenue Leakage Signals</h3>
              <p className="chart-subtitle">Requires attention</p>
            </div>
            <span className="badge badge-danger">{revenueLeakageData.length} Active</span>
          </div>
          <div className="alerts-container">
            {revenueLeakageData.slice(0, 4).map((leak) => (
              <div
                key={leak.id}
                className={`alert-card ${leak.severity}`}
              >
                <div className="alert-icon">
                  <AlertTriangle size={18} />
                </div>
                <div className="alert-content">
                  <div className="alert-header">
                    <span className="alert-title">{leak.type.replace('_', ' ').toUpperCase()}</span>
                    <span className="alert-amount">₹{leak.amount} Lakhs</span>
                  </div>
                  <p className="alert-description">{leak.description}</p>
                  <div className="alert-meta">
                    <span><MapPin size={12} /> {leak.branch}</span>
                    <span><Clock size={12} /> {new Date(leak.timestamp).toLocaleTimeString()}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Fraud Alerts Table */}
      <div className="data-table-container">
        <div className="table-header">
          <h3 className="table-title">Live Fraud Alerts</h3>
          <span className="badge badge-danger">{activeAlerts.length} Active</span>
        </div>
        <table className="data-table">
          <thead>
            <tr>
              <th>Alert ID</th>
              <th>Account</th>
              <th>Rule Triggered</th>
              <th>Amount</th>
              <th>Risk Score</th>
              <th>Location</th>
              <th>Status</th>
              <th>Time</th>
            </tr>
          </thead>
          <tbody>
            {fraudAlerts.slice(0, 5).map((alert) => (
              <tr key={alert.id}>
                <td style={{ fontWeight: 600 }}>{alert.id}</td>
                <td>{alert.accountId}</td>
                <td>{alert.rule}</td>
                <td style={{ fontWeight: 600 }}>₹{(alert.amount / 100000).toFixed(2)} L</td>
                <td>
                  <div className="risk-score">
                    <div className="risk-score-bar">
                      <div
                        className={`risk-score-fill ${alert.riskScore >= 80 ? 'high' : alert.riskScore >= 60 ? 'medium' : 'low'}`}
                        style={{ width: `${alert.riskScore}%` }}
                      />
                    </div>
                    <span>{alert.riskScore}</span>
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
                        : 'badge-success'
                    }`}
                  >
                    {alert.status}
                  </span>
                </td>
                <td>{new Date(alert.timestamp).toLocaleTimeString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Branch Performance Table */}
      <div className="data-table-container">
        <div className="table-header">
          <h3 className="table-title">Branch Performance Overview</h3>
        </div>
        <table className="data-table">
          <thead>
            <tr>
              <th>Branch</th>
              <th>Region</th>
              <th>Revenue (Cr)</th>
              <th>Target (Cr)</th>
              <th>Achievement</th>
              <th>Trend</th>
            </tr>
          </thead>
          <tbody>
            {branchRevenueData.map((branch) => (
              <tr key={branch.branchId}>
                <td style={{ fontWeight: 600 }}>{branch.branchName}</td>
                <td>{branch.region}</td>
                <td>₹{branch.revenue}</td>
                <td>₹{branch.target}</td>
                <td>
                  <div className="progress-container">
                    <div className="progress-bar">
                      <div
                        className={`progress-fill ${
                          branch.percentAchieved >= 100
                            ? 'success'
                            : branch.percentAchieved >= 90
                            ? 'warning'
                            : 'danger'
                        }`}
                        style={{ width: `${Math.min(branch.percentAchieved, 100)}%` }}
                      />
                    </div>
                    <span className="progress-value">{branch.percentAchieved.toFixed(1)}%</span>
                  </div>
                </td>
                <td>
                  <span className={`trend ${branch.trend}`}>
                    {branch.trend === 'up' && <TrendingUp size={14} />}
                    {branch.trend === 'down' && <TrendingDown size={14} />}
                    {branch.trend === 'stable' && '—'}
                    {branch.trend !== 'stable' && branch.trend}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
