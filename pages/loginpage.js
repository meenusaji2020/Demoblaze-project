import {expect} from '@playwright/test'
export class Loginpage{
    constructor(page){
        this.page=page
        this.loginicon=page.locator('#login2')
        this.username=page.locator('#loginusername')
        this.password=page.locator('#loginpassword')
        this.loginbutton=page.locator('//button[text()="Log in"]')
    }
async navigatetoapplication(){
    await this.page.goto('https://www.demoblaze.com/')
  }  

  async clickloginicon(){
     await this.loginicon.click()
  }
  async logindatadata(usernamevalue,passwordvalue){
    await this.username.fill(usernamevalue)
    await this.password.fill(passwordvalue)
    
  }

  async clickloginbutton(){
    await this.loginbutton.click()
  }

  async handlealert(){
     this.page.on('dialog',async dialog=>{
    expect(dialog.message()).toBe('Wrong password.')
    await dialog.accept()
  })
}

async invalidusernamehandlealert(){
     this.page.on('dialog',async dialog=>{
    expect(dialog.message()).toBe('User does not exist.')
    await dialog.accept()
  })
}

  async asserstionmethod(){
    await expect(this.page).toHaveURL('https://www.demoblaze.com/')
  }
}