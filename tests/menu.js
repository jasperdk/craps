// Drive the same navigation as a player. Only the board and help are on the play screen.
async function menu(page,selector){
 await page.click('#menu');
 await page.click('#mainMenu '+selector)
}
async function setting(page,selector,value){
 await menu(page,'#settings');
 if(value===undefined)await page.click(selector);
 else await page.selectOption(selector,value);
 await page.click('#close')
}
module.exports={menu,setting}
