import { test } from '@playwright/test';

export async function skipIfCloudflareChallenge(page) {
  const challengeHeading = page.getByRole('heading', {
    name: /performing security verification/i,
  });

  if (await challengeHeading.isVisible()) {
    test.skip(
      true,
      'Entorno bloqueado por desafío de seguridad de Cloudflare en CI'
    );
  }
}