import { remote } from "webdriverio";
import { capabilities } from "../config.js";
import fs from "fs";

const testName = "Профиль — Проверка бонусов";

async function main() {
    if (!fs.existsSync("./screenshots")) fs.mkdirSync("./screenshots");

    const driver = await remote({
        hostname: "127.0.0.1",
        port: 4723,
        path: "/",
        capabilities
    });

    console.log("🚀 Приложение запущено");
    await driver.pause(2000);

    await driver.$('//android.widget.Button[@content-desc="Меню"]').click();
    await driver.$('//android.widget.TextView[@text="Профиль"]').click();

    try {
        await driver.$('//android.widget.TextView[contains(@text,"Бонусы")]').waitForDisplayed({ timeout: 5000 });
        console.log("✅ Бонусы отображаются");
    } catch {
        console.log("❌ Бонусы не найдены");
    }

    await driver.saveScreenshot(`./screenshots/${testName}.png`);
    await driver.deleteSession();
}

main();
