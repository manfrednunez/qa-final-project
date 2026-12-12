import { test } from '@playwright/test';

export async function skipIfCloudflareChallenge(page) {
  const challengeIndicators = page
    .locator('text=/performing security verification|just a moment|ray id|security service/i')
    .first();

  const isChallengeVisible = await challengeIndicators
    .isVisible({ timeout: 5000 })
    .catch(() => false);

  if (isChallengeVisible) {
    test.skip(true, 'Entorno bloqueado o en verificación por Cloudflare en CI');
  }
}