import { expect, test } from '@playwright/test'

test('Recovery telemetry has exact evidence and replay does not republish', async ({ page }) => {
  await page.goto('/')
  const nav = page.getByRole('navigation')
  const modal = page.getByRole('dialog')
  await page.getByRole('combobox', { name: 'Thiết bị', exact: true }).selectOption('AGV-21')
  await page.getByRole('combobox', { name: 'Kịch bản', exact: true }).selectOption('recovery')
  await page.getByRole('button', { name: 'Chạy kịch bản' }).click()
  await expect(modal).toContainText('Đã nhận: 8')
  await expect(modal).toContainText('PUBACK')
  await expect(modal).toContainText('Có dấu hiệu gửi bù')
  await page.keyboard.press('Escape')
  await nav.getByText('Cảnh báo').click()
  await page.locator('.record').filter({ hasText: 'AGV-21' }).getByText('Xem bằng chứng').click()
  await expect(modal).toContainText('6/6 bản tin liên kết theo ID')
  await modal.getByRole('button', { name: 'Phát lại', exact: true }).click()
  await expect(modal.getByRole('button', { name: 'Tạm dừng' })).toBeVisible()
  await page.keyboard.press('Escape')
  await nav.getByText('Nhật ký').click()
  await page.getByRole('button', { name: 'Lượt chạy' }).click()
  await page.getByRole('button', { name: 'Xem lượt chạy' }).first().click()
  await expect(modal).toContainText('8/8')
  const download = page.waitForEvent('download')
  await modal.getByRole('link', { name: 'Xuất lượt này' }).click()
  expect((await download).suggestedFilename()).toMatch(/^run-.*\.json$/)
  await page.keyboard.press('Escape')
  await nav.getByText('Thiết bị').click()
  await page.getByRole('button', { name: 'Chi tiết AGV-21' }).click()
  await modal.getByText('Xem trước tác động', { exact: false }).click()
  await expect(modal.getByRole('status')).toContainText('lượt đổi quyền')
})

test('Offline experiment does not run MQTT and invalidates a stale report', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  await expect(page.getByText('Chạy kịch bản')).toBeVisible()
  let writes = 0
  page.on('request', (r) => {
    if (r.method() === 'POST') writes++
  })
  await page.getByRole('navigation').getByText('Đánh giá').click()
  await page.getByRole('button', { name: 'Thí nghiệm mạng' }).click()
  await page.getByLabel('Nhãn mạng B').selectOption('5G')
  await page.getByRole('button', { name: 'Chạy đối chứng' }).click()
  await expect(page.getByRole('table', { name: 'Đối chứng B · 5G' })).toBeVisible()
  const exportButton = page.getByRole('button', { name: 'Xuất JSON thí nghiệm' })
  const download = page.waitForEvent('download')
  await exportButton.click()
  expect((await download).suggestedFilename()).toBe('cellguard-experiment-2026.json')
  await page.getByLabel('Jitter B (ms)').fill('100')
  await expect(exportButton).toBeDisabled()
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390)
  expect(writes).toBe(0)
})

test('Failed exchange shows a separate diagnostic trace without claiming a committed decision', async ({
  page,
}) => {
  const id = '00000000-abc'
  const run = {
    id,
    startedAt: '2026-12-21T08:00:00Z',
    status: 'failed',
    scenarios: ['normal'],
    failureType: 'VerificationMismatch',
    decisionCount: null,
  }
  const diagnostics = [
    {
      id: 0,
      runId: id,
      deviceId: 'AGV-09',
      action: 'publish',
      result: 'allow',
      expected: 'allow',
      reason: 'topic_allowed',
      topic: 'plant/zone-c/AGV-09/telemetry',
      verified: false,
      receipts: 0,
      delivered: false,
      ack: { type: 'puback', code: 0 },
    },
  ]
  await page.route('**/api/runs?*', (route) =>
    route.fulfill({
      json: route.request().url().includes('runId=')
        ? { run, items: [], diagnostics }
        : { items: [run], total: 1 },
    }),
  )
  await page.goto('/')
  await page.getByRole('navigation').getByText('Nhật ký').click()
  await page.getByRole('button', { name: 'Lượt chạy' }).click()
  await page.getByRole('button', { name: 'Xem lượt chạy' }).click()
  const dialog = page.getByRole('dialog')
  await expect(dialog).toContainText('Chẩn đoán riêng')
  await expect(dialog).toContainText('Có sai lệch')
  await expect(dialog).toContainText('PUBACK · reason code 0')
  await expect(dialog).not.toContainText('#0')
})
