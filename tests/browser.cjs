const assert = require('node:assert/strict');
const {chromium} = require('playwright');
const {pathToFileURL} = require('node:url');
const path = require('node:path');
const fs = require('node:fs');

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
      const recordVideo=process.env.MARKETWORKS_RECORDINGS?{dir:process.env.MARKETWORKS_RECORDINGS,size:viewport}:undefined;
      const page = await browser.newPage({viewport,deviceScaleFactor:2,recordVideo});
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      page.on('console', message => {if(message.type()==='error') errors.push(message.text());});
      await page.goto(process.env.MARKETWORKS_URL || pathToFileURL(path.resolve(__dirname,'../index.html')).href);
      if (name === 'desktop') {
        const route = page.url();
        await page.goto(route + '#lesson-path');
        await page.getByRole('button', {name:'Next print'}).click();
        await page.getByText(/Target crossed first/).waitFor();
        await page.getByRole('button', {name:'Low first'}).click();
        await page.getByRole('button', {name:'Next print'}).click();
        await page.getByText(/Stop crossed first/).waitFor();
        const course = await page.evaluate(() => {
          return Curriculum.lessons.map(item => ({
            title:item.title, answer:item.answer, option:Array.from(document.querySelector('#jump').options).find(opt=>opt.text===item.title).value
          }));
        });
        for (const item of course) {
          await page.getByLabel('Browse lessons').selectOption(item.option);
          await page.getByRole('heading', {name:item.title,exact:true}).waitFor();
          await page.getByRole('button', {name:'Practice',exact:true}).click();
          await page.locator('#case-answer').fill(String(item.answer));
          await page.getByRole('button', {name:'Check answer'}).click();
          await page.locator('.knowledge-check [role=status]').filter({hasText:/^Correct/}).waitFor();
        }
        await page.goto(route);
        await page.reload();
      }
      await page.getByRole('button', {name:'Issue 250 shares'}).click();
      assert.equal(await page.locator('.register strong').innerText(), '4%');
      await page.getByRole('button', {name:'Try the numbers'}).click();
      await page.locator('.case-choices:visible').getByRole('button',{name:'1,000',exact:true}).click();
      assert.equal(await page.locator('.case-reading output').innerText(), '2.5 %');
      await page.locator('#case-answer').fill('5');
      await page.getByRole('button', {name:'Check answer'}).click();
      await page.getByText(/Try again. Divide your unchanged/).waitFor();
      await page.locator('#case-answer').fill('2.5');
      await page.getByRole('button', {name:'Check answer'}).click();
      await page.getByText(/Correct. 2.5/).waitFor();
      await page.getByLabel('Browse lessons').selectOption('8');
      await page.getByText('Nifty 50 · 4 June 2024', {exact:true}).waitFor();
      await page.getByLabel('Browse lessons').selectOption('greeks');
      await page.getByRole('heading', {name:'Why an option premium changes'}).waitFor();
      await page.getByRole('button', {name:'Calls, puts and premium',exact:true}).click();
      await page.getByRole('heading', {name:'Calls, puts and premium'}).waitFor();
      await page.locator('#evidence summary').click();
      assert((await page.locator('#evidence a').first().getAttribute('href')).includes('/varsity/chapter/'));
      await page.getByLabel('Browse lessons').selectOption('3');
      await page.locator('#panel').getByText(/If sellers offer 3 shares/).waitFor();
      await page.getByLabel('Browse lessons').selectOption('');
      const selling=name==='phone';
      if(selling) await page.getByRole('button',{name:'Sell',exact:true}).click();
      await page.getByRole('button',{name:selling?'Sell 48 shares':'Buy 48 shares'}).click();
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
        if(i===6){
          await page.locator('.party').filter({hasText:selling?'SellerYou':'BuyerYou'}).waitFor();
          await page.getByRole('button',{name:'View next match'}).click();
          await page.getByText(/Matched trade · 2 of/).waitFor();
          if(process.env.MARKETWORKS_SCREENSHOTS){
            await page.locator('#panel').evaluate(el=>{el.scrollTop=0;});
            await page.waitForTimeout(550);
            await page.screenshot({path:path.join(process.env.MARKETWORKS_SCREENSHOTS,'marketworks-'+name+'.png')});
          }
        }
        if(i===8){
          await page.locator('#speed').selectOption('1');
          await page.getByRole('button',{name:'Replay station action'}).click();
          await page.waitForFunction(()=>Sim.state.sceneTime>.85);
          await page.getByRole('button',{name:'Pause',exact:true}).click();
          const frozen=await page.evaluate(()=>[Sim.state.sceneTime,Sim.state.clock,Sim.state.distance]);
          await page.waitForTimeout(180);
          assert.deepEqual(await page.evaluate(()=>[Sim.state.sceneTime,Sim.state.clock,Sim.state.distance]),frozen);
          await page.getByRole('button',{name:'Resume',exact:true}).click();
          await page.locator('#speed').selectOption('8');
          await page.waitForFunction(()=>!Sim.state.playing);
          assert.equal(await page.evaluate(()=>Math.min(Sim.state.result.fills.length,Math.floor(Sim.state.sceneTime/.8))),await page.evaluate(()=>Sim.state.result.fills.length));
          const bucket=page.getByLabel('Regroup these same trades');
          await bucket.selectOption('60');
          await page.getByText(/1 candle from the same/).waitFor();
          await bucket.selectOption('5');
        }
        if(i===5){
          const lots=page.locator('.queue button');
          await lots.first().click();
          await page.getByText(/Check price first/).waitFor();
          if(name==='desktop'){
            // The camera can still be settling on slower devices. Sample the painted target.
            const point=await page.evaluate(()=>new Promise(resolve=>{
              const original=Render.draw;
              let previous;
              let stableFrames = 0;
              Render.draw=(ctx,camera,...args)=>{
                original(ctx,camera,...args);
                const {x,y,w,h}=camera.targets.find(target=>target.lot===Number(document.querySelector('.queue button:last-child').dataset.lot));
                stableFrames = previous && Math.hypot(x - previous.x, y - previous.y) < 0.1 ? stableFrames + 1 : 0;
                previous = {x, y};
                if (stableFrames >= 4) {
                  Render.draw = original;
                  resolve({x:x+w/2,y:y+h/2});
                }
              };
            }));
            await page.mouse.click(point.x,point.y);
            await page.getByText(/^Matched .*still needed/).waitFor();
            assert(await lots.last().isDisabled());
          }else await lots.last().click();
          await lots.nth(1).click();
          await page.getByText(/Practice order filled/).waitFor();
        }
        if(i===3){
          const best=await page.evaluate(()=>Market.quotes(Sim.state.book)[Sim.state.parameters.side==='buy'?'asks':'bids'][0].price);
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
        cash:totals.cash+(selling?fill.value:-fill.value)-fill.fee, units:totals.units+(selling?-fill.qty:fill.qty)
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
      await page.getByRole('button',{name:'Experiment lab'}).click();
      await page.getByLabel('Reduce movement').check();
      await page.getByLabel('Order type',{exact:true}).selectOption('limit');
      await page.getByLabel('Limit price').fill(selling?'150':'80');
      await page.getByRole('button',{name:'Apply and reset journey'}).click();
      for(let i=0;i<=6;i++){
        await page.getByRole('button',{name:'Next station'}).click();
        await page.waitForFunction(n=>Sim.state.index===n,i);
      }
      await page.getByText('No buyer–seller match',{exact:true}).waitFor();
      await page.getByRole('button',{name:'Cancel resting balance'}).click();
      assert.deepEqual(await page.evaluate(()=>[Sim.state.result.fills.length,Sim.state.result.rest,Sim.state.book.some(l=>l.id===Sim.state.order.id)]),[0,false,false]);
      await page.getByRole('button',{name:'Overview'}).click();
      assert.equal(await page.getByLabel('Follow',{exact:true}).isChecked(),false);
      assert.deepEqual(errors,[]);
      console.log(name+' passed');
      const video=page.video();
      await page.close();
      if(video) fs.renameSync(await video.path(),path.join(process.env.MARKETWORKS_RECORDINGS,'marketworks-'+name+'.webm'));
    }
  } finally {
    await browser.close();
  }
})().catch(error=>{console.error(error);process.exitCode=1;});
