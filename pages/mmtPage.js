const { expect } = require('@playwright/test');
const fs = require('fs')
import { currentDateCapture } from '../utility/currentDateCapture.js';
const testData = JSON.parse(fs.readFileSync('./config/data.json'));


export class MMTPage {
  constructor(page) {
    this.page = page;
    this.closeFirstModal = page.locator('.commonModal__close');
    this.fromCity = page.locator('input[id="fromCity"]');  
    this.fromCityInputBox = page.locator('input[placeholder="From"]');  
    this.toCity = page.locator('input[id="toCity"]');
    this.toCityInputBox = page.locator('input[placeholder="To"]');
    this.searchButton = page.locator('a:has-text("Search")');  
  }

   async visit(){
    await this.page.goto(testData.baseURL); 
    // await page.waitforTimeout(3000);
    // if (await this.closeFirstModal.isVisible()) {
      await this.closeFirstModal.click();
    // }
   }

   async verifyTitle(){
    const titleOfPage= await this.page.title();
    expect(titleOfPage).toContain("MakeMyTrip");
   }

   async searchForFlights(){
    //Source City
    await this.fromCity.click();
    await this.fromCityInputBox.fill(testData.sourceCity);
    await this.page.getByText(testData.sourceCity).first().click();

    //Destination City
    await this.toCity.click();
    await this.toCityInputBox.fill(testData.destinationCity);
    await this.page.getByText(`${testData.destinationCity} International Airport`).nth(1).click();

    //selecting date
    const today = currentDateCapture.currentDate();
    await this.page.locator(`[aria-label="${today.ariaLabel}"]`).click();

    //Click on Search Button
    await this.searchButton.click();
   }

   async areFlightResultsVisible() {
    const locator = this.page.locator('.listingRhs');
    
      try {
      const isVisible = await locator.isVisible({ timeout: 20000 });
        if (isVisible) {
          console.log('Flights are available');
          return true;
        } else {
          console.log('Flights not available');
          return false;
        }
      } catch (error) {
          console.log('Error while checking flight visibility:', error.message);
          return false;
        }   
   }

   async getAllFlights() {
    // Wait for flights to load
    const flightResults = this.page.locator('.listingCard');
    await expect(flightResults.first()).toBeVisible({ timeout: 20000 });

    const count = await flightResults.count();
    console.log(`\nTotal Flights Found: ${count}\n`);

    //Getting all the flight info
    for (let i = 0; i < count; i++) {
    const flight = flightResults.nth(i);

    const airline = await flight.locator('.airlineName').textContent();
    const depTime = await flight.locator('div.timeInfoLeft span').textContent();
    const arrTime = await flight.locator('div.timeInfoRight span').textContent();

    //printing in the console with 3 details
    console.log(`${i + 1}) ${airline.trim()} | ${depTime.trim()} → ${arrTime.trim()}`);
    }
   }   
}