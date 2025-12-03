import { remote } from "webdriverio";
import { capabilities } from "../config.js";

const testName = "Еда — Выбор ресторана";

async function main() {
    const driver = await remote({ hostname: "127.0.0.1", port: 4723, path: "/", capabilities });

    await driver.$('//android.widget.TextView[@content-desc="Еда"]').click();
    await driver.pause(2000);

    await driver.$('//android.widget.EditText').setValue("Бургер");
    await driver.pause(1000);

    await driver.$('//android.widget.TextView[contains(@text,"Бургер")]').click();

    console.log("🍔 Ресторан выбран");

    await driver.saveScreenshot(`./screenshots/${testName}.png`);
    await driver.deleteSession();
}

main();
