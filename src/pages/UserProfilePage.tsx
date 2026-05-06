import { ArrowLeftOutlined } from '@ant-design/icons'
import { Button, Card, Col, Row, Table, Tabs, Tag, Typography } from 'antd'
import { Area, AreaChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { Link, useParams } from 'react-router-dom'

import { AnimatedChartCard } from '@/components/AnimatedChartCard'
import { ROUTES } from '@/constants/routes'
import { rankingHistory, sessionHistory } from '@/utils/mockData'
import { managedUsers } from '@/utils/adminMockData'

const { Title, Paragraph, Text } = Typography

export default function UserProfilePage() {
  const { id = '' } = useParams()
  const user = managedUsers.find((u) => u.id === id)

  if (!user) {
    return <Card className="glass-card border-dnx-border text-dnx-muted">User not found.</Card>
  }

  const sessions = sessionHistory(`ath-${id.split('-')[1] ?? '1'}`)
  const rankings = rankingHistory(`ath-${id.split('-')[1] ?? '1'}`)

  return (
    <div className="space-y-6">
      <div>
        <Link to={ROUTES.users}>
          <Button type="text" icon={<ArrowLeftOutlined />} className="!px-0 !text-dnx-yellow">
            Back to users
          </Button>
        </Link>
        <Title level={2} className="!mb-1 !mt-2 !text-white">
          {user.name}
        </Title>
        <Paragraph className="!mb-0 !text-dnx-muted">{user.email}</Paragraph>
      </div>

      <Tabs
        items={[
          {
            key: 'performance',
            label: 'Performance Analytics',
            children: (
              <AnimatedChartCard title="Performance curve" subtitle="DNX score and load behavior">
                <Row gutter={[16, 16]}>
                  <Col span={24}>
                    <div className="h-[260px] w-full">
                      <ResponsiveContainer>
                        <AreaChart data={sessions.map((s, i) => ({ i, load: s.loadScore }))}>
                          <CartesianGrid strokeDasharray="4 12" stroke="#2B304822" />
                          <XAxis dataKey="i" stroke="#8B91A8" />
                          <YAxis stroke="#8B91A8" />
                          <Tooltip contentStyle={{ background: '#131726', borderColor: '#2B3048' }} />
                          <Area type="monotone" dataKey="load" stroke="#FFD600" fill="rgba(255,214,0,0.18)" />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </Col>
                </Row>
              </AnimatedChartCard>
            ),
          },
          {
            key: 'sessions',
            label: 'Session History',
            children: (
              <Table
                rowKey="id"
                dataSource={sessions}
                pagination={{ pageSize: 6 }}
                className="[&_.ant-table]:!bg-transparent"
                columns={[
                  { title: 'Start', dataIndex: 'startedAt', render: (t: string) => new Date(t).toLocaleString() },
                  { title: 'Duration', dataIndex: 'durationMin', render: (v: number) => `${v} min` },
                  { title: 'Avg HR', dataIndex: 'avgHr' },
                  { title: 'Peak HR', dataIndex: 'peakHr' },
                  { title: 'Load', dataIndex: 'loadScore' },
                ]}
              />
            ),
          },
          {
            key: 'ranking',
            label: 'Ranking History',
            children: (
              <div className="h-[260px] w-full">
                <ResponsiveContainer>
                  <LineChart data={rankings}>
                    <CartesianGrid strokeDasharray="4 12" stroke="#2B304822" />
                    <XAxis dataKey="week" stroke="#8B91A8" />
                    <YAxis stroke="#8B91A8" />
                    <Tooltip contentStyle={{ background: '#131726', borderColor: '#2B3048' }} />
                    <Line type="monotone" dataKey="rank" stroke="#00E38C" />
                    <Line type="monotone" dataKey="score" stroke="#FFD600" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            ),
          },
          {
            key: 'subscription',
            label: 'Subscription History',
            children: (
              <Card className="glass-card border-dnx-border bg-dnx-card">
                <Text className="text-dnx-muted">Current Plan</Text>
                <Title level={3} className="!mb-2 !mt-3 !text-white">
                  <Tag color="gold">{user.subscription}</Tag>
                </Title>
                <Paragraph className="!mb-0 !text-dnx-muted">
                  Renewal cadence: monthly. Last payment succeeded. No failed payments in previous cycle.
                </Paragraph>
              </Card>
            ),
          },
          {
            key: 'biometric',
            label: 'Biometric Analytics',
            children: (
              <Row gutter={[16, 16]}>
                <Col xs={24} md={12}>
                  <Card className="glass-card border-dnx-border bg-dnx-card">
                    <Text className="text-dnx-muted">DNX Score</Text>
                    <Title level={2} className="!mb-0 !mt-2 !text-dnx-yellow">
                      {user.dnxScore}
                    </Title>
                  </Card>
                </Col>
                <Col xs={24} md={12}>
                  <Card className="glass-card border-dnx-border bg-dnx-card">
                    <Text className="text-dnx-muted">Account Status</Text>
                    <Title level={4} className="!mb-0 !mt-2 !text-white">
                      {user.status}
                    </Title>
                  </Card>
                </Col>
              </Row>
            ),
          },
        ]}
      />
    </div>
  )
}
