import { MessageOutlined, SendOutlined } from '@ant-design/icons'
import { Badge, Button, Card, Col, Input, Row, Select, Table, Tag, Typography } from 'antd'
import { useMemo, useState } from 'react'

import { useDnxSocket } from '@/sockets/socket-context'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { setSelectedTicket } from '@/store/slices/supportSlice'
import { supportTickets } from '@/utils/adminMockData'

export default function SupportPage() {
  const dispatch = useAppDispatch()
  const { selectedTicketId } = useAppSelector((s) => s.support)
  const { connected } = useDnxSocket()
  const [statusFilter, setStatusFilter] = useState<string | undefined>()
  const [draft, setDraft] = useState('')

  const tickets = useMemo(
    () => supportTickets.filter((t) => !statusFilter || t.status === statusFilter),
    [statusFilter],
  )
  const selected = supportTickets.find((t) => t.id === selectedTicketId) ?? tickets[0]

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <Typography.Text className="text-[11px] uppercase-tracking text-dnx-muted">Support</Typography.Text>
          <Typography.Title level={2} className="!mb-1 !mt-2 !text-white">
            Ticket command center
          </Typography.Title>
        </div>
        <Badge dot color={connected ? '#00E38C' : '#FFB800'}>
          <span className="rounded-full border border-dnx-border px-4 py-2 text-xs text-dnx-muted">
            {connected ? 'Realtime online' : 'Reconnecting'}
          </span>
        </Badge>
      </div>

      <div className="glass-card rounded-[20px] border border-dnx-border/80 p-4">
        <Select
          allowClear
          placeholder="Filter by status"
          options={['Open', 'Pending', 'Resolved', 'Closed'].map((s) => ({ label: s, value: s }))}
          value={statusFilter}
          onChange={setStatusFilter}
          className="min-w-[200px]"
        />
      </div>

      <Row gutter={[18, 18]}>
        <Col xs={24} xl={14}>
          <Table
            rowKey="id"
            dataSource={tickets}
            className="[&_.ant-table]:!bg-transparent"
            pagination={{ pageSize: 6 }}
            onRow={(r) => ({
              onClick: () => dispatch(setSelectedTicket(r.id)),
              className: 'cursor-pointer',
            })}
            columns={[
              { title: 'Ticket ID', dataIndex: 'id' },
              { title: 'User', dataIndex: 'user' },
              { title: 'Subject', dataIndex: 'subject' },
              { title: 'Priority', dataIndex: 'priority' },
              {
                title: 'Status',
                dataIndex: 'status',
                render: (s: string) => <Tag color={s === 'Open' ? 'red' : s === 'Pending' ? 'gold' : 'green'}>{s}</Tag>,
              },
              { title: 'Date', dataIndex: 'date', render: (v: string) => new Date(v).toLocaleString() },
            ]}
          />
        </Col>
        <Col xs={24} xl={10}>
          <Card className="glass-card rounded-[20px] border-dnx-border bg-dnx-card/90" title={<span className="text-white">Chat-style support</span>}>
            <div className="mb-4 max-h-[280px] space-y-3 overflow-auto">
              {selected?.messages.map((m, i) => (
                <div
                  key={`${selected.id}-${i}`}
                  className={`rounded-xl p-3 text-sm ${
                    m.from === 'admin' ? 'ml-8 bg-dnx-yellow/12 text-dnx-text' : 'mr-8 bg-dnx-surface text-dnx-muted'
                  }`}
                >
                  <div className="mb-1 flex items-center gap-2 text-[10px] uppercase tracking-[0.16em]">
                    <MessageOutlined /> {m.from}
                  </div>
                  <div>{m.text}</div>
                </div>
              ))}
            </div>
            <div className="flex gap-2">
              <Input value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Reply..." />
              <Button type="primary" icon={<SendOutlined />}>
                Send
              </Button>
            </div>
          </Card>
        </Col>
      </Row>
    </div>
  )
}
