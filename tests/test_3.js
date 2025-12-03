import { remote } from "webdriverio";
import { capabilities } from "../config.js";

const testName = "Построение маршрута";

async function main() {
    const driver = await remote({
        hostname: "127.0.0.1",
        port: 4723,
        path: "/",
        capabilities
    });

    await driver.pause(3000);

    await driver.$('//android.widget.EditText[@content-desc="Откуда"]').setValue("Красная площадь");
    await driver.$('//android.widget.EditText[@content-desc="Куда"]').setValue("ВДНХ");

    await driver.$('//android.widget.Button[@content-desc="Поехали"]').click();

    await driver.pause(5000);

    console.log("🚕 Маршрут построен");

    await driver.saveScreenshot(`./screenshots/${testName}.png`);
    await driver.deleteSession();
}

main();
