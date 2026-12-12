import { test, expect } from '../fixtures/ERPFixtures';

const syntheticUsername = 'qa_nonexistent_user';
const syntheticPassword = 'synthetic-invalid-password';

function loginCredentials(): { username: string; password: string } | undefined {
  const username = process.env.BASE_USER;
  const password = process.env.BASE_PASS;
  return username && password ? { username, password } : undefined;
}

test.describe('ERP Login Test Plan', () => {
  test.use({ trace: 'on' });

  test.beforeEach(async ({ adminLoginPage }) => {
    test.skip(!process.env.BASE_URL, 'Set BASE_URL to the ERP login URL.');
    await adminLoginPage.launchUrl();
    await adminLoginPage.clearInputs();
  });

  test.afterEach(async ({ adminLoginPage }) => {
    await adminLoginPage.logoutIfAuthenticated();
  });

  test('TC_LOGIN_001 - Authenticate with approved valid test credentials', async ({ adminLoginPage }) => {
    const credentials = loginCredentials();
    test.skip(!credentials, 'Set BASE_USER and BASE_PASS to the approved test account.');
    if (!credentials) return;

    // Enter credentials from the environment and submit the login form.
    await adminLoginPage.login(credentials.username, credentials.password);
    // Verify the authenticated dashboard is reached.
    await adminLoginPage.verifyLoginSuccess();
  });

  test('TC_LOGIN_002 - Verify dashboard navigation and visible dashboard elements', async ({ adminLoginPage }) => {
    const credentials = loginCredentials();
    test.skip(!credentials, 'Set BASE_USER and BASE_PASS to the approved test account.');
    if (!credentials) return;

    // Sign in with the approved environment-based test account.
    await adminLoginPage.login(credentials.username, credentials.password);
    // Verify dashboard title, navigation, panels and logout control.
    await adminLoginPage.verifyDashboardElements();
  });

  test('TC_LOGIN_003 - Reject a nonexistent username', async ({ adminLoginPage }) => {
    // Submit synthetic invalid credentials without using an actual account.
    await adminLoginPage.login(syntheticUsername, syntheticPassword);
    // Verify the generic credential rejection and unauthenticated route.
    await adminLoginPage.verifyLoginFailure('Incorrect user ID or password');
  });

  test('TC_LOGIN_004 - Reject an invalid password for a dedicated test user', async ({ adminLoginPage }) => {
    const negativeTestUser = process.env.LOGIN_NEGATIVE_USER;
    test.skip(!negativeTestUser, 'Set LOGIN_NEGATIVE_USER to an authorized non-production test user.');
    if (!negativeTestUser) return;

    // Submit a synthetic wrong password only for the dedicated negative-test user.
    await adminLoginPage.login(negativeTestUser, syntheticPassword);
    // Verify the generic credential rejection without exposing any password.
    await adminLoginPage.verifyLoginFailure('Incorrect user ID or password');
  });

  test('TC_LOGIN_005 - Reject both credential fields empty', async ({ adminLoginPage }) => {
    // Submit the form after beforeEach cleared any prefilled fields.
    await adminLoginPage.clickLogin();
    // Verify the application reports the missing username first.
    await adminLoginPage.verifyLoginFailure('Please enter user ID');
  });

  test('TC_LOGIN_006 - Reject an empty username with a non-empty password', async ({ adminLoginPage }) => {
    // Enter only a synthetic password and submit.
    await adminLoginPage.enterPassword(syntheticPassword);
    await adminLoginPage.clickLogin();
    // Verify the missing-username message.
    await adminLoginPage.verifyLoginFailure('Please enter user ID');
  });

  test('TC_LOGIN_007 - Reject a non-empty username with an empty password', async ({ adminLoginPage }) => {
    // Enter only a synthetic username and submit.
    await adminLoginPage.enterUsername(syntheticUsername);
    await adminLoginPage.clickLogin();
    // Verify the missing-password message.
    await adminLoginPage.verifyLoginFailure('Please enter password');
  });

  test('TC_LOGIN_008 - Reject an invalid credential combination', async ({ adminLoginPage }) => {
    // Submit a nonexistent synthetic username and synthetic invalid password.
    await adminLoginPage.login(syntheticUsername, syntheticPassword);
    // Verify authentication fails with the observed generic error.
    await adminLoginPage.verifyLoginFailure('Incorrect user ID or password');
  });

  test('TC_LOGIN_009 - Verify username and password labels and visibility', async ({ adminLoginPage }) => {
    // Verify the observed accessible names and placeholders on both visible inputs.
    await expect(adminLoginPage.username).toBeVisible();
    await expect(adminLoginPage.username).toHaveAttribute('placeholder', 'User Name');
    await expect(adminLoginPage.password).toBeVisible();
    await expect(adminLoginPage.password).toHaveAttribute('placeholder', 'Password');
  });

  test('TC_LOGIN_010 - Verify password masking', async ({ adminLoginPage }) => {
    // Enter a disposable synthetic value in the password field.
    await adminLoginPage.enterPassword(syntheticPassword);
    // Verify the observed password input remains masked by its input type.
    await expect(adminLoginPage.password).toHaveAttribute('type', 'password');
  });

  test('TC_LOGIN_011 - Verify Login button visibility and enabled state', async ({ adminLoginPage }) => {
    // Verify Login is visible, enabled and exposed as a submit button.
    await expect(adminLoginPage.loginButton).toBeVisible();
    await expect(adminLoginPage.loginButton).toBeEnabled();
    await expect(adminLoginPage.loginButton).toHaveAttribute('type', 'submit');
  });

  test('TC_LOGIN_012 - Verify keyboard Tab focus order', async ({ adminLoginPage, page }) => {
    // Focus the User Name field and verify Tab advances through the observed controls.
    await adminLoginPage.username.focus();
    await page.keyboard.press('Tab');
    await expect(adminLoginPage.password).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(adminLoginPage.loginButton).toBeFocused();
  });

  test('TC_LOGIN_013 - Verify Enter submits the login form', async ({ adminLoginPage }) => {
    // Enter synthetic invalid credentials and submit using Enter.
    await adminLoginPage.enterUsername(syntheticUsername);
    await adminLoginPage.enterPassword(syntheticPassword);
    await adminLoginPage.password.press('Enter');
    // Verify Enter submits and the invalid pair is rejected.
    await adminLoginPage.verifyLoginFailure('Incorrect user ID or password');
  });

  test('TC_LOGIN_014 - Verify logout returns to the login page', async ({ adminLoginPage }) => {
    const credentials = loginCredentials();
    test.skip(!credentials, 'Set BASE_USER and BASE_PASS to the approved test account.');
    if (!credentials) return;

    // Authenticate with the approved environment-based test account.
    await adminLoginPage.login(credentials.username, credentials.password);
    await adminLoginPage.verifyLoginSuccess();
    // Use the observed logout link and verify the login page is restored.
    await adminLoginPage.logout();
  });

  test('TC_LOGIN_015 - Verify browser Back after logout does not reveal the dashboard', async ({ adminLoginPage, page }) => {
    const credentials = loginCredentials();
    test.skip(!credentials, 'Set BASE_USER and BASE_PASS to the approved test account.');
    if (!credentials) return;

    // Authenticate and log out before navigating backward.
    await adminLoginPage.login(credentials.username, credentials.password);
    await adminLoginPage.logout();
    // Verify browser Back does not restore protected dashboard content.
    await page.goBack();
    await adminLoginPage.verifyLoginFailure('You do not have permission to access the page.');
  });

  test('TC_LOGIN_016 - Verify direct unauthenticated dashboard access is rejected', async ({ adminLoginPage }) => {
    // Request the protected dashboard directly in the unauthenticated context.
    await adminLoginPage.openProtectedDashboard();
    // Verify the application rejects access and returns to login.
    await adminLoginPage.verifyLoginFailure('You do not have permission to access the page.');
  });

  test('TC_LOGIN_017 - Characterize session expiry and protected-page behavior', async () => {
    test.skip(true, 'Requires an agreed session timeout and controlled test environment; not verified during exploration.');
  });

  test('TC_LOGIN_018 - Discover credential length boundaries with BVA', async () => {
    test.skip(true, 'No field length constraints were discoverable; derive boundaries in an approved test environment.');
  });
});
