import { ApiOutlined, DollarOutlined, HeartOutlined, RadarChartOutlined } from '@ant-design/icons'
import { Button, Card, Col, Row, Skeleton } from 'antd'
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

import { AnimatedNumber } from '@/components/AnimatedNumber'
import { MetricCard } from '@/components/MetricCard'
import {
  useGetDashboardKpiQuery,
  useGetPerformanceSeriesQuery,
} from '@/store/api/dnxApi'

export default function DashboardPage() {
  const { data: kpi, isFetching: kpiLoading } = useGetDashboardKpiQuery(undefined, {
    pollingInterval: 12_000,
  })
  const { data: series, isFetching: seriesLoading } = useGetPerformanceSeriesQuery()

  return (
    <div className="space-y-10">
      <div>
        <p className="text-[11px] uppercase-tracking text-dnx-muted">Dashboard</p>
        <h1 className="mt-3 text-3xl font-semibold text-white md:text-4xl">Dashboard Overview</h1>
        <p className="mt-2 max-w-2xl text-dnx-muted">Monitor platform activity and manage system operations.</p>
      </div>

      {/* KPI cards */}
      <Row gutter={[18, 18]}>
        <Col xs={24} sm={12} xl={6}>
          {kpiLoading || !kpi ? (
            <Skeleton.Node active className="!h-[140px] !w-full !rounded-[20px]" />
          ) : (
            <MetricCard
              label="Total Users"
              value={<AnimatedNumber value={kpi.activeAthletes ?? 1284} />}
              sublabel="Registered athletes"
              icon={<HeartOutlined />}
              delay={0.02}
            />
          )}
        </Col>
        <Col xs={24} sm={12} xl={6}>
          {kpiLoading || !kpi ? (
            <Skeleton.Node active className="!h-[140px] !w-full !rounded-[20px]" />
          ) : (
            <MetricCard
              label="Active Gyms"
              value={<AnimatedNumber value={kpi.onlineStations ?? 36} />}
              sublabel="Connected gym nodes"
              icon={<ApiOutlined />}
              accent="muted"
              delay={0.06}
            />
          )}
        </Col>
        <Col xs={24} sm={12} xl={6}>
          {kpiLoading || !kpi ? (
            <Skeleton.Node active className="!h-[140px] !w-full !rounded-[20px]" />
          ) : (
            <MetricCard
              label="Subscriptions"
              value={<AnimatedNumber value={610} />}
              sublabel="Active premium members"
              icon={<DollarOutlined />}
              delay={0.1}
            />
          )}
        </Col>
        <Col xs={24} sm={12} xl={6}>
          {kpiLoading || !kpi ? (
            <Skeleton.Node active className="!h-[140px] !w-full !rounded-[20px]" />
          ) : (
            <MetricCard
              label="Live Sessions"
              value={<AnimatedNumber value={kpi.liveSessions} />}
              sublabel="Current active sessions"
              icon={<RadarChartOutlined />}
              accent="green"
              delay={0.14}
            />
          )}
        </Col>
      </Row>

      {/* Single weekly activity chart */}
      <Card
        title={<span className="text-sm font-medium text-white">Weekly Activity</span>}
        className="glass-card !border-dnx-border/80 !bg-dnx-card/80 !shadow-none"
        bodyStyle={{ padding: 18 }}
      >
        {seriesLoading ? (
          <Skeleton active paragraph={{ rows: 4 }} title={false} />
        ) : (
          <div className="h-[260px] w-full">
            <ResponsiveContainer>
              <LineChart data={series?.line}>
                <CartesianGrid strokeDasharray="4 8" stroke="#2B304822" />
                <XAxis dataKey="t" stroke="#8B91A8" />
                <YAxis stroke="#8B91A8" />
                <Tooltip contentStyle={{ background: '#131726', borderColor: '#2B3048' }} />
                <Line type="monotone" dataKey="v" stroke="#FFD600" strokeWidth={3} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}
      </Card>

      {/* Recent activity + pending requests */}
      <Row gutter={[18, 18]}>
        <Col xs={24} md={12}>
          <Card
            title={<span className="text-sm font-medium text-white">Recent Activity</span>}
            className="glass-card !border-dnx-border/80 !bg-dnx-card/80 !shadow-none"
            bodyStyle={{ padding: 18 }}
          >
            <ul className="space-y-3 text-sm">
              <li className="flex items-center justify-between gap-3">
                <span className="flex items-center gap-2 text-white">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500/15 text-xs text-emerald-400">
                    ✓
                  </span>
                  Gym “Form Studio” approved
                </span>
                <span className="text-xs text-dnx-muted">2m ago</span>
              </li>
              <li className="flex items-center justify-between gap-3">
                <span className="flex items-center gap-2 text-white">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-dnx-yellow/15 text-xs text-dnx-yellow">
                    $
                  </span>
                  Subscription “Pro Monthly” updated
                </span>
                <span className="text-xs text-dnx-muted">14m ago</span>
              </li>
              <li className="flex items-center justify-between gap-3">
                <span className="flex items-center gap-2 text-white">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-dnx-yellow/10 text-xs text-dnx-yellow">
                    +
                  </span>
                  New user registered
                </span>
                <span className="text-xs text-dnx-muted">27m ago</span>
              </li>
              <li className="flex items-center justify-between gap-3">
                <span className="flex items-center gap-2 text-white">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-sky-500/15 text-xs text-sky-400">
                    ●
                  </span>
                  Live session started at DNX Lab
                </span>
                <span className="text-xs text-dnx-muted">1h ago</span>
              </li>
            </ul>
          </Card>
        </Col>
        <Col xs={24} md={12}>
          <Card
            title={<span className="text-sm font-medium text-white">Pending Requests</span>}
            className="glass-card !border-dnx-border/80 !bg-dnx-card/80 !shadow-none"
            bodyStyle={{ padding: 18 }}
          >
            <div className="space-y-4 text-sm">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-white">Gyms pending approval</p>
                  <p className="text-xs text-dnx-muted">4 gyms waiting for admin review</p>
                </div>
                <Button size="small" className="rounded-full border-dnx-yellow/60 text-dnx-yellow">
                  Review
                </Button>
              </div>
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-white">Support tickets</p>
                  <p className="text-xs text-dnx-muted">2 tickets pending assignment</p>
                </div>
                <Button size="small" className="rounded-full border-dnx-yellow/60 text-dnx-yellow">
                  Open
                </Button>
              </div>
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-white">Subscription drafts</p>
                  <p className="text-xs text-dnx-muted">1 plan in draft state</p>
                </div>
                <Button size="small" className="rounded-full border-dnx-yellow/60 text-dnx-yellow">
                  Manage
                </Button>
              </div>
            </div>
          </Card>
        </Col>
      </Row>

      {/* Quick actions */}
      <Card
        title={<span className="text-sm font-medium text-white">Quick Actions</span>}
        className="glass-card !border-dnx-border/80 !bg-dnx-card/80 !shadow-none"
        bodyStyle={{ padding: 18 }}
      >
        <div className="flex flex-wrap gap-3">
          <Button
            size="middle"
            className="rounded-full border-dnx-yellow/60 bg-dnx-yellow/10 text-sm text-dnx-yellow hover:!bg-dnx-yellow hover:!text-black"
          >
            Add Gym
          </Button>
          <Button
            size="middle"
            className="rounded-full border-dnx-yellow/60 bg-dnx-yellow/10 text-sm text-dnx-yellow hover:!bg-dnx-yellow hover:!text-black"
          >
            Add Subscription
          </Button>
          <Button
            size="middle"
            className="rounded-full border-dnx-yellow/60 bg-dnx-yellow/10 text-sm text-dnx-yellow hover:!bg-dnx-yellow hover:!text-black"
          >
            View Rankings
          </Button>
          <Button
            size="middle"
            className="rounded-full border-dnx-yellow/60 bg-dnx-yellow/10 text-sm text-dnx-yellow hover:!bg-dnx-yellow hover:!text-black"
          >
            Manage Users
          </Button>
        </div>
      </Card>
    </div>
  )
}
