interface Promotion { id:string; title:string; meta:string; description:string; alt:string; image:string; href:string; pixelated?:boolean }

// To add a game, add one entry here and a 1200×1000 WebP in assets/. Keep the top third quiet: the copy sits on it.
const PROMOTIONS:readonly Promotion[]=[
  {id:'ai-nunchi-game',title:'AI 눈치게임',meta:'2분 게임',description:'AI가 고른 답을 맞혀보세요',alt:'여섯 AI 로봇과 주황 고양이가 겨루는 픽셀아트 게임',image:'/assets/ai-nunchi-slide.webp',href:'https://ai-nunchi-game.hyunolike.dev/',pixelated:true},
  {id:'cat-insurer',title:'고양이 보험사',meta:'7일 경영 게임',description:'고양이 사장이 되어 이웃을 지켜주세요',alt:'보험 가게 앞에서 손을 흔드는 토끼, 고양이 사장, 곰, 고래',image:'/assets/cat-insurer-slide.webp',href:'https://cat-insurer.pages.dev/'}
];
const INTERVAL=5_000;
const SWIPE_DISTANCE=40;

function shuffle<T>(values:readonly T[]){
  const result=[...values];
  for(let i=result.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[result[i],result[j]]=[result[j]!,result[i]!];}
  return result;
}

/** `null` means every game; otherwise a space-separated list of ids where unknown ids are ignored. */
export type PromotionSelection=string|null;

export const promotionMarkup=`<aside class="promotion" aria-label="게임 홍보" hidden>
  <div class="promotion-viewport"><div class="promotion-track"></div></div>
  <div class="promotion-controls" role="group" aria-label="게임 홍보 넘기기" hidden>
    <span class="promotion-status" aria-live="off"></span>
    <span class="promotion-pill"><span class="promotion-count" aria-hidden="true"></span>
    <button type="button" class="promotion-prev" aria-label="이전 게임"><svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16"><path d="m10 4-4 4 4 4" fill="none" stroke="currentColor" stroke-width="1.5"/></svg></button>
    <button type="button" class="promotion-next" aria-label="다음 게임"><svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16"><path d="m6 4 4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.5"/></svg></button></span>
    <button type="button" class="promotion-pause"><span class="pause-icon" aria-hidden="true"></span></button>
  </div>
</aside>`;

export class PromotionCarousel {
  // Shuffled once per page view so the first game varies but does not jump on refresh.
  private order=shuffle(PROMOTIONS);
  private games:Promotion[]=[];
  private current=0;
  private timer?:ReturnType<typeof setInterval>;
  private active=false;
  private paused=false;
  private hovered=false;
  private swipeStart?:number;
  private swiped=false;
  private track:HTMLElement;
  private controls:HTMLElement;
  private pause:HTMLButtonElement;

  constructor(private slot:HTMLElement,private motion:MediaQueryList,private togglePause:()=>void){
    this.track=slot.querySelector('.promotion-track')!;
    this.controls=slot.querySelector('.promotion-controls')!;
    this.pause=slot.querySelector('.promotion-pause')!;
    slot.querySelector('.promotion-prev')!.addEventListener('click',()=>this.move(-1));
    slot.querySelector('.promotion-next')!.addEventListener('click',()=>this.move(1));
    this.pause.addEventListener('click',()=>this.togglePause());
    slot.addEventListener('pointerenter',()=>{this.hovered=true;this.syncTimer();});
    slot.addEventListener('pointerleave',()=>{this.hovered=false;this.syncTimer();});
    slot.addEventListener('focusin',()=>this.syncTimer());
    slot.addEventListener('focusout',()=>queueMicrotask(()=>this.syncTimer()));
    this.track.addEventListener('pointerdown',event=>{this.swiped=false;this.swipeStart=event.isPrimary&&event.pointerType!=='mouse'?event.clientX:undefined;});
    this.track.addEventListener('pointercancel',()=>{this.swipeStart=undefined;});
    this.track.addEventListener('pointerup',event=>{
      if(this.swipeStart===undefined||this.games.length<2)return;
      const distance=event.clientX-this.swipeStart;this.swipeStart=undefined;
      if(Math.abs(distance)<SWIPE_DISTANCE)return;
      this.swiped=true;this.move(distance<0?1:-1);
    });
    this.track.addEventListener('click',event=>{if(this.swiped&&event.detail)event.preventDefault();this.swiped=false;},true);
  }

  /** Chooses which games to show. A missing asset base or an empty selection hides the slot. */
  update(selection:PromotionSelection,visible:boolean,assetBase:URL|undefined,loadImages:boolean){
    const ids=selection?.split(/\s+/);
    const games=this.order.filter(game=>!ids||ids.includes(game.id));
    if(games.map(game=>game.id).join()!==this.games.map(game=>game.id).join()){
      const currentId=this.games[this.current]?.id;
      this.games=games;
      this.current=Math.max(0,games.findIndex(game=>game.id===currentId));
      this.track.replaceChildren(...games.map(game=>this.slide(game)));
      this.show();
    }
    this.slot.hidden=!visible||!assetBase||!games.length;
    this.controls.hidden=games.length<2;
    if(!this.slot.hidden&&loadImages)this.track.querySelectorAll<HTMLImageElement>('.promotion-image').forEach((image,i)=>{
      const source=new URL(games[i]!.image,assetBase).href;
      if(image.src!==source){image.hidden=false;image.src=source;}
    });
    this.syncTimer();
  }

  /** `active` is false while the panel is closed or the widget is detached. */
  sync(active:boolean,paused:boolean){
    this.active=active;this.paused=paused;
    if(!active)this.hovered=false;
    this.pause.hidden=this.motion.matches;
    this.pause.setAttribute('aria-label',paused?'게임 홍보 자동 넘김 시작':'게임 홍보 자동 넘김 정지');
    this.pause.setAttribute('aria-pressed',String(paused));
    this.syncTimer();
  }

  private slide(game:Promotion){
    const slide=document.createElement('div');slide.className='promotion-slide';slide.dataset.game=game.id;
    const link=document.createElement('a');link.className='promotion-link';link.href=game.href;link.target='_blank';link.rel='noopener noreferrer';link.setAttribute('aria-label',`${game.title} 게임 시작 (새 창)`);
    link.innerHTML='<img class="promotion-image" width="1200" height="1000" decoding="async" draggable="false"><span class="promotion-copy"><span class="promotion-meta"><span class="promotion-label">홍보</span><span class="promotion-kind"></span></span><strong></strong><span class="promotion-description"></span><span class="promotion-cta">게임 시작 <span aria-hidden="true">↗</span></span></span>';
    const image=link.querySelector('img')!;
    image.alt=game.alt;image.classList.toggle('pixelated',Boolean(game.pixelated));
    image.addEventListener('error',()=>{image.hidden=true;});
    link.querySelector('.promotion-kind')!.textContent=game.meta;
    link.querySelector('strong')!.textContent=game.title;
    link.querySelector('.promotion-description')!.textContent=game.description;
    slide.append(link);
    return slide;
  }
  private move(step:number){
    this.current=(this.current+step+this.games.length)%this.games.length;
    this.announce(true);
    this.show();
    // A manual move gets a full interval before the next automatic one.
    this.stopTimer();this.syncTimer();
  }
  private show(){
    this.track.style.transform=`translateX(${-100*this.current}%)`;
    [...this.track.children].forEach((slide,i)=>slide.toggleAttribute('inert',i!==this.current));
    const total=this.games.length;
    this.slot.querySelector('.promotion-count')!.textContent=`${this.current+1}/${total}`;
    this.slot.querySelector('.promotion-status')!.textContent=total?`전체 ${total}개 중 ${this.current+1}번째, ${this.games[this.current]!.title}`:'';
  }
  /** Moves the reader makes are announced; automatic ones must not interrupt. */
  private announce(value:boolean){this.slot.querySelector('.promotion-status')!.setAttribute('aria-live',value?'polite':'off');}
  private stopTimer(){if(this.timer)clearInterval(this.timer);this.timer=undefined;}
  private syncTimer(){
    const run=this.active&&!document.hidden&&!this.slot.hidden&&this.games.length>1&&!this.paused&&!this.hovered&&!this.motion.matches&&!this.slot.querySelector(':focus-visible');
    if(!run)this.stopTimer();
    else this.timer??=setInterval(()=>{this.current=(this.current+1)%this.games.length;this.announce(false);this.show();},INTERVAL);
  }
}
