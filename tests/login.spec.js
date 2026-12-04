import {test,expect} from '@playwright/test' 
import data from '../util/logincredendial.json' with {type:'json'}
import { Loginpage } from '../pages/loginpage'

test('login with valid username and password', async({page})=>{
 
    const usernamevalue=data.validusername
    const passwordvalue=data.validpassword
    const login=new Loginpage(page)
    await login.navigatetoapplication()
    await login.clickloginicon()
    await login.logindatadata(usernamevalue,passwordvalue)
    await login.clickloginbutton()
    await login.asserstionmethod()

})    


test('login with valid username and invalid password', async({page})=>{

    const usernamevalue=data.validusername
    const passwordvalue=data.invalidpassword
    const login=new Loginpage(page)
    await login.navigatetoapplication()
    await login.clickloginicon()
    await login.logindatadata(usernamevalue,passwordvalue)
    await login.handlealert()
    await login.clickloginbutton()
})    

test('login with invalid username and valid password', async({page})=>{

    const usernamevalue=data.invalidusername
    const passwordvalue=data.validpassword
    const login=new Loginpage(page)
    await login.navigatetoapplication()
    await login.clickloginicon()
    await login.logindatadata(usernamevalue,passwordvalue)
    await login.invalidusernamehandlealert()
    await login.clickloginbutton()
})

test('login with invalid username and invalid password', async({page})=>{

    const usernamevalue=data.invalidusername
    const passwordvalue=data.invalidpassword
    const login=new Loginpage(page)
    await login.navigatetoapplication()
    await login.clickloginicon()
    await login.logindatadata(usernamevalue,passwordvalue)
    await login.invalidusernamehandlealert()
    await login.clickloginbutton()
})