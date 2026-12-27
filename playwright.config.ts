import { defineConfig } from "@playwright/test";
export default defineConfig({
 testMatch:"**/*.e2e.ts",testDir:"tests",
 use:{baseURL:"http://127.0.0.1:3100",launchOptions:{executablePath:process.env.PLAYWRIGHT_CHROME_PATH}},
 webServer:{command:"npm start -- -p 3100 -H 127.0.0.1",url:"http://127.0.0.1:3100"}
});
