import { test, expect, chromium} from '@playwright/test';
import { MMTPage } from '../pages/mmtPage';

test.describe('MMT Application Tests', () => {

    let page;
    let mmtPage;
    let browser;   
    let context;

    test.beforeAll(async () => {
        browser = await chromium.launch({ headless: false, args: ['--disable-http2'] });
        context = await browser.newContext();
        page = await context.newPage();
        mmtPage = new MMTPage(page);
    });

    test('Open MMT website and Search for flights', async () => {
        await mmtPage.visit(); 
        await mmtPage.verifyTitle();
        await mmtPage.searchForFlights();
        if(await mmtPage.areFlightResultsVisible()==true) {
            await mmtPage.getAllFlights();
        }
        else{
            console.log("No Flights Found");
        }
        
        
    });

    test.afterAll(async () => {
        await context.clearCookies(); 
        await browser.close();
    });
   
});