import { LockOutlined, MailOutlined } from '@ant-design/icons'
import { App, Button, Card, Form, Input, Typography } from 'antd'
import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'

import { ROUTES } from '@/constants/routes'

const { Title, Text } = Typography
const DEMO_MODE = true

export default function LoginPage() {
  const { message } = App.useApp()
  const [isLoading, setIsLoading] = useState(false)
  const nav = useNavigate()

  return (
    <Card className="glass-card border-dnx-border !bg-dnx-card/90 !rounded-[22px]" bordered={false}>
      <div className="mb-8">
        <p className="text-[11px] uppercase-tracking text-dnx-muted">DNX biometric operations</p>
        <Title level={3} className="!mb-2 !mt-4 !font-semibold !text-white">
          Command access
        </Title>
        <Text type="secondary" className="!text-dnx-muted">
          Biometric console preview mode.
        </Text>
      </div>
      <Form
        layout="vertical"
        requiredMark={false}
        onFinish={async () => {
          setIsLoading(true)
          await new Promise((resolve) => setTimeout(resolve, DEMO_MODE ? 1000 : 0))
          message.success('Biometric scan complete. Entering command deck.')
          nav(ROUTES.dashboard, { replace: true })
          setIsLoading(false)
        }}
      >
        <Form.Item
          label={<span className="text-dnx-muted">Operations email</span>}
          name="email"
        >
          <Input size="large" prefix={<MailOutlined className="text-dnx-muted" />} placeholder="you@dnx.lab" />
        </Form.Item>
        <Form.Item
          label={<span className="text-dnx-muted">Passphrase</span>}
          name="password"
        >
          <Input.Password size="large" prefix={<LockOutlined className="text-dnx-muted" />} />
        </Form.Item>
        <div className="mb-6 flex justify-between text-sm">
          <Link to={ROUTES.forgotPassword} className="text-dnx-yellow hover:text-white">
            Forgot password
          </Link>
        </div>
        <Button
          type="primary"
          htmlType="submit"
          block
          size="large"
          loading={isLoading}
          className="!h-12 !font-semibold"
        >
          Enter command deck
        </Button>
      </Form>
      <p className="mt-6 text-center text-xs text-dnx-muted">
        Instant demo preview enabled.
      </p>
    </Card>
  )
}
