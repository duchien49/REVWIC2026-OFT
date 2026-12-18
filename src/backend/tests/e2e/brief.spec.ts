import { test, expect } from '@playwright/test'

test('Contest brief: sources, rubric, WIC-02 checklist and lab link', async ({ page }) => {
  await page.goto('/rev-wic')
  await expect(page.getByRole('heading', { level: 1 })).toContainText('CellGuard')
  await expect(page.getByText('5/100', { exact: true })).toBeVisible()
  await page.getByRole('button', { name: 'Chung kết' }).click()
  await expect(page.getByText('35/100', { exact: true })).toBeVisible()
  await expect(page.getByRole('link', { name: /WIC-02/ })).toHaveAttribute(
    'href',
    /revwic.vn\/uploads\/docs\/.+docx/,
  )
  await page.getByText('Vai trò của 5G và phương án kết nối', { exact: true }).click()
  await expect(page.getByText(/Chưa đo chuyển vùng/)).toBeVisible()
  for (const width of [390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 })
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
  }
  await page.getByRole('link', { name: 'Mở lab MQTT' }).click()
  await expect(page.getByText('Chạy kịch bản')).toBeVisible()
  await page.getByRole('navigation').getByText('Tổng quan').click()
  await page.getByRole('button', { name: 'AGV-01', exact: true }).click()
  await expect(page.getByRole('dialog')).toBeVisible()
})
