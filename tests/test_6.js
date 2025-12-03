import { remote } from "webdriverio";
import { capabilities } from "../config.js";

const testName = "Продукты — Главный экран";

async function main() {
    const driver = await remote({ hostname: "127.0.0.1", port: 4723, path: "/", capabilities });

    await driver.$('//android.widget.TextView[@text="Продукты"]').click();

    try {
        await driver.$('//android.widget.TextView[contains(@text,"Категории")]').waitForDisplayed({ timeout: 4000 });
        console.log("🛒 Экран продуктов открыт");
    } catch {
        console.log("⚠️ Категории не появились");
    }

    await driver.saveScreenshot(`./screenshots/${testName}.png`);
    await driver.deleteSession();
}

main();
