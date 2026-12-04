import { test,expect } from '@playwright/test'
import data from '../util/logincredendial.json' with {type:'json'}
import { Loginpage } from '../pages/loginpage'
import { Logoutpage } from '../pages/logoutpage'


test(' Login with valid credentials -> Logout ',async({page})=>{
    const usernamevalue=data.validusername
    const passwordvalue=data.validpassword
    const login=new Loginpage(page)
    const logout=new Logoutpage(page)
    await login.navigatetoapplication()
    await login.clickloginicon()
    await login.logindatadata(usernamevalue,passwordvalue)
    await login.clickloginbutton()
    await logout.clicklogout()
    await logout.asserstionmethod()
})