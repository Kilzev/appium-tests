import { remote } from "webdriverio";
import { capabilities } from "../config.js";

const testName = "Настройки — Переключатель";

async function main() {
    const driver = await remote({ hostname: "127.0.0.1", port: 4723, path: "/", capabilities });

    await driver.$('//android.widget.Button[@content-desc="Меню"]').click();
    await driver.$('//android.widget.TextView[@text="Настройки"]').click();

    const toggle = await driver.$('//android.widget.Switch[@content-desc="Уведомления"]');
    const state = await toggle.getAttribute("checked");

    console.log("🔘 Состояние переключателя:", state);

    await toggle.click();
    await driver.pause(1000);

    await driver.saveScreenshot(`./screenshots/${testName}.png`);
    await driver.deleteSession();
}

main();
