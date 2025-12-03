import { remote } from "webdriverio";
import { capabilities } from "../config.js";
import fs from "fs";

const testName = "Авторизвация";

async function clickIfExists(driver, selector, description) {
    try {
        const el = await driver.$(selector);
        await el.waitForDisplayed({ timeout: 5000 });
        await el.click();
        console.log(`✅ "${description}" нажата`);
    } catch {
        console.log(`⚠️ "${description}" не появилась — пропускаем`);
    }
}

async function main() {
    if (!fs.existsSync("./screenshots")) fs.mkdirSync("./screenshots");

    const driver = await remote({
        hostname: "127.0.0.1",
        port: 4723,
        path: "/",
        capabilities
    });

    console.log("✅ Приложение запущено!");
    await driver.pause(3000);

    // Кликаем по кнопке меню
    await clickIfExists(driver, '//android.widget.Button[@content-desc="Меню"]', 'Меню');

    await driver.pause(3000);

    // Кликаем по "Войти или зарегистрироваться"
    await clickIfExists(driver, '//android.widget.TextView[@content-desc="Войти или зарегистрироваться, Кнопка"]', 'Войти или зарегистрироваться');

    await clickIfExists(driver, '//android.view.ViewGroup[@content-desc="Аккаунт Илья Князев +79000802140 • ilknyazeff. У него есть: Плюс, Карта Пэй, Карты."]');

    await clickIfExists(driver, '//android.widget.ImageView[@content-desc="Назад"]');

    await driver.pause(3000);
    // Скриншот
    await driver.saveScreenshot(`./screenshots/${testName}.png`);
    console.log("📸 Скриншот сохранён");

    await driver.deleteSession();
}

main().catch(console.error);
