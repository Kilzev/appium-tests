import { remote } from "webdriverio";
import { capabilities } from "../config.js";

const testName = "Карта — Масштабирование";

async function main() {
    const driver = await remote({ hostname: "127.0.0.1", port: 4723, path: "/", capabilities });

    await driver.$('//android.widget.TextView[@content-desc="Карта"]').click();

    console.log("🗺 Открыта карта");

    await driver.touchAction([
        { action: 'press', x: 300, y: 400 },
        { action: 'moveTo', x: 310, y: 300 },
        { action: 'release' }
    ]);

    console.log("🔍 Масштабирование выполнено");

    await driver.saveScreenshot(`./screenshots/${testName}.png`);
    await driver.deleteSession();
}

main();
