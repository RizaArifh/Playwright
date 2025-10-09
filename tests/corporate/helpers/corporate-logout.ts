import { Page , expect, request, APIRequestContext, APIResponse} from "@playwright/test";

export async function corporateLogout(page: Page) {
    
    console.log('Logout Start');

    try{
        await page.locator('xpath=//*[@id="root"]/div/div/div/header/div/div/div[2]/button').click();
        await page.getByRole('menuitem', { name: 'Keluar' }).click();
        await page.getByRole('button', { name: 'Yakin' }).click();
        await page.getByRole('button', { name: 'Masuk' }).click();
    } catch (error) {
        console.log('Error during logout process:', error);
    }

    console.log('Logout End');
}
