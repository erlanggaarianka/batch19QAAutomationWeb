const { Builder, By, until } = require("selenium-webdriver");
const assert = require("assert");
const chrome = require("selenium-webdriver/chrome");

describe("Open BelajarBareng Demo", function () {
    let driver

    before(async function() {
        let options = new chrome.Options();

        options.addArguments("--disable-features=PasswordLeakDetection");

        options.setUserPreferences({
            "credentials_enable_service": false,
            "profile.password_manager_enabled": false,
            "profile.password_manager_leak_detection": false
        });

        driver = await new Builder()
            .forBrowser("chrome")
            .setChromeOptions(options)
            .build();
    });

    beforeEach(async function() {
        await driver.get("https://belajar-bareng.onrender.com/");

        let usernameInput = await driver.findElement(
            By.id("username")
        );
        let passwordInput = await driver.findElement(
            By.id("password")
        );

        await usernameInput.sendKeys("belajarbareng");
        await passwordInput.sendKeys("belajarbareng");

        let loginButton = await driver.findElement(
            By.id("sign-in-submit")
        );

        await loginButton.click();
    })

    after(async function() {
        if(driver){
            await driver.quit();
        }
    });

    it("Should login and display Add Button", async function () {
        // Assert 1: Ambil button shopping cart
        let checkOutButton = await driver.wait(
            until.elementLocated(
                By.xpath("//button[@id='go-to-checkout-button']")
            ),
            10000
        )

        assert.strictEqual(
            await checkOutButton.isDisplayed(),
            true
        );
    });

    it("Should Add User and Display Toast", async function () {
        let addButton = await driver.wait(
            until.elementLocated(
                By.id("add-user-button")
            ),
            10000
        );

        await addButton.click();

        await driver.wait(
            until.elementLocated(
                By.id("add-username")
            ),
            10000
        );

        let nameInput = await driver.findElement(
            By.id("add-username")
        );
        let ageInput = await driver.findElement(
            By.id("add-user-age")
        );

        let uniqueUsername = Date.now().toString().split("").map(d => String.fromCharCode(65 + Number(d))).join("").slice(0, 10);
        await nameInput.sendKeys(uniqueUsername);
        await ageInput.sendKeys("43");

        let addUserButton = await driver.findElement(
            By.id("submit-new-user")
        );

        await addUserButton.click();

        let addSuccessfullyToast = await driver.wait(
            until.elementLocated(
                By.xpath("//*[@data-testid='toast-item-success-added']")
            ),
            10000
        )

        await driver.wait(until.elementIsVisible(addSuccessfullyToast), 10000);

        assert.strictEqual(
            await addSuccessfullyToast.isDisplayed(),
            true
        );
    });
});