import { Button, Card, Col, Form, Input, InputNumber, Row, Select, Switch, Typography } from 'antd'

import { useAppDispatch, useAppSelector } from '@/store/hooks'
import {
  setApiBaseUrl,
  setNotificationsEnabled,
  setSocketEndpoint,
} from '@/store/slices/settingsSlice'

export default function SettingsPage() {
  const dispatch = useAppDispatch()
  const settings = useAppSelector((s) => s.settings)

  return (
    <div className="space-y-6">
      <div>
        <Typography.Text className="text-[11px] uppercase-tracking text-dnx-muted">Settings</Typography.Text>
        <Typography.Title level={2} className="!mb-1 !mt-2 !text-white">
          System configuration panel
        </Typography.Title>
      </div>

      <Form layout="vertical">
        <Row gutter={[18, 18]}>
          <Col xs={24} lg={12}>
            <Card className="glass-card border-dnx-border bg-dnx-card/90" title="General Settings">
              <Form.Item label="Theme">
                <Select defaultValue="dark" options={[{ value: 'dark', label: 'Dark Futuristic' }]} />
              </Form.Item>
              <Form.Item label="Notification Settings">
                <Switch
                  checked={settings.notificationsEnabled}
                  onChange={(v) => dispatch(setNotificationsEnabled(v))}
                />
              </Form.Item>
              <Form.Item label="Admin Roles">
                <Select mode="multiple" defaultValue={['super_admin', 'admin']} options={[
                  { value: 'super_admin', label: 'Super Admin' },
                  { value: 'admin', label: 'Admin' },
                  { value: 'moderator', label: 'Moderator' },
                ]} />
              </Form.Item>
            </Card>
          </Col>
          <Col xs={24} lg={12}>
            <Card className="glass-card border-dnx-border bg-dnx-card/90" title="API + Socket Settings">
              <Form.Item label="API Base URL">
                <Input value={settings.apiBaseUrl} onChange={(e) => dispatch(setApiBaseUrl(e.target.value))} />
              </Form.Item>
              <Form.Item label="Socket Endpoint">
                <Input value={settings.socketEndpoint} onChange={(e) => dispatch(setSocketEndpoint(e.target.value))} />
              </Form.Item>
              <Form.Item label="Email Sender">
                <Input placeholder="no-reply@dnx.com" />
              </Form.Item>
            </Card>
          </Col>
          <Col xs={24} lg={8}>
            <Card className="glass-card border-dnx-border bg-dnx-card/90" title="Competition Settings">
              <Form.Item label="Weekly cap">
                <InputNumber min={0} max={100} defaultValue={5} className="w-full" />
              </Form.Item>
            </Card>
          </Col>
          <Col xs={24} lg={8}>
            <Card className="glass-card border-dnx-border bg-dnx-card/90" title="Ranking Rules">
              <Form.Item label="Score decay">
                <InputNumber min={0} max={1} step={0.05} defaultValue={0.2} className="w-full" />
              </Form.Item>
            </Card>
          </Col>
          <Col xs={24} lg={8}>
            <Card className="glass-card border-dnx-border bg-dnx-card/90" title="Payment Settings">
              <Form.Item label="Retry window (days)">
                <InputNumber min={1} max={30} defaultValue={7} className="w-full" />
              </Form.Item>
            </Card>
          </Col>
        </Row>
        <div className="mt-4">
          <Button type="primary">Save configuration</Button>
        </div>
      </Form>
    </div>
  )
}
