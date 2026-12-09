import {test, expect} from '@playwright/test';


test("test name", async({page}) =>{

    await page.goto("https://www.example.com");
})