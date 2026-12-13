import { test } from '@playwright/test';

export async function checkCloudflareChallenge(page) {
  await page.waitForLoadState('domcontentloaded');

  const challengeHeading = page.getByRole('heading', {
    name: /performing security verification|just a moment/i,
  });

  const challengeText = page.getByText(
    /verifies you are not a bot|ray id/i
  ).first();

  const headingVisible = await challengeHeading.isVisible().catch(() => false);
  const textVisible = await challengeText.isVisible().catch(() => false);

  if (headingVisible || textVisible) {
    throw new Error(
      'CI BLOCKED: Cloudflare security challenge detected. ' +
      'The Toolshop page did not load, so the UI test cannot continue.'
    );
  }
}