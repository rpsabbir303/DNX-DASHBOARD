import { Button, Card, Divider, Input, Typography } from 'antd'
import { useState } from 'react'

export default function PrivacyPolicyPage() {
  const [sections, setSections] = useState([
    'Data Collection',
    'Biometric Processing',
    'Storage Retention',
    'Third-party Integrations',
  ])
  const [draft, setDraft] = useState('DNX privacy policy draft...')

  return (
    <div className="space-y-6">
      <div>
        <Typography.Text className="text-[11px] uppercase-tracking text-dnx-muted">Privacy Policy</Typography.Text>
        <Typography.Title level={2} className="!mb-1 !mt-2 !text-white">
          Policy management workspace
        </Typography.Title>
      </div>
      <Card className="glass-card rounded-[20px] border-dnx-border bg-dnx-card/90">
        <div className="mb-4 flex flex-wrap gap-2">
          <Button onClick={() => setSections((s) => [...s, `New Section ${s.length + 1}`])}>Create Section</Button>
          <Button>Auto Save</Button>
          <Button type="primary">Publish Changes</Button>
        </div>
        <div className="mb-4 flex flex-wrap gap-2">
          {sections.map((s) => (
            <span key={s} className="rounded-full border border-dnx-border px-3 py-1 text-xs text-dnx-muted">
              {s}
            </span>
          ))}
        </div>
        <Divider className="border-dnx-border" />
        <Input.TextArea rows={14} value={draft} onChange={(e) => setDraft(e.target.value)} />
        <Typography.Paragraph className="!mt-4 !mb-0 !text-dnx-muted">
          Draft management enabled · last autosave 20s ago.
        </Typography.Paragraph>
      </Card>
    </div>
  )
}
