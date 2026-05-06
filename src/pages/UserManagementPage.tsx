import { EyeOutlined, StopOutlined, UserDeleteOutlined } from '@ant-design/icons'
import { Button, Input, Select, Table, Tag, Typography } from 'antd'
import { Link } from 'react-router-dom'

import { ROUTES } from '@/constants/routes'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { setUserSearch, setUserStatusFilter } from '@/store/slices/userSlice'
import { managedUsers } from '@/utils/adminMockData'

export default function UserManagementPage() {
  const dispatch = useAppDispatch()
  const { search, statusFilter } = useAppSelector((s) => s.user)

  const filtered = managedUsers.filter(
    (u) =>
      (!statusFilter || u.status === statusFilter) &&
      (!search ||
        `${u.name} ${u.email} ${u.gym}`.toLowerCase().includes(search.toLowerCase())),
  )

  return (
    <div className="space-y-6">
      <div>
        <Typography.Text className="text-[11px] uppercase-tracking text-dnx-muted">User management</Typography.Text>
        <Typography.Title level={2} className="!mb-1 !mt-2 !text-white">
          Athlete intelligence directory
        </Typography.Title>
        <Typography.Paragraph className="!mb-0 !text-dnx-muted">
          Search users, inspect profile analytics, and enforce account controls.
        </Typography.Paragraph>
      </div>

      <div className="glass-card flex flex-wrap gap-3 rounded-[20px] border border-dnx-border/80 p-4">
        <Input.Search
          allowClear
          placeholder="Search users"
          className="min-w-[220px] flex-1"
          value={search}
          onChange={(e) => dispatch(setUserSearch(e.target.value))}
        />
        <Select
          allowClear
          placeholder="Status"
          className="min-w-[180px]"
          options={[
            { label: 'Active', value: 'active' },
            { label: 'Suspended', value: 'suspended' },
            { label: 'Banned', value: 'banned' },
          ]}
          value={statusFilter ?? undefined}
          onChange={(v) => dispatch(setUserStatusFilter(v ?? null))}
        />
      </div>

      <Table
        rowKey="id"
        dataSource={filtered}
        pagination={{ pageSize: 8 }}
        className="[&_.ant-table]:!bg-transparent"
        columns={[
          {
            title: 'User',
            dataIndex: 'name',
            render: (name: string, row) => (
              <Link className="font-semibold text-dnx-yellow" to={ROUTES.userDetail(row.id)}>
                {name}
              </Link>
            ),
          },
          { title: 'Email', dataIndex: 'email' },
          { title: 'Gym', dataIndex: 'gym' },
          { title: 'Rank', dataIndex: 'rank' },
          { title: 'Subscription', dataIndex: 'subscription' },
          {
            title: 'Status',
            render: (_, row) => (
              <Tag color={row.status === 'active' ? 'green' : row.status === 'suspended' ? 'gold' : 'red'}>
                {row.status}
              </Tag>
            ),
          },
          { title: 'Last Active', render: (_, row) => new Date(row.lastActive).toLocaleString() },
          {
            title: 'Actions',
            render: (_, row) => (
              <div className="flex items-center gap-2">
                <Link to={ROUTES.userDetail(row.id)}>
                  <Button size="small" icon={<EyeOutlined />} />
                </Link>
                <Button size="small" icon={<StopOutlined />} />
                <Button danger size="small" icon={<UserDeleteOutlined />} />
              </div>
            ),
          },
        ]}
      />
    </div>
  )
}
