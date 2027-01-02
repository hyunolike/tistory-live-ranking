import {test,expect,type Page} from '@playwright/test';

const nunchi='AI 눈치게임 게임 시작 (새 창)',cat='고양이 보험사 게임 시작 (새 창)';
const only=(page:Page,value:string)=>page.locator('blog-live-ranking').evaluate((el,value)=>el.setAttribute('promotion',value),value);
// 0.99 keeps the declared order (AI 눈치게임 first); 0 reverses the two games.
const pin=(page:Page,value:number)=>page.addInitScript(value=>{Math.random=()=>value;},value);
// Exactly one slide is interactive; the others are inert.
const current=(page:Page)=>page.locator('.promotion-slide:not([inert]) .promotion-link');
const expand=(page:Page)=>page.getByRole('button',{name:'인기글 전체 보기'}).click();

const result={window:'24h',generatedAt:'2026-12-26T00:00:00Z',metric:'deduplicatedViews',items:[{postId:'81',title:'인기글',url:'https://hyunolike.tistory.com/81',views:28,rank:1}]};

test('promotion follows five ranks, serves a real asset and links directly to game',async({page})=>{
  const writes:string[]=[];
  page.on('request',r=>{if(r.method()==='POST')writes.push(r.url());});
  await page.goto('/');
  await only(page,'ai-nunchi-game');
  await expect(page.locator('.promotion')).toBeHidden();
  expect(await page.locator('blog-live-ranking').evaluate(el=>el.getBoundingClientRect().height)).toBeLessThan(60);
  await page.getByRole('button',{name:'인기글 전체 보기'}).click();
  await expect(page.locator('.posts > li')).toHaveCount(5);
  await expect(page.locator('.posts .promotion')).toHaveCount(0);
  expect(await page.locator('.promotion').evaluate(el=>Boolean(el.previousElementSibling?.classList.contains('state')))).toBe(true);
  const link=page.getByRole('link',{name:'AI 눈치게임 게임 시작 (새 창)'});
  await expect(link).toBeVisible();
  await expect(link).toHaveAttribute('href','https://ai-nunchi-game.hyunolike.dev/');
  await expect(link).toHaveAttribute('rel','noopener noreferrer');
  await expect(page.locator('.promotion-label')).toHaveText('홍보');
  await page.locator('.promotion-image').scrollIntoViewIfNeeded();
  await expect.poll(()=>page.locator('.promotion-image').evaluate((el:HTMLImageElement)=>el.complete&&el.naturalWidth===1200&&el.naturalHeight===1000)).toBe(true);
  await link.focus();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('button',{name:'인기글 전체 보기'})).toBeFocused();
  await expect(link).toBeHidden();
  expect(writes).toEqual([]);
});

test('opt-in changes do not fetch rankings or change selected period',async({page})=>{
  let calls=0;
  await page.route('**/api/rankings?*',r=>{calls++;return r.fulfill({json:{...result,window:new URL(r.request().url()).searchParams.get('window')}});});
  await page.goto('/?live=1');
  await page.getByRole('button',{name:'인기글 전체 보기'}).click();
  await page.getByRole('button',{name:'최근 1시간',exact:true}).click();
  await expect(page.locator('.posts > li')).toHaveCount(1);
  await expect.poll(()=>calls).toBe(2);
  for(const value of [null,'unknown','ai-nunchi-game']){
    await page.locator('blog-live-ranking').evaluate((el,value)=>value===null?el.removeAttribute('promotion'):el.setAttribute('promotion',value),value);
    if(value==='ai-nunchi-game')await expect(page.locator('.promotion')).toBeVisible();else await expect(page.locator('.promotion')).toBeHidden();
  }
  await expect(page.getByRole('button',{name:'최근 1시간',exact:true})).toHaveAttribute('aria-pressed','true');
  expect(calls).toBe(2);
});

test('owner blog shows promotion without an attribute; other blogs and explicit opt-out do not',async({page})=>{
  const other='https://other.tistory.com',otherId='0123456789abcdef0123456789abcdef';
  await page.route('**/api/rankings?*',r=>{
    const owner=new URL(r.request().url()).searchParams.get('site')!==otherId;
    const origin=owner?'https://hyunolike.tistory.com':other;
    return r.fulfill({json:{...result,blogOrigin:origin,items:[{...result.items[0],url:`${origin}/81`}]}});
  });
  await page.goto('/?live=1');
  const install=(attrs:Record<string,string>)=>page.locator('blog-live-ranking').evaluate((el,attrs)=>{
    const next=document.createElement('blog-live-ranking');
    for(const [key,value]of Object.entries(attrs))next.setAttribute(key,value);
    el.replaceWith(next);
  },attrs);
  const promotion=page.locator('.promotion');
  const open=async()=>{await page.getByRole('button',{name:'인기글 전체 보기'}).click();await expect(page.locator('.posts > li')).toHaveCount(1);};
  const owner={site:'hyunolike','blog-origin':'https://hyunolike.tistory.com'};

  await install(owner);await open();
  await expect(promotion).toBeVisible();
  await expect(page.locator('.promotion-slide')).toHaveCount(2);
  await page.locator('blog-live-ranking').evaluate(el=>el.setAttribute('promotion','none'));
  await expect(promotion).toBeHidden();
  await page.locator('blog-live-ranking').evaluate(el=>el.removeAttribute('promotion'));
  await expect(promotion).toBeVisible();

  await install({site:otherId,'blog-origin':other});await open();
  await expect(promotion).toBeHidden();
});

test('empty and initial failure hide promotion; retry restores it; cached failure keeps it',async({page})=>{
  await page.clock.install();
  let state='fail';
  await page.route('**/api/rankings?*',r=>r.fulfill(state==='fail'?{status:503,json:{error:'down'}}:{json:{...result,items:state==='empty'?[]:result.items}}));
  await page.goto('/?live=1');
  await page.getByRole('button',{name:'인기글 전체 보기'}).click();
  await expect(page.getByRole('button',{name:'다시 불러오기'})).toBeVisible();
  await expect(page.locator('.promotion')).toBeHidden();
  state='empty';
  await page.getByRole('button',{name:'다시 불러오기'}).click();
  await expect(page.getByText('아직 집계된 글이 없습니다.')).toBeVisible();
  await expect(page.locator('.promotion')).toBeHidden();
  state='ok';
  await page.clock.fastForward(60_000);
  await expect(page.locator('.promotion')).toBeVisible();
  state='fail';
  await page.clock.fastForward(60_000);
  await expect(page.getByText('갱신하지 못했습니다. 이전 결과를 표시합니다.')).toBeVisible();
  await expect(page.locator('.promotion')).toBeVisible();
});

test('asset uses API origin and broken image retains usable text and game link',async({page})=>{
  const images:string[]=[];
  await page.route('https://widgets.test/assets/**',r=>{images.push(r.request().url());return r.abort();});
  await page.goto('/');
  await only(page,'ai-nunchi-game');
  await page.locator('blog-live-ranking').evaluate(el=>el.setAttribute('api-base','https://widgets.test/subpath'));
  await page.getByRole('button',{name:'인기글 전체 보기'}).click();
  await page.locator('.promotion-link').scrollIntoViewIfNeeded();
  await expect.poll(()=>images.length).toBe(1);
  expect(images).toEqual(['https://widgets.test/assets/ai-nunchi-slide.webp']);
  await expect(page.locator('.promotion-image')).toBeHidden();
  await expect(page.getByRole('link',{name:'AI 눈치게임 게임 시작 (새 창)'})).toBeVisible();
  await expect(page.locator('.promotion-description')).toHaveText('AI가 고른 답을 맞혀보세요');
  await page.locator('blog-live-ranking').evaluate(el=>el.setAttribute('api-base','javascript:alert(1)'));
  await expect(page.locator('.promotion')).toBeHidden();
});

for(const width of [320,390,1440])test(`banner fits ${width}px and 300px container`,async({page})=>{
  await page.setViewportSize({width,height:1000});
  await pin(page,0);
  await page.goto('/');
  await page.getByRole('button',{name:'인기글 전체 보기'}).click();
  const link=page.getByRole('link',{name:cat});
  await link.scrollIntoViewIfNeeded();
  await expect(link).toBeInViewport();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
  await page.screenshot({path:`docs/images/promotion-${width}.png`,fullPage:true});
  await page.locator('blog-live-ranking').evaluate(el=>(el as HTMLElement).style.width='min(300px,100%)');
  expect(await page.locator('.promotion').evaluate(el=>el.scrollWidth<=el.clientWidth)).toBe(true);
  // Controls and the start label share the bottom edge of the picture without touching.
  const controls=(await page.locator('.promotion-controls').boundingBox())!,cta=(await page.locator('.promotion-slide:not([inert]) .promotion-cta').boundingBox())!;
  expect(controls.x+controls.width).toBeLessThanOrEqual(cta.x-4);
  for(const button of await page.locator('.promotion-controls button').all()){
    const box=(await button.boundingBox())!;
    expect(Math.min(box.width,box.height)).toBeGreaterThanOrEqual(24);
  }
  await link.focus();
  await expect(link).toBeFocused();
  await page.mouse.click(0,0);
  await expect(page.locator('.promotion')).toBeHidden();
});

test('random order decides the first game and both games share the slot',async({page})=>{
  for(const [value,first,second]of [[0.99,nunchi,cat],[0,cat,nunchi]] as const){
    await pin(page,value);
    await page.goto('/');
    await expand(page);
    await expect(current(page)).toHaveAttribute('aria-label',first);
    await page.locator('.promotion').scrollIntoViewIfNeeded();
    await expect(current(page)).toBeInViewport({ratio:.9});
    // Tab skips the off-screen slide and goes straight to the controls.
    await current(page).focus();
    await page.keyboard.press('Tab');
    await expect(page.getByRole('button',{name:'이전 게임'})).toBeFocused();
    await expect(page.locator('.promotion-count')).toHaveText('1/2');
    await page.getByRole('button',{name:'다음 게임'}).click();
    await expect(current(page)).toHaveAttribute('aria-label',second);
    await expect(current(page)).toBeInViewport({ratio:.9});
    await expect(page.locator('.promotion-count')).toHaveText('2/2');
    await page.getByRole('button',{name:'다음 게임'}).click();
    await expect(page.locator('.promotion-count')).toHaveText('1/2');
    await page.getByRole('button',{name:'이전 게임'}).click();
    await expect(current(page)).toHaveAttribute('aria-label',second);
  }
});

test('cat insurer slide has a real image, promotion label and direct game link',async({page})=>{
  await page.goto('/');
  await only(page,'cat-insurer');
  await expand(page);
  const link=page.getByRole('link',{name:cat});
  await expect(link).toHaveAttribute('href','https://cat-insurer.pages.dev/');
  await expect(link).toHaveAttribute('rel','noopener noreferrer');
  await expect(page.locator('.promotion-label')).toHaveText('홍보');
  await expect.poll(()=>page.locator('.promotion-image').evaluate((el:HTMLImageElement)=>el.complete&&el.naturalWidth===1200&&el.naturalHeight===1000)).toBe(true);
  await expect(page.locator('.promotion-controls')).toBeHidden();
});

test('slides advance every 5s only while open, and stop on hover, pause, hidden tab and collapse',async({page})=>{
  await page.clock.install();
  await pin(page,0.99);
  await page.goto('/');
  const count=page.locator('.promotion-count');
  await page.clock.runFor(15_000);
  await expand(page);
  await expect(count).toHaveText('1/2');
  await page.clock.runFor(5_000);
  await expect(count).toHaveText('2/2');
  await page.clock.runFor(5_000);
  await expect(count).toHaveText('1/2');

  await page.locator('.promotion-copy').first().hover();
  await page.clock.runFor(15_000);
  await expect(count).toHaveText('1/2');
  await page.getByRole('button',{name:'게임 홍보 자동 넘김 정지'}).click();
  await page.locator('.heading').hover();
  await page.clock.runFor(15_000);
  await expect(count).toHaveText('1/2');
  await page.getByRole('button',{name:'게임 홍보 자동 넘김 시작'}).click();
  await page.locator('.heading').hover();
  await page.clock.runFor(5_000);
  await expect(count).toHaveText('2/2');

  const hide=(hidden:boolean)=>page.evaluate(hidden=>{Object.defineProperty(document,'hidden',{configurable:true,get:()=>hidden});document.dispatchEvent(new Event('visibilitychange'));},hidden);
  await hide(true);
  await page.clock.runFor(15_000);
  await expect(count).toHaveText('2/2');
  await hide(false);
  await page.keyboard.press('Escape');
  await page.mouse.click(0,0);
  await page.clock.runFor(15_000);
  await expect(count).toHaveText('2/2');
});

test('keyboard focus stops slides; reduced motion disables autoplay but keeps manual controls',async({page})=>{
  await page.clock.install();
  await pin(page,0.99);
  await page.goto('/');
  await expand(page);
  const count=page.locator('.promotion-count');
  await page.getByRole('button',{name:'최근 24시간',exact:true}).focus();
  for(let i=0;i<6;i++)await page.keyboard.press('Tab');
  await expect(page.getByRole('link',{name:nunchi})).toBeFocused();
  await page.clock.runFor(15_000);
  await expect(count).toHaveText('1/2');
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.mouse.click(0,0);
  await expand(page);
  await expect(page.locator('.promotion-pause')).toBeHidden();
  await page.clock.runFor(15_000);
  await expect(count).toHaveText('1/2');
  await page.getByRole('button',{name:'다음 게임'}).click();
  await expect(count).toHaveText('2/2');
});

test('horizontal touch swipe changes the game without opening it',async({page})=>{
  await pin(page,0.99);
  await page.goto('/');
  await expand(page);
  const swipe=(from:number,to:number)=>page.locator('.promotion-track').evaluate((el,[from,to])=>{
    const link=el.querySelector('.promotion-slide:not([inert]) a')!;
    const at=(type:string,clientX:number)=>link.dispatchEvent(new PointerEvent(type,{clientX,clientY:0,pointerType:'touch',isPrimary:true,bubbles:true,composed:true}));
    at('pointerdown',from);at('pointerup',to);
    return link.dispatchEvent(new MouseEvent('click',{detail:1,bubbles:true,composed:true,cancelable:true}));
  },[from,to]);
  expect(await swipe(300,200)).toBe(false);
  await expect(page.locator('.promotion-count')).toHaveText('2/2');
  expect(await swipe(200,300)).toBe(false);
  await expect(page.locator('.promotion-count')).toHaveText('1/2');
  // Browsers usually send no click after a real swipe; a later keyboard activation must still work.
  expect(await page.locator('.promotion-track').evaluate(el=>{
    const link=el.querySelector('.promotion-slide:not([inert]) a')!;
    const at=(type:string,clientX:number)=>link.dispatchEvent(new PointerEvent(type,{clientX,clientY:0,pointerType:'touch',isPrimary:true,bubbles:true,composed:true}));
    at('pointerdown',300);at('pointerup',200);
    let prevented=true;
    el.addEventListener('click',event=>{prevented=event.defaultPrevented;event.preventDefault();},{once:true});
    link.dispatchEvent(new MouseEvent('click',{detail:0,bubbles:true,composed:true,cancelable:true}));
    return prevented;
  })).toBe(false);
});

test('reader moves are announced while automatic moves stay silent',async({page})=>{
  await page.clock.install();
  await pin(page,0.99);
  await page.goto('/');
  await expand(page);
  const status=page.locator('.promotion-status');
  await page.clock.runFor(5_000);
  await expect(status).toHaveText('전체 2개 중 2번째, 고양이 보험사');
  await expect(status).toHaveAttribute('aria-live','off');
  // A touch or screen-reader tap leaves neither hover nor visible focus.
  await page.locator('.promotion-next').evaluate((el:HTMLElement)=>el.click());
  await expect(status).toHaveText('전체 2개 중 1번째, AI 눈치게임');
  await expect(status).toHaveAttribute('aria-live','polite');
});

test('returning to the tab keeps slides stopped under a stationary mouse',async({page})=>{
  await page.clock.install();
  await pin(page,0.99);
  await page.goto('/');
  await expand(page);
  await page.locator('.promotion-copy').first().hover();
  for(const hidden of [true,false])await page.evaluate(hidden=>{Object.defineProperty(document,'hidden',{configurable:true,get:()=>hidden});document.dispatchEvent(new Event('visibilitychange'));},hidden);
  await page.clock.runFor(15_000);
  await expect(page.locator('.promotion-count')).toHaveText('1/2');
});

test('refresh and period change keep the current slide',async({page})=>{
  await pin(page,0.99);
  await page.route('**/api/rankings?*',r=>r.fulfill({json:{...result,window:new URL(r.request().url()).searchParams.get('window')}}));
  await page.goto('/?live=1');
  await expand(page);
  await page.getByRole('button',{name:'다음 게임'}).click();
  await page.getByRole('button',{name:'최근 1시간',exact:true}).click();
  await expect(page.locator('.posts > li')).toHaveCount(1);
  await expect(current(page)).toHaveAttribute('aria-label',cat);
  await expect(page.locator('.promotion-count')).toHaveText('2/2');
});
