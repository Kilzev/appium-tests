import { remote } from "webdriverio";
import { capabilities } from "../config.js";

const testName = "Поиск адреса";

async function main() {
    const driver = await remote({ hostname: "127.0.0.1", port: 4723, path: "/", capabilities });

    await driver.pause(2000);
    await driver.$('//android.widget.EditText[@content-desc="Поиск"]').click();

    await driver.$('//android.widget.EditText').setValue("Невский проспект");
    await driver.pause(2000);

    await driver.$('//android.widget.TextView[contains(@text,"Невский")]').click();
    console.log("📍 Адрес выбран");

    await driver.saveScreenshot(`./screenshots/${testName}.png`);
    await driver.deleteSession();
}

main();
