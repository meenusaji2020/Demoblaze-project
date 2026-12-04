import {expect} from '@playwright/test'
export class Productpurchase{

    constructor(page){
        this.page = page
        this.carticon=page.locator('#cartur')
        this.placeorder=page.locator('//button[@class="btn btn-success"]')
        this.namefield=page.locator('input[id="name"]')
        this.countryfield=page.locator('input[id="country"]')
        this.cityfield=page.locator('input[id="city"]')
        this.credticardfield=page.locator('input[id="card"]')
        this.yearfield=page.locator('input[id="year"]')
        this.monthfield=page.locator('input[id="month"]')
        this.purchasebutton=page.locator('//button[text()="Purchase"]')
        this.monitorsbutton=page.locator('//a[text()="Monitors"]')
        this.selectmonitor=page.locator('//a[text()="Apple monitor 24"]')
    }



async clickcart(){
    await this.carticon.click()
}

async clickplaceorder(){
    await this.placeorder.click()
}

async fillnamefield(name){
   await this.namefield.fill(name)
}
async fillcountryfield(country){
    await this.countryfield.fill(country)
}

async fillcity(city){
    await this.cityfield.fill(city)
}

async fillcreditcard(creditcard){
    await this.credticardfield.fill(creditcard)
}

async fillmonth(month){
    await this.monthfield.fill(month)
}

async fillyear(year){
    await this.yearfield.fill(year)
}

async productpurchasealert(){
     this.page.on('dialog',async dialog=>{
    expect(dialog.message()).toBe('Thank you for your purchase!')
    await dialog.accept()
  })
}

async clickpurchsebutton(){
    await this.purchasebutton.click()
}

async clickmonitor(){
    await this.monitorsbutton.click()
}

async clickselectedmonitor(){
    await this.selectmonitor.click()
}

async productpurchasedata(name,country,city,creditcard,month,year){
       await this.namefield.fill(name)
       await this.countryfield.fill(country)
       await this.cityfield.fill(city)
       await this.credticardfield.fill(creditcard)
       await this.monthfield.fill(month)
       await this.yearfield.fill(year)
}

}