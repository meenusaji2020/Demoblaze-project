import {expect} from '@playwright/test'
export class Signup{
    constructor(page){
        this.page=page
        this.signup=page.locator('#signin2')
        this.username=page.locator('#sign-username')
        this.password=page.locator('#sign-password')
        this.signupbutton=page.locator('//button[text()="Sign up"]')
        this.closebutton=page.locator('#signInModal').getByText('Close')
    }

  async navigatetoapplication(){
    await this.page.goto('https://www.demoblaze.com/')
  }  
  
  async clicksignupicon(){
     await this.signup.click()
  }
  async signupdata(usernamevalue,passwordvalue){
    await this.username.fill(usernamevalue)
    await this.password.fill(passwordvalue)
    
  }

  async clicksignupbutton(){
    await this.signupbutton.click()
  }

  async handlealert(){
     this.page.on('dialog',async dialog=>{
    expect(dialog.message()).toBe('This user already exist.')
    await dialog.accept()
  })
}
  async asserstionmethod(){
    await expect(this.page).toHaveURL('https://www.demoblaze.com/')
  }

  async clickclosebutton(){
    await this.closebutton.click()
  }


}