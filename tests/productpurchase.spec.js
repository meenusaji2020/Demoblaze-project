import { test,expect } from '@playwright/test'
import data from '../util/logincredendial.json' with {type:'json'}
import { Loginpage } from '../pages/loginpage'
import { Productpage } from '../pages/addtocartpage'
import { Productpurchase } from '../pages/productpurchasepage'
import data1 from '../util/productpurchacecredentials.json' with {type:'json'}

test('Login with valid credentials -> Select a product under Phones-> Add to Cart -> Click "ok" on the popup -> Add details -> Purchase',async({page})=>{
    const usernamevalue=data.validusername
    const passwordvalue=data.validpassword
    const name=data1.namevalue
    const country=data1.countryname
    const city=data1.cityname
    const creditcard=data1.creditcardnumber
    const month=data1.monthvalue
    const year=data1.yearvalue
    const login=new Loginpage(page)
    const productpage=new Productpage(page)
    const productpurchase=new Productpurchase(page)
    await login.navigatetoapplication()
    await login.clickloginicon()
    await login.logindatadata(usernamevalue,passwordvalue)
    await login.clickloginbutton()
    await productpage.clickproductbutton()
    await productpage.handlealert()
    await productpage.clickaddtocartbutton()
    await productpurchase.clickcart()
    await productpurchase.clickplaceorder()
    await productpurchase.fillnamefield(name)
    await productpurchase.fillcountryfield(country)
    await productpurchase.fillcity(city)
    await productpurchase.fillcreditcard(creditcard)
    await productpurchase.fillmonth(month)
    await productpurchase.fillyear(year)
    await productpurchase.productpurchasealert()
    await productpurchase.clickpurchsebutton()
})

test(' Purchase9.  Login with valid credentials -> Select a product under Monitors-> Add to Cart -> Click "ok" on the popup -> Add details -> Purchase ',async({page})=>{
    const usernamevalue=data.validusername
    const passwordvalue=data.validpassword
    const name=data1.namevalue
    const country=data1.countryname
    const city=data1.cityname
    const creditcard=data1.creditcardnumber
    const month=data1.monthvalue
    const year=data1.yearvalue
    const login=new Loginpage(page)
    const productpage=new Productpage(page)
    const productpurchase=new Productpurchase(page)
    await login.navigatetoapplication()
    await login.clickloginicon()
    await login.logindatadata(usernamevalue,passwordvalue)
    await login.clickloginbutton()
    await productpurchase.clickmonitor()
    await productpurchase.clickselectedmonitor()
    await productpage.handlealert()
    await productpage.clickaddtocartbutton()
    await productpurchase.clickcart()
    await productpurchase.clickplaceorder()
    await productpurchase.productpurchasedata(name,country,city,creditcard,month,year)
    await productpurchase.productpurchasealert()
    await productpurchase.clickpurchsebutton()
})

