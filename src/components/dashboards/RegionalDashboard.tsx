import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Legend,
} from 'recharts';
import { AlertCircle, CheckCircle } from 'lucide-react';
import { KPICard } from '../KPICard';
import {
  regionalKPIs,
  branchHealthData,
  complaintData,
} from '../../data/mockData';

export function RegionalDashboard() {
  const radarData = branchHealthData.slice(0, 6).map((branch) => ({
    branch: branch.branchName.split(' ')[0],
    'Transaction Vol': (branch.transactionVolume / 200),
    'Complaints': branch.complaintResolution,
    'SLA': branch.slaAdherence,
    'Staff': branch.staffUtilization,
  }));

  const healthyBranches = branchHealthData.filter((b) => b.status === 'healthy').length;
  const warningBranches = branchHealthData.filter((b) => b.status === 'warning').length;
  const criticalBranches = branchHealthData.filter((b) => b.status === 'critical').length;

  return (
    <div className="dashboard-content">
      {/* KPI Grid */}
      <div className="kpi-grid">
        {regionalKPIs.map((kpi, index) => (
          <KPICard key={index} data={kpi} />
        ))}
      </div>

      {/* Branch Health Summary */}
      <div className="charts-grid">
        <div className="chart-card">
          <div className="chart-header">
            <div>
              <h3 className="chart-title">Branch Health Overview</h3>
              <p className="chart-subtitle">{branchHealthData.length} branches monitored</p>
            </div>
            <div style={{ display: 'flex', gap: '12px' }}>
              <span className="badge badge-success">{healthyBranches} Healthy</span>
              <span className="badge badge-warning">{warningBranches} Warning</span>
              <span className="badge badge-danger">{criticalBranches} Critical</span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={branchHealthData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis
                dataKey="branchName"
                stroke="#6b7280"
                fontSize={11}
                tickFormatter={(value) => value.split(' ')[0]}
              />
              <YAxis stroke="#6b7280" fontSize={12} domain={[0, 100]} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#fff',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                }}
              />
              <Bar
                dataKey="healthScore"
                fill="#8458ED"
                radius={[4, 4, 0, 0]}
                name="Health Score"
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <div className="chart-header">
            <div>
              <h3 className="chart-title">Branch Performance Radar</h3>
              <p className="chart-subtitle">Multi-dimensional comparison</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="#e5e7eb" />
              <PolarAngleAxis dataKey="branch" fontSize={11} />
              <PolarRadiusAxis angle={30} domain={[0, 100]} fontSize={10} />
              <Radar
                name="Transaction Vol"
                dataKey="Transaction Vol"
                stroke="#8458ED"
                fill="#8458ED"
                fillOpacity={0.3}
              />
              <Radar
                name="SLA"
                dataKey="SLA"
                stroke="#10b981"
                fill="#10b981"
                fillOpacity={0.3}
              />
              <Legend />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Complaint Analytics */}
      <div className="charts-grid">
        <div className="chart-card">
          <div className="chart-header">
            <div>
              <h3 className="chart-title">Complaint Resolution by Category</h3>
              <p className="chart-subtitle">Resolved vs Pending</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={complaintData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis type="number" stroke="#6b7280" fontSize={12} />
              <YAxis
                dataKey="category"
                type="category"
                width={120}
                stroke="#6b7280"
                fontSize={11}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#fff',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                }}
              />
              <Bar dataKey="resolved" stackId="a" fill="#10b981" name="Resolved" radius={[0, 0, 0, 0]} />
              <Bar dataKey="pending" stackId="a" fill="#f59e0b" name="Pending" radius={[0, 4, 4, 0]} />
              <Legend />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <div className="chart-header">
            <div>
              <h3 className="chart-title">Average Resolution Time</h3>
              <p className="chart-subtitle">Days by category</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={complaintData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis
                dataKey="category"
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
                formatter={(value) => [`${value} days`]}
              />
              <Bar
                dataKey="avgResolutionDays"
                fill="#3b82f6"
                radius={[4, 4, 0, 0]}
                name="Avg Days"
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Branch Health Table */}
      <div className="data-table-container">
        <div className="table-header">
          <h3 className="table-title">Branch Health Details</h3>
        </div>
        <table className="data-table">
          <thead>
            <tr>
              <th>Branch</th>
              <th>Region</th>
              <th>Health Score</th>
              <th>Txn Volume</th>
              <th>Complaint Resolution</th>
              <th>SLA Adherence</th>
              <th>Staff Utilization</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {branchHealthData.map((branch) => (
              <tr key={branch.branchId}>
                <td style={{ fontWeight: 600 }}>{branch.branchName}</td>
                <td>{branch.region}</td>
                <td>
                  <span
                    className={`health-score-value ${branch.status}`}
                  >
                    {branch.healthScore}/100
                  </span>
                </td>
                <td>{branch.transactionVolume.toLocaleString()}</td>
                <td>
                  <div className="progress-container">
                    <div className="progress-bar" style={{ width: '80px' }}>
                      <div
                        className={`progress-fill ${
                          branch.complaintResolution >= 85
                            ? 'success'
                            : branch.complaintResolution >= 70
                            ? 'warning'
                            : 'danger'
                        }`}
                        style={{ width: `${branch.complaintResolution}%` }}
                      />
                    </div>
                    <span className="progress-value">{branch.complaintResolution}%</span>
                  </div>
                </td>
                <td>
                  <div className="progress-container">
                    <div className="progress-bar" style={{ width: '80px' }}>
                      <div
                        className={`progress-fill ${
                          branch.slaAdherence >= 90
                            ? 'success'
                            : branch.slaAdherence >= 80
                            ? 'warning'
                            : 'danger'
                        }`}
                        style={{ width: `${branch.slaAdherence}%` }}
                      />
                    </div>
                    <span className="progress-value">{branch.slaAdherence}%</span>
                  </div>
                </td>
                <td>
                  <div className="progress-container">
                    <div className="progress-bar" style={{ width: '80px' }}>
                      <div
                        className="progress-fill primary"
                        style={{ width: `${branch.staffUtilization}%` }}
                      />
                    </div>
                    <span className="progress-value">{branch.staffUtilization}%</span>
                  </div>
                </td>
                <td>
                  <span
                    className={`badge ${
                      branch.status === 'healthy'
                        ? 'badge-success'
                        : branch.status === 'warning'
                        ? 'badge-warning'
                        : 'badge-danger'
                    }`}
                  >
                    {branch.status === 'healthy' && <CheckCircle size={12} />}
                    {branch.status === 'warning' && <AlertCircle size={12} />}
                    {branch.status === 'critical' && <AlertCircle size={12} />}
                    {branch.status}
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
