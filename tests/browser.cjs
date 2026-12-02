const assert = require('node:assert/strict');
const {chromium} = require('playwright');
const {pathToFileURL} = require('node:url');
const path = require('node:path');

(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROME_BIN,
    args: ['--no-sandbox']
  });
  try {
    for (const [name, viewport] of [
      ['desktop',{width:1440,height:900}],
      ['phone',{width:390,height:844}],
      ['landscape',{width:844,height:390}]
    ]) {
      const page = await browser.newPage({viewport,deviceScaleFactor:2});
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      page.on('console', message => {if(message.type()==='error') errors.push(message.text());});
      await page.goto(process.env.MARKETWORKS_URL || pathToFileURL(path.resolve(__dirname,'../index.html')).href);
      await page.getByRole('button',{name:'Concepts',exact:true}).click();
      await page.getByText('Liquidity and market depth',{exact:true}).click();
      await page.getByText(/If sellers offer 3 shares/).waitFor();
      await page.getByRole('button',{name:'Close',exact:true}).click();
      await page.getByRole('button',{name:'Buy 48 shares'}).click();
      assert.equal(await page.evaluate(()=>Sim.state.parameters.qty),48);
      await page.getByRole('button',{name:'Start journey'}).click();
      await page.waitForFunction(()=>Sim.state.index===-1 && Sim.state.distance>0);
      await page.waitForFunction(() => Sim.state.index === 0);
      await page.getByRole('button',{name:'Pause',exact:true}).click();
      await page.waitForTimeout(100);
      assert.equal(await page.evaluate(() => Sim.state.index),0);
      for(let i=1;i<12;i++){
        await page.getByRole('button',{name:'Next station'}).click();
        if(i===1) await page.waitForFunction(()=>Sim.state.index===0 && Sim.state.distance>World.route.cum[1]);
        await page.waitForFunction(index => Sim.state.index===index,i);
        if(i===1) await page.locator('#speed').selectOption('8');
        if(i===8){
          const bucket=page.getByLabel('Regroup these same trades');
          await bucket.selectOption('60');
          await page.getByText(/1 candle from the same/).waitFor();
          await bucket.selectOption('5');
        }
        if(i===5){
          const lots=page.locator('.queue button');
          await lots.first().click();
          await page.getByText(/Check price first/).waitFor();
          await lots.last().click();
          await lots.nth(1).click();
          await page.getByText(/Practice order filled/).waitFor();
        }
        if(i===3){
          const best=await page.evaluate(()=>Market.quotes(Sim.state.book).asks[0].price);
          const btn=page.getByRole('button',{name:'₹'+(best/100).toFixed(2),exact:true});
          await btn.click();
          await page.getByText(/has first priority/).waitFor();
          assert(await btn.isDisabled());
        }
      }
      const result = await page.evaluate(() => {
        const s=Sim.state;
        return {history:s.history.length, candles:s.candles, fills:s.result.fills,
          cash:s.account.cash, units:s.account.units, starting:s.start, dimensions:{
            horizontal:document.documentElement.scrollWidth <= innerWidth &&
              document.getElementById('about').getBoundingClientRect().right <= innerWidth,
            controls:document.getElementById('controls').getBoundingClientRect().bottom <= innerHeight
          }};
      });
      assert.equal(result.history,12);
      const expected = result.fills.reduce((totals, fill) => ({
        cash:totals.cash-fill.value-fill.fee, units:totals.units+fill.qty
      }),result.starting);
      assert.deepEqual({cash:result.cash,units:result.units},expected);
      for(const candle of result.candles){
        const fills=result.fills.filter(f=>f.time>=candle.time&&f.time<candle.time+5);
        assert.deepEqual([candle.open,candle.high,candle.low,candle.close,candle.volume],
          [fills[0].price,Math.max(...fills.map(f=>f.price)),Math.min(...fills.map(f=>f.price)),fills.at(-1).price,fills.reduce((n,f)=>n+f.qty,0)]);
      }
      assert.deepEqual(result.dimensions,{horizontal:true,controls:true});
      if(process.env.MARKETWORKS_SCREENSHOTS) await page.screenshot({path:path.join(process.env.MARKETWORKS_SCREENSHOTS,name+'.png')});
      await page.getByRole('button',{name:'Reset tour'}).click();
      await page.locator('#speed').selectOption('8');
      for(let i=0;i<12;i++) {
        await page.getByRole('button',{name:'Next station'}).click();
        await page.waitForFunction(index=>Sim.state.index===index,i);
      }
      assert.deepEqual(await page.evaluate(()=>Sim.state.result.fills),result.fills);
      await page.getByRole('button',{name:'Experiment lab'}).click();
      await page.getByLabel('Order shares').fill('35');
      await page.getByRole('button',{name:'Apply and reset journey'}).click();
      assert.equal(await page.evaluate(()=>Sim.state.parameters.qty),35);
      assert.deepEqual(errors,[]);
      console.log(name+' passed');
      await page.close();
    }
  } finally {
    await browser.close();
  }
})().catch(error=>{console.error(error);process.exitCode=1;});
