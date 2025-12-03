import { remote } from "webdriverio";
import { capabilities } from "../config.js";

const testName = "Транспорт — Проверка маршрутов";

async function main() {
    const driver = await remote({ hostname: "127.0.0.1", port: 4723, path: "/", capabilities });

    await driver.$('//android.widget.TextView[@content-desc="Транспорт"]').click();
    await driver.pause(2000);

    try {
        await driver.$('//android.widget.TextView[contains(@text,"Автобусы")]').waitForDisplayed({ timeout: 5000 });
        console.log("🚎 Раздел транспорта открыт");
    } catch {
        console.log("⚠️ Не удалось открыть транспорт");
    }

    await driver.saveScreenshot(`./screenshots/${testName}.png`);
    await driver.deleteSession();
}

main();
