import{test,expect} from '@playwright/test'
import { Signup } from '../pages/signuppage'
import data from '../util/logincredendial.json' with {type:'json'}

test.only('signup page with signup button', async({page})=>{
  
    const usernamevalue=data.validusername
    const passwordvalue=data.validpassword
    const signuppage=new Signup(page)
    await signuppage.navigatetoapplication()
    await signuppage.clicksignupicon()
    await signuppage.signupdata(usernamevalue,passwordvalue)
    await signuppage.handlealert()
    await signuppage.clicksignupbutton()
    await signuppage.asserstionmethod()
    
})

test('signup page with close button', async({page})=>{
  
    const usernamevalue=data.validusername
    const passwordvalue=data.validpassword
    const signuppage=new Signup(page)
    await signuppage.navigatetoapplication()
    await signuppage.clicksignupicon()
    await signuppage.signupdata(usernamevalue,passwordvalue)
    await signuppage.clickclosebutton()
    await signuppage.asserstionmethod()
    
})