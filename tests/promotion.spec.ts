import {test,expect} from '@playwright/test';

const result={window:'24h',generatedAt:'2026-12-26T00:00:00Z',metric:'deduplicatedViews',items:[{postId:'81',title:'인기글',url:'https://hyunolike.tistory.com/81',views:28,rank:1}]};

test('promotion follows five ranks, serves a real asset and links directly to game',async({page})=>{
  const writes:string[]=[];
  page.on('request',r=>{if(r.method()==='POST')writes.push(r.url());});
  await page.goto('/');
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
  await expect.poll(()=>page.locator('.promotion-image').evaluate((el:HTMLImageElement)=>el.complete&&el.naturalWidth===1200&&el.naturalHeight===480)).toBe(true);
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
  await page.locator('blog-live-ranking').evaluate(el=>el.setAttribute('api-base','https://widgets.test/subpath'));
  await page.getByRole('button',{name:'인기글 전체 보기'}).click();
  await page.locator('.promotion-link').scrollIntoViewIfNeeded();
  await expect.poll(()=>images.length).toBe(1);
  expect(images).toEqual(['https://widgets.test/assets/ai-nunchi-banner.webp']);
  await expect(page.locator('.promotion-image')).toBeHidden();
  await expect(page.getByRole('link',{name:'AI 눈치게임 게임 시작 (새 창)'})).toBeVisible();
  await expect(page.locator('.promotion-description')).toHaveText('AI가 고른 답을 맞혀보세요');
  await page.locator('blog-live-ranking').evaluate(el=>el.setAttribute('api-base','javascript:alert(1)'));
  await expect(page.locator('.promotion')).toBeHidden();
});

for(const width of [320,390,1440])test(`banner fits ${width}px and 300px container`,async({page})=>{
  await page.setViewportSize({width,height:1000});
  await page.goto('/');
  await page.getByRole('button',{name:'인기글 전체 보기'}).click();
  const link=page.locator('.promotion-link');
  await link.scrollIntoViewIfNeeded();
  await expect(link).toBeInViewport();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
  await page.screenshot({path:`docs/images/promotion-${width}.png`,fullPage:true});
  await page.locator('blog-live-ranking').evaluate(el=>(el as HTMLElement).style.width='min(300px,100%)');
  expect(await page.locator('.promotion').evaluate(el=>el.scrollWidth<=el.clientWidth)).toBe(true);
  await link.focus();
  await expect(link).toBeFocused();
  await page.mouse.click(0,0);
  await expect(page.locator('.promotion')).toBeHidden();
});
