import {expect} from '@playwright/test'

export class Productpage{

    constructor(page){
        this.page = page
        this.selectproduct=page.locator('//a[text()="Samsung galaxy s6"]')
        this.addtocartbutton=page.locator('//a[@class="btn btn-success btn-lg"]')
    }

    async clickproductbutton(){
        await this.selectproduct.click()
    }
async clickaddtocartbutton(){
    await this.addtocartbutton.click()
}
async handlealert(){
     this.page.on('dialog',async dialog=>{
    expect(dialog.message()).toBe('Product added.')
    await dialog.accept()
  })
}
}