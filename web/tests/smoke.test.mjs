import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const appDir = path.resolve(process.cwd(), 'src/app');

test('Required public, customer, and admin pages exist', () => {
  const requiredRoutes = [
    'page.tsx',
    'about/page.tsx',
    'explore-banks/page.tsx',
    'banks/[slug]/page.tsx',
    'accounts/page.tsx',
    'accounts/[slug]/page.tsx',
    'compare/page.tsx',
    'how-it-works/page.tsx',
    'faq/page.tsx',
    'contact/page.tsx',
    'privacy-policy/page.tsx',
    'terms/page.tsx',
    'security/page.tsx',
    'disclaimer/page.tsx',
    'login/page.tsx',
    'register/page.tsx',
    'verify-otp/page.tsx',
    'forgot-password/page.tsx',
    'apply/page.tsx',
    'kyc/aadhaar/page.tsx',
    'kyc/face/page.tsx',
    'kyc/video/page.tsx',
    'dashboard/page.tsx',
    'dashboard/applications/page.tsx',
    'dashboard/applications/[id]/page.tsx',
    'dashboard/saved-banks/page.tsx',
    'dashboard/saved-comparisons/page.tsx',
    'dashboard/profile/page.tsx',
    'dashboard/notifications/page.tsx',
    'dashboard/support/page.tsx',
    'dashboard/privacy/page.tsx',
    'admin/login/page.tsx',
    'admin/page.tsx',
    'admin/users/page.tsx',
    'admin/banks/page.tsx',
    'admin/accounts/page.tsx',
    'admin/applications/page.tsx',
    'admin/integrations/page.tsx',
    'admin/analytics/page.tsx',
    'admin/support/page.tsx',
    'admin/settings/page.tsx',
    'admin/audit-logs/page.tsx',
  ];

  for (const route of requiredRoutes) {
    const fullPath = path.join(appDir, route);
    assert.equal(fs.existsSync(fullPath), true, `Missing route: ${route}`);
  }
});
