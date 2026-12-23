import { test, expect } from '@playwright/test';

test.describe('MediFlow AI smoke test', () => {
  test('loads cleanly and navigates primary sections', async ({ page }, testInfo) => {
    const consoleErrors = [];
    const pageErrors = [];

    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });
    page.on('pageerror', (err) => {
      pageErrors.push(err.message);
    });

    await page.goto('/');
    await expect(page.getByRole('heading', { name: /Clinic Dashboard/i })).toBeVisible();

    const isMobile = testInfo.project.name === 'mobile-390';
    const openMenuIfMobile = async () => {
      if (isMobile) {
        await page.getByTitle('Toggle Navigation Menu').click();
      }
    };

    const navChecks = [
      { label: /Patients/i, heading: /Patient Records \(EHR\)/i },
      { label: /Appointments/i, heading: /Appointment Scheduling/i },
      { label: /Prescriptions/i, heading: /Prescription Generator/i },
      { label: /AI Assistant/i, heading: /AI Clinical Assistant/i },
      { label: /Reports & Analytics/i, heading: /Analytics & Practice Insights/i },
      { label: /Settings/i, heading: /Clinic & Doctor Settings/i },
    ];

    for (const { label, heading } of navChecks) {
      await openMenuIfMobile();
      await page.locator('aside nav').getByRole('button', { name: label }).click();
      await expect(page.getByRole('heading', { name: heading })).toBeVisible();
    }

    expect(pageErrors).toEqual([]);
    expect(consoleErrors).toEqual([]);
  });
});
