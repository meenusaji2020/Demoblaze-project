import {expect} from '@playwright/test'

export class Logoutpage{

    constructor(page){
        this.page = page
        this.logout=page.locator('#logout2')
    }

async clicklogout(){
    await this.logout.click()
}

async asserstionmethod(){
    await expect(this.page).toHaveURL('https://www.demoblaze.com/index.html')
  }


}