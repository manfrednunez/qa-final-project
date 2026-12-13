import { test } from '@playwright/test';

export async function skipIfCloudflareChallenge(page) {
  await page.waitForLoadState('domcontentloaded').catch(() => {});

  const challengeHeading = page.getByRole('heading', {
    name: /performing security verification|just a moment/i,
  });
  const challengeText = page.getByText(/verifies you are not a bot|ray id/i).first();
  const challengeFrame = page.locator('iframe[src*="cloudflare"], iframe[title*="challenge" i]').first();

  const isBlocked = await Promise.race([
    challengeHeading.waitFor({ state: 'visible', timeout: 5000 }).then(() => true),
    challengeText.waitFor({ state: 'visible', timeout: 5000 }).then(() => true),
    challengeFrame.waitFor({ state: 'visible', timeout: 5000 }).then(() => true),
  ]).catch(() => false);

  if (isBlocked) {
    test.skip(true, 'Bloqueado por desafío de seguridad de Cloudflare en CI');
  }
}