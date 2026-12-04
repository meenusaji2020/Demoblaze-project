import { test,expect } from '@playwright/test'
import data from '../util/logincredendial.json' with {type:'json'}
import { Loginpage } from '../pages/loginpage'
import { Productpage } from '../pages/addtocartpage'

test('Login with valid credentials -> Select a product -> Add to Cart -> Click ok on the popup',async({page})=>{
    const usernamevalue=data.validusername
    const passwordvalue=data.validpassword
    
    const login=new Loginpage(page)
    const productpage=new Productpage(page)
    await login.navigatetoapplication()
    await login.clickloginicon()
    await login.logindatadata(usernamevalue,passwordvalue)
    await login.clickloginbutton()
    await productpage.clickproductbutton()
    await productpage.handlealert()
    await productpage.clickaddtocartbutton()
})