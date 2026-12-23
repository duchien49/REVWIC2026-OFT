import { expect, test, type Page, type Route } from '@playwright/test'
import type { Alert, Device, Overview, ResponseData } from '../../src/dto/contracts'

const device: Device = { id: 'AGV-01', kind: 'AGV', zone: 'A', status: 'active', publish: true, version: 1 }
const lab: Overview = {
  devices: [device, { ...device, id: 'AGV-02' }],
  decisions: [],
  alerts: [],
  audit: [],
  stats: {
    allow: 0,
    deny: 0,
    alerts: 0,
    expectedDeny: 0,
    blocked: 0,
    baselineBlocked: 0,
    falseDenies: 0,
    baselineFalseDenies: 0,
    averageMs: null,
    delivered: 0,
  },
}

function respond(route: Route, overview: Overview): Promise<void> {
  return route.fulfill({ json: { events: [], overview } satisfies ResponseData })
}

async function start(page: Page, poll: (route: Route) => void | Promise<void>, initial = lab): Promise<void> {
  await page.clock.install()
  await page.route('**/api/lab', (route) =>
    route.request().method() === 'GET' ? poll(route) : respond(route, initial),
  )
  await page.goto('/')
  await expect(page.getByRole('button', { name: 'AGV-01', exact: true })).toBeVisible()
}

test('Bootstrap stays retryable on mobile and does not announce a command success', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 780 })
  let attempts = 0
  await page.route('**/api/lab', (route) => {
    if (route.request().method() === 'GET') return route.fulfill({ json: lab })
    expect(route.request().postDataJSON()).toEqual({ type: 'bootstrap' })
    if (++attempts === 1) return route.fulfill({ status: 503, json: { error: 'Lab tạm dừng' } })
    return respond(route, lab)
  })
  await page.goto('/')
  const main = page.getByRole('main')
  await expect(main.getByRole('alert')).toContainText('Lab tạm dừng')
  await main.getByRole('button', { name: 'Thử lại' }).click()
  await expect(main.getByRole('button', { name: 'Chạy kịch bản' })).toBeEnabled()
  await expect(main.getByText(/Đồng bộ lần cuối/)).toBeVisible()
  await expect(main.getByRole('alert')).toHaveCount(0)
  await expect(main.getByRole('status', { name: 'Kết quả thao tác' })).toHaveCount(0)
  expect(attempts).toBe(2)
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(360)
})

test('A late 409 survives closing the device, navigation and a failed then successful poll', async ({
  page,
}) => {
  const pending = Promise.withResolvers<Route>()
  await page.route('**/api/devices', pending.resolve)
  let polls = 0
  await start(page, (route) =>
    ++polls === 1 ? route.fulfill({ status: 503 }) : route.fulfill({ json: lab }),
  )
  const nav = page.getByRole('navigation')
  const modal = page.getByRole('dialog')
  const error = page.getByRole('main').getByRole('alert')
  await page.getByRole('button', { name: 'AGV-02', exact: true }).click()
  await modal.getByRole('button', { name: 'Cách ly' }).click()
  const post = await pending.promise
  expect(post.request().method()).toBe('POST')
  expect(post.request().postDataJSON()).toMatchObject({
    type: 'status',
    deviceId: 'AGV-02',
    status: 'quarantined',
  })
  await modal.getByRole('button', { name: 'Đóng', exact: true }).click()
  await nav.getByText('Thiết bị').click()
  const reason = 'Đã có thay đổi mới. Hãy tải lại thiết bị.'
  await post.fulfill({ status: 409, json: { error: reason } })
  await expect(error).toContainText('AGV-02')
  await expect(error).toContainText(reason)
  await nav.getByText('Tổng quan').click()
  await expect(error).toContainText(reason)
  const time = page.getByText(/Đồng bộ lần cuối/).locator('time')
  const initial = await time.evaluate((el: HTMLTimeElement) => el.dateTime)
  await page.clock.fastForward(8000)
  await expect(error).toContainText('Mất kết nối')
  await expect(error).toContainText(reason)
  await expect(time).toHaveAttribute('datetime', initial)
  await page.clock.fastForward(8000)
  await expect(error).not.toContainText('Mất kết nối')
  await expect(error).toContainText(reason)
  await page.getByRole('button', { name: 'Đóng lỗi' }).click()
  await expect(error).toHaveCount(0)
})

test('Dismissing an error does not discard an in-flight sync or leak the error to another dialog', async ({
  page,
}) => {
  const pending = Promise.withResolvers<Route>()
  await start(page, pending.resolve)
  await page.route('**/api/devices', (route) =>
    route.fulfill({ status: 409, json: { error: 'Xung đột phiên bản' } }),
  )
  const modal = page.getByRole('dialog')
  await page.getByRole('button', { name: 'AGV-01', exact: true }).click()
  await modal.getByRole('button', { name: 'Cách ly' }).click()
  await expect(modal.getByRole('alert')).toContainText('AGV-01')
  await page.keyboard.press('Escape')
  await page.getByRole('button', { name: 'AGV-02', exact: true }).click()
  await expect(modal).toContainText('AGV-02')
  await expect(modal.getByRole('alert')).toHaveCount(0)
  await page.keyboard.press('Escape')
  await page.clock.fastForward(8000)
  const poll = await pending.promise
  await page.getByRole('button', { name: 'Đóng lỗi' }).click()
  await poll.fulfill({ json: { ...lab, devices: [device] } })
  await expect(page.getByRole('button', { name: 'AGV-02', exact: true })).toHaveCount(0)
  await expect(page.getByRole('main').getByRole('alert')).toHaveCount(0)
})

test('Device actions report the result after closing, even when closed before success', async ({ page }) => {
  const disabled = { ...device, publish: false, version: 2 }
  const isolated = { ...disabled, status: 'quarantined' as const, version: 3 }
  const pending = Promise.withResolvers<Route>()
  await page.route('**/api/policies', (route) => respond(route, { ...lab, devices: [disabled] }))
  await page.route('**/api/devices', (route) =>
    route.request().postDataJSON().status === 'active'
      ? respond(route, { ...lab, devices: [{ ...disabled, version: 4 }] })
      : pending.resolve(route),
  )
  await start(page, (route) => route.fulfill({ json: lab }))
  const open = page.getByRole('button', { name: 'AGV-01', exact: true })
  const modal = page.getByRole('dialog')
  const feedback = page.getByRole('status', { name: 'Kết quả thao tác' })
  await open.click()
  await modal.getByRole('button', { name: 'Tắt quyền gửi' }).click()
  await expect(modal.getByRole('button', { name: 'Bật quyền gửi' })).toBeVisible()
  await expect(modal.getByRole('status', { name: 'Kết quả thao tác' })).toContainText(
    /Đã tắt quyền gửi.*AGV-01/,
  )
  await page.keyboard.press('Escape')
  await expect(feedback).toContainText(/Đã tắt quyền gửi.*AGV-01/)
  await open.click()
  await modal.getByRole('button', { name: 'Cách ly' }).click()
  const post = await pending.promise
  await page.keyboard.press('Escape')
  await expect(modal).toHaveCount(0)
  await respond(post, { ...lab, devices: [isolated] })
  await expect(feedback).toContainText('Đã cách ly AGV-01')
  await open.click()
  await modal.getByRole('button', { name: 'Khôi phục' }).click()
  await expect(modal.getByRole('button', { name: 'Cách ly' })).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(feedback).toContainText('Đã khôi phục AGV-01')
  await expect(feedback).toContainText(/quyền gửi.*tắt/i)
  await feedback.getByRole('button', { name: 'Ẩn thông báo' }).click()
  await expect(feedback).toHaveCount(0)
})

test('Acknowledgement identifies the alert even after it leaves the open list', async ({ page }) => {
  const alert: Alert = {
    id: 42,
    deviceId: device.id,
    ruleId: 'publish_rate_window',
    timestamp: '2026-01-01T00:00:00Z',
    runId: '12345678-abcd',
    observed: 8,
    acknowledged: false,
  }
  const initial = { ...lab, alerts: [alert], stats: { ...lab.stats, alerts: 1 } }
  let acknowledged = false
  await page.route('**/api/alerts*', (route) => {
    if (route.request().method() === 'POST') {
      expect(route.request().postDataJSON()).toEqual({ type: 'ack', id: alert.id })
      acknowledged = true
      return respond(route, lab)
    }
    const items = acknowledged ? [] : [alert]
    return route.fulfill({ json: { items, total: items.length } })
  })
  await start(page, (route) => route.fulfill({ json: acknowledged ? lab : initial }), initial)
  await page.getByRole('navigation').getByText('Cảnh báo').click()
  await page.getByRole('button', { name: 'Xác nhận', exact: true }).click()
  await expect(page.getByText('Không có cảnh báo trong nhóm này.')).toBeVisible()
  await expect(page.getByRole('status', { name: 'Kết quả thao tác' })).toContainText(
    'Đã xác nhận cảnh báo #42',
  )
})

test('An eight-second tick skips an in-flight GET without invalidating its snapshot', async ({ page }) => {
  const pending = Promise.withResolvers<Route>()
  let polls = 0
  await start(page, (route) => {
    if (++polls === 1) return pending.resolve(route)
    return route.fulfill({ json: lab })
  })
  const time = page.getByText(/Đồng bộ lần cuối/).locator('time')
  await expect(time).toBeVisible()
  const initial = await time.evaluate((el: HTMLTimeElement) => el.dateTime)
  await page.clock.fastForward(8000)
  const slow = await pending.promise
  await page.clock.fastForward(8000)
  await slow.fulfill({ json: { ...lab, devices: [...lab.devices, { ...device, id: 'AGV-03' }] } })
  const added = page.getByRole('button', { name: 'AGV-03', exact: true })
  await expect(added).toBeVisible()
  expect(polls).toBe(1)
  await expect(time).not.toHaveAttribute('datetime', initial)
  await page.clock.fastForward(8000)
  await expect(added).toHaveCount(0)
  expect(polls).toBe(2)
})

test('A GET started before a command cannot undo the newer device state', async ({ page }) => {
  const pending = Promise.withResolvers<Route>()
  await start(page, pending.resolve)
  await page.route('**/api/devices', (route) =>
    respond(route, { ...lab, devices: [{ ...device, status: 'quarantined', version: 2 }] }),
  )
  await page.clock.fastForward(8000)
  const stale = await pending.promise
  const open = page.getByRole('button', { name: 'AGV-01', exact: true })
  const modal = page.getByRole('dialog')
  await open.click()
  await modal.getByRole('button', { name: 'Cách ly' }).click()
  await expect(modal.getByRole('button', { name: 'Khôi phục' })).toBeVisible()
  await page.keyboard.press('Escape')
  const response = page.waitForResponse('**/api/lab')
  await stale.fulfill({ json: lab })
  await (await response).finished()
  await open.click()
  await expect(modal.getByRole('button', { name: 'Khôi phục' })).toBeVisible()
})
