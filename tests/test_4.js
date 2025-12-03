import { remote } from "webdriverio";
import { capabilities } from "../config.js";

const testName = "Экран такси";

async function main() {
    const driver = await remote({ hostname: "127.0.0.1", port: 4723, path: "/", capabilities });

    await driver.pause(2000);

    await driver.$('//android.widget.TextView[@content-desc="Такси"]').click();

    try {
        await driver.$('//android.widget.TextView[contains(@text,"Тарифы")]').waitForDisplayed({ timeout: 5000 });
        console.log("🟢 Экран такси открыт");
    } catch {
        console.log("🔴 Не удалось открыть экран такси");
    }

    await driver.saveScreenshot(`./screenshots/${testName}.png`);
    await driver.deleteSession();
}

main();
