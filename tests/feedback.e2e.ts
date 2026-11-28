import { test } from '@e2e-dev/web';
import { expect } from 'e2e';

test('page opens with the feedback form', async ({ app, screen }) => {
  await app.open('/');
  await expect(screen.getByRole('heading', 'Feedback Box')).toBeVisible();
  await expect(screen.getByLabel('Your name')).toBeVisible();
  await expect(screen.getByLabel('Feedback')).toBeVisible();
});

test('submitting with both fields shows a thank-you', async ({ app, screen }) => {
  await app.open('/');
  await screen.getByLabel('Your name').fill('Anurag');
  await screen.getByLabel('Feedback').fill('The new dashboard loads fast.');
  await screen.getByRole('button', 'Send feedback').tap();
  await expect(screen.getByRole('status')).toContainText('Thanks, Anurag!');
});

test('empty submit is rejected with a hint', async ({ app, screen }) => {
  await app.open('/');
  await screen.getByRole('button', 'Send feedback').tap();
  await expect(screen.getByRole('status')).toContainText('Please fill in both fields.');
});
