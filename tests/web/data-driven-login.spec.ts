/**
 * Test Case: Data-Driven Login Flow using External File
 *
 * Tags: @master @regression @datadriven @web
 *
 * Steps:
 * 1) Open the application and navigate to the login page
 * 2) Load the external login data file and create one test per row
 * 3) Enter credentials from the row, leaving blank values empty
 * 4) Validate success or failure based on the expected value
 */
import * as path from 'path';
import { test, expect } from '../../fixtures/pageFixtures';
import { DataProvider } from '../../utils/DataReader';

interface LoginDataRow {
    testName?: string;
    TestName?: string;
    email: string;
    password: string;
    expected: string;
}

const loginDataFilePath = path.resolve(__dirname, '../../testdata/opencart_logindata.json');
const loginDataRows: LoginDataRow[] = DataProvider.readJson(loginDataFilePath);
const expectedWarning = 'Warning: No match for E-Mail Address and/or Password.';

for (const [index, row] of loginDataRows.entries()) {
    const testName = row.testName || row.TestName || `Login row ${index + 1}`;

    test(`${testName} - ${row.expected} (row ${index + 1}) @master @regression @datadriven @web`, async ({ homePage, loginPage, myAccountPage }) => {
        await test.step(`1) Open the application and navigate to login for ${testName}`, async () => {
            expect(await homePage.isHomePageExists()).toBeTruthy();
            await homePage.clickMyAccount();
            await homePage.clickLogin();
            expect(await loginPage.isLoginPageExists()).toBeTruthy();
        });

        await test.step('2) Enter credentials from the data row and submit', async () => {
            await loginPage.login(row.email, row.password);
        });

        await test.step(`3) Validate login result for expected ${row.expected}`, async () => {
            if (row.expected === 'success') {
                expect(await myAccountPage.isMyAccountPageExists()).toBeTruthy();
                expect(await myAccountPage.isAccountNavigationVisible()).toBeTruthy();
                expect(await homePage.isLogoutOptionVisible()).toBeTruthy();
            } else {
                expect(await myAccountPage.isMyAccountPageExists()).toBeFalsy();
                expect(await loginPage.getWarningMessage()).toBe(expectedWarning);
            }
        });

        console.log(`✅ ✔️ Data-driven login row completed: ${testName}`);
    });
}
