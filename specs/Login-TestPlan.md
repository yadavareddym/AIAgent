# ERP Login Test Plan

## Application Overview

Scope: the live Stock Accounting ERP login at http://webapp.qedgetech.com/login.php, explored with Playwright MCP. Observed: page title "Users « Stock Accounting"; visible labels and placeholders "User Name" and "Password"; username is a text input and password input is type=password; Login is an enabled submit button. Neither field exposes required/minlength/maxlength constraints in the rendered markup. Blank submission displays "Please enter user ID"; a non-empty synthetic username with blank password displays "Please enter password"; a synthetic nonexistent-user / synthetic-invalid-password pair displays "Incorrect user ID or password". Enter submits, and Tab advances from username to password to Login. The supplied valid account successfully navigated to Dashboard; dashboard included the Dashboard title, current user indicator, business-module navigation, Purchases/Sales/outstandings panels, and Logout. Logout returned to login. Browser Back and direct navigation to dashboard after logout both remained at login and showed "You do not have permission to access the page." No credential values are included in this report. Test design: equivalence classes are valid credentials, invalid username, invalid password, invalid pair, and missing username/password combinations; decision-table rows map each combination to a rejection or dashboard result. Use positive and negative tests plus exploratory checks. Boundary-value testing is conditional: because no client-side length constraints were discoverable, characterize limits only with an approved test account in a non-production environment; do not assume a limit. The initial page was observed with prefilled field content, so each execution must explicitly clear any prefilled values before starting. Tests marked NOT VERIFIED were not run live; in particular, invalid password against an actual valid account is intentionally deferred to avoid account lockout risk, and session-expiry timing was not waited out. Preconditions assume a fresh unauthenticated browser context unless stated otherwise. Credentials must come from an approved secure test-data source and must never be copied into this plan.

## Test Scenarios

### 1. Authentication and validation

**Seed:** `seed.spec.ts`

#### 1.1. TC_LOGIN_001 - Authenticate with approved valid test credentials (observed)

**File:** `specs/Login-TestPlan.md`

**Steps:**
  1. Preconditions: Fresh unauthenticated browser context on the login page; clear any prefilled inputs. Test data: approved valid test account retrieved from secure test data, never included in this plan.
    - expect: Priority: P1
    - expect: Test Type: Positive / functional
  2. Enter the approved username and password, then activate Login.
    - expect: The application accepts the credentials and navigates to the authenticated dashboard.

#### 1.2. TC_LOGIN_002 - Verify dashboard navigation and visible dashboard elements (observed)

**File:** `specs/Login-TestPlan.md`

**Steps:**
  1. Preconditions: TC_LOGIN_001 completed successfully and the authenticated dashboard is open.
    - expect: Priority: P1
    - expect: Test Type: Functional / UI
  2. Inspect the page title, current-user indicator, navigation and dashboard panels.
    - expect: URL and title identify the Dashboard.
    - expect: Current-user information and a Logout control are visible.
    - expect: Business navigation includes Dashboard, Stock Items, Suppliers, Purchases, Customers and Sales.
    - expect: Dashboard panels include Purchases, Sales, Purchases Outstandings and Sales Outstandings.

#### 1.3. TC_LOGIN_003 - Reject a nonexistent username with synthetic credentials (observed)

**File:** `specs/Login-TestPlan.md`

**Steps:**
  1. Preconditions: Fresh unauthenticated browser context. Test data: clearly synthetic nonexistent username and synthetic password only; do not use a real user's password.
    - expect: Priority: P1
    - expect: Test Type: Negative / equivalence partition
  2. Enter both synthetic values and submit using Login or Enter.
    - expect: Authentication is rejected; the application stays unauthenticated on the login page and shows a generic credential rejection.
    - expect: Observed response for the synthetic pair: "Incorrect user ID or password".

#### 1.4. TC_LOGIN_004 - Reject an invalid password for a valid test user (NOT VERIFIED live)

**File:** `specs/Login-TestPlan.md`

**Steps:**
  1. Preconditions: Use only an approved non-production test account with lockout monitoring/authorization. Test data: valid test username and intentionally incorrect password from a controlled test fixture; never use the supplied production-like account for repeated failures.
    - expect: Priority: P1
    - expect: Test Type: Negative / equivalence partition
  2. Submit the valid test username with the controlled incorrect password.
    - expect: Authentication is rejected, no dashboard session is created, and an appropriate generic error is shown.
    - expect: NOT VERIFIED live: deferred to avoid risking lockout of the provided account.

#### 1.5. TC_LOGIN_005 - Submit both credential fields empty (observed)

**File:** `specs/Login-TestPlan.md`

**Steps:**
  1. Preconditions: Fresh unauthenticated login page; clear both fields. Test data: empty username and empty password.
    - expect: Priority: P1
    - expect: Test Type: Negative / validation / decision table
  2. Activate Login with both fields empty.
    - expect: Login remains unsuccessful and the form reports the missing username first.
    - expect: Observed message: "Please enter user ID".

#### 1.6. TC_LOGIN_006 - Submit an empty username and non-empty password (observed)

**File:** `specs/Login-TestPlan.md`

**Steps:**
  1. Preconditions: Fresh unauthenticated login page. Test data: empty username and a synthetic non-secret password value.
    - expect: Priority: P1
    - expect: Test Type: Negative / validation / decision table
  2. Activate Login.
    - expect: Login remains unsuccessful and the missing-username message is displayed.
    - expect: Observed message: "Please enter user ID".

#### 1.7. TC_LOGIN_007 - Submit a non-empty username and empty password (observed)

**File:** `specs/Login-TestPlan.md`

**Steps:**
  1. Preconditions: Fresh unauthenticated login page. Test data: synthetic username and empty password.
    - expect: Priority: P1
    - expect: Test Type: Negative / validation / decision table
  2. Submit with Enter from the username field or activate Login.
    - expect: Login remains unsuccessful and the missing-password message is displayed.
    - expect: Observed message: "Please enter password" when the synthetic username was submitted with Enter.

#### 1.8. TC_LOGIN_008 - Reject an invalid username/password combination (observed)

**File:** `specs/Login-TestPlan.md`

**Steps:**
  1. Preconditions: Fresh unauthenticated login page. Test data: nonexistent synthetic username paired with synthetic invalid password; do not use real credentials.
    - expect: Priority: P1
    - expect: Test Type: Negative / equivalence partition / decision table
  2. Submit the pair.
    - expect: No authenticated dashboard is opened; a generic credential error is shown.
    - expect: Observed message: "Incorrect user ID or password".

### 2. Login form UI and keyboard behavior

**Seed:** `seed.spec.ts`

#### 2.1. TC_LOGIN_009 - Verify username and password labels, names and visibility (observed)

**File:** `specs/Login-TestPlan.md`

**Steps:**
  1. Preconditions: Login page is displayed in a fresh unauthenticated browser context.
    - expect: Priority: P2
    - expect: Test Type: UI / accessibility exploratory
  2. Inspect the two visible credential inputs and their associated visible labels/placeholders.
    - expect: Username is a visible text input labelled and placeholder-named "User Name".
    - expect: Password is a visible password input labelled and placeholder-named "Password".
    - expect: No additional credential-input constraints are assumed.

#### 2.2. TC_LOGIN_010 - Verify password masking (observed)

**File:** `specs/Login-TestPlan.md`

**Steps:**
  1. Preconditions: Login page is displayed. Test data: use a disposable synthetic value only.
    - expect: Priority: P1
    - expect: Test Type: UI / security
  2. Type a synthetic value in the password field and inspect the rendered input type and visible rendering.
    - expect: The password input remains type=password and characters are masked; the value is not exposed as readable page text.

#### 2.3. TC_LOGIN_011 - Verify Login button visibility and enabled state (observed)

**File:** `specs/Login-TestPlan.md`

**Steps:**
  1. Preconditions: Login page is displayed with fields empty.
    - expect: Priority: P2
    - expect: Test Type: UI / functional
  2. Inspect the Login control and its enabled state.
    - expect: Login is visible, enabled and exposed as a submit button, including when fields are empty.

#### 2.4. TC_LOGIN_012 - Verify keyboard Tab focus order (partially observed)

**File:** `specs/Login-TestPlan.md`

**Steps:**
  1. Preconditions: Login page is displayed and no modal alert is open.
    - expect: Priority: P2
    - expect: Test Type: Accessibility / keyboard
  2. Focus User Name and press Tab twice; record the focused controls without reading field values.
    - expect: Observed order: User Name -> Password -> Login.
    - expect: Continue exploratory checks for reverse traversal and focus visibility across supported browsers.

#### 2.5. TC_LOGIN_013 - Verify Enter key form submission and rejection behavior (observed)

**File:** `specs/Login-TestPlan.md`

**Steps:**
  1. Preconditions: Login page is displayed. Test data: synthetic nonexistent username plus synthetic invalid password; no real password.
    - expect: Priority: P2
    - expect: Test Type: Keyboard / functional / negative
  2. Enter the synthetic values and press Enter from a credential field.
    - expect: Enter submits the form; invalid synthetic credentials are rejected and do not navigate to the dashboard.
    - expect: Observed generic response: "Incorrect user ID or password".

### 3. Session, security and boundary coverage

**Seed:** `seed.spec.ts`

#### 3.1. TC_LOGIN_014 - Verify logout ends the visible authenticated session (observed)

**File:** `specs/Login-TestPlan.md`

**Steps:**
  1. Preconditions: Authenticated dashboard reached with approved valid test credentials.
    - expect: Priority: P1
    - expect: Test Type: Session / security
  2. Activate the dashboard Logout navigation control.
    - expect: The application returns to the login page and authenticated dashboard navigation is no longer shown.
    - expect: Observed logout target returned to login.php.

#### 3.2. TC_LOGIN_015 - Verify browser Back after logout does not reveal protected dashboard (observed)

**File:** `specs/Login-TestPlan.md`

**Steps:**
  1. Preconditions: Logout completed and login page is open.
    - expect: Priority: P1
    - expect: Test Type: Session / security / navigation
  2. Use browser Back once and inspect the resulting page and protected content.
    - expect: Protected dashboard data is not accessible; remain on or return to login and show an access-denied response if applicable.
    - expect: Observed: stayed on login.php and displayed "You do not have permission to access the page."

#### 3.3. TC_LOGIN_016 - Verify direct unauthenticated access to dashboard is rejected (observed)

**File:** `specs/Login-TestPlan.md`

**Steps:**
  1. Preconditions: Logged out in the current browser context.
    - expect: Priority: P1
    - expect: Test Type: Authorization / security
  2. Navigate directly to the observed dashboard URL /dashboard.php.
    - expect: The unauthenticated request does not reveal dashboard content and redirects/remains at login with an access-denied response.
    - expect: Observed: returned to login.php and displayed "You do not have permission to access the page."

#### 3.4. TC_LOGIN_017 - Characterize session expiry and protected-page behavior (NOT VERIFIED)

**File:** `specs/Login-TestPlan.md`

**Steps:**
  1. Preconditions: Approved test account in a controlled environment; session expiry duration and safe monitoring agreed with application owner.
    - expect: Priority: P2
    - expect: Test Type: Session / security / exploratory
  2. Authenticate, note any session countdown, remain idle through the configured expiry period, then request the dashboard.
    - expect: Expired session is no longer authorized; user is prompted to sign in and protected content is not available.
    - expect: NOT VERIFIED live: the observed dashboard showed a session countdown, but expiry was not awaited.

#### 3.5. TC_LOGIN_018 - Discover credential length boundaries with equivalence partitions and BVA (NOT VERIFIED)

**File:** `specs/Login-TestPlan.md`

**Steps:**
  1. Preconditions: Use an approved non-production environment and authorized account; first discover server-side and documented limits. The live markup exposed no required, minlength or maxlength attributes. Test data: boundary values derived from confirmed limits, plus just-below/at/just-above cases; do not invent maximum lengths.
    - expect: Priority: P3
    - expect: Test Type: Boundary Value Analysis / exploratory / negative and positive
  2. With approved fixtures, characterize empty, minimum valid, maximum valid and adjacent out-of-range username/password lengths; avoid repeated authentication failures or lockout.
    - expect: Inputs follow documented constraints and invalid boundary values are handled safely with clear rejection.
    - expect: NOT VERIFIED live: no field length constraints were discoverable, so boundary values must be derived in the approved test environment.
