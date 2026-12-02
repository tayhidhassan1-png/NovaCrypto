const sampleAssets = [
  { id:'bitcoin', name:'Bitcoin', symbol:'BTC', price:68420.48, change:2.84, volume:'$38.2B', marketCap:'$1.35T', color:'#f7931a', icon:'₿' },
  { id:'ethereum', name:'Ethereum', symbol:'ETH', price:3852.16, change:1.62, volume:'$18.7B', marketCap:'$462.8B', color:'#627eea', icon:'◆' },
  { id:'solana', name:'Solana', symbol:'SOL', price:172.30, change:5.21, volume:'$4.9B', marketCap:'$79.4B', color:'#14f195', icon:'≋' },
  { id:'binancecoin', name:'BNB', symbol:'BNB', price:592.18, change:-0.74, volume:'$1.8B', marketCap:'$87.6B', color:'#f3ba2f', icon:'◆' },
  { id:'ripple', name:'XRP', symbol:'XRP', price:0.5284, change:-1.12, volume:'$1.2B', marketCap:'$29.1B', color:'#d5dde7', icon:'X' },
  { id:'dogecoin', name:'Dogecoin', symbol:'DOGE', price:0.1648, change:3.47, volume:'$892M', marketCap:'$23.8B', color:'#c2a633', icon:'Ð' },
  { id:'cardano', name:'Cardano', symbol:'ADA', price:0.4521, change:0.96, volume:'$314M', marketCap:'$16.1B', color:'#3d66b5', icon:'A' },
  { id:'avalanche-2', name:'Avalanche', symbol:'AVAX', price:36.82, change:-2.18, volume:'$468M', marketCap:'$14.5B', color:'#e84142', icon:'A' }
];

let assets = [...sampleAssets];
const $ = (selector, scope=document) => scope.querySelector(selector);
const $$ = (selector, scope=document) => [...scope.querySelectorAll(selector)];

function formatPrice(value) {
  return value >= 1000 ? '$' + value.toLocaleString(undefined,{maximumFractionDigits:2}) :
    '$' + value.toLocaleString(undefined,{minimumFractionDigits:value < 1 ? 4 : 2,maximumFractionDigits:value < 1 ? 4 : 2});
}

function sparkline(canvas, positive=true) {
  const ctx=canvas.getContext('2d');
  ctx.clearRect(0,0,canvas.width,canvas.height);
  let y=canvas.height*(positive?.25:.75);
  ctx.beginPath();
  ctx.moveTo(0,y);
  for(let i=0;i<canvas.width;i+=5){
    y += (Math.random()-.48)*(positive?3.2:3.2);
    y=Math.max(8,Math.min(canvas.height-8,y));
    ctx.lineTo(i,y);
  }
  ctx.strokeStyle=positive?'#31d0aa':'#ea4f88';
  ctx.lineWidth=2;ctx.stroke();
}

function drawHeroChart() {
  const canvas=$('#heroChart'); const ctx=canvas.getContext('2d');
  const gradient=ctx.createLinearGradient(0,0,0,canvas.height); gradient.addColorStop(0,'rgba(192,54,157,.35)'); gradient.addColorStop(1,'rgba(192,54,157,0)');
  ctx.beginPath();ctx.moveTo(0,128);
  const points=[128,118,123,108,112,92,98,86,94,74,80,68,72,52,58,42,50,38,44,30,36,24];
  points.forEach((y,i)=>ctx.lineTo(i*(canvas.width/(points.length-1)),y));
  ctx.lineTo(canvas.width,150);ctx.lineTo(0,150);ctx.closePath();ctx.fillStyle=gradient;ctx.fill();
  ctx.beginPath();points.forEach((y,i)=>i?ctx.lineTo(i*(canvas.width/(points.length-1)),y):ctx.moveTo(0,y));
  ctx.strokeStyle='#ea4f88';ctx.lineWidth=3;ctx.stroke();
}

function drawMarketChart() {
  const canvas=$('#marketChart'); const ctx=canvas.getContext('2d');
  ctx.clearRect(0,0,canvas.width,canvas.height);
  ctx.strokeStyle='rgba(255,255,255,.06)';
  for(let i=0;i<6;i++){ctx.beginPath();ctx.moveTo(0,i*55+10);ctx.lineTo(canvas.width,i*55+10);ctx.stroke();}
  const vals=[180,172,178,150,158,132,145,125,138,118,128,105,112,96,105,82,90,76,82,68];
  const gradient=ctx.createLinearGradient(0,30,0,canvas.height);gradient.addColorStop(0,'rgba(234,79,136,.38)');gradient.addColorStop(1,'rgba(234,79,136,0)');
  ctx.beginPath();vals.forEach((v,i)=>i?ctx.lineTo(i*(canvas.width/(vals.length-1)),v):ctx.moveTo(0,v));
  ctx.lineTo(canvas.width,canvas.height);ctx.lineTo(0,canvas.height);ctx.closePath();ctx.fillStyle=gradient;ctx.fill();
  ctx.beginPath();vals.forEach((v,i)=>i?ctx.lineTo(i*(canvas.width/(vals.length-1)),v):ctx.moveTo(0,v));ctx.strokeStyle='#ea4f88';ctx.lineWidth=3;ctx.stroke();
}

function drawPortfolioChart() {
  const canvas=$('#portfolioChart'); const ctx=canvas.getContext('2d');
  ctx.clearRect(0,0,canvas.width,canvas.height);
  ctx.strokeStyle='rgba(255,255,255,.05)';
  for(let i=0;i<5;i++){ctx.beginPath();ctx.moveTo(0,i*60+20);ctx.lineTo(canvas.width,i*60+20);ctx.stroke();}
  const vals=[220,210,218,195,205,180,188,160,172,148,158,140,150,125,132,115,120,92,102,78];
  ctx.beginPath();vals.forEach((v,i)=>i?ctx.lineTo(i*(canvas.width/(vals.length-1)),v):ctx.moveTo(0,v));
  ctx.strokeStyle='#c0369d';ctx.lineWidth=3;ctx.stroke();
}

function drawCandles() {
  const canvas=$('#candleChart'); const ctx=canvas.getContext('2d');
  ctx.clearRect(0,0,canvas.width,canvas.height);
  ctx.strokeStyle='rgba(255,255,255,.05)';
  for(let i=0;i<6;i++){ctx.beginPath();ctx.moveTo(0,i*55+20);ctx.lineTo(canvas.width,i*55+20);ctx.stroke();}
  let close=220;
  for(let i=0;i<46;i++){
    const open=close+(Math.random()-.5)*18;
    close=open+(Math.random()-.5)*20;
    const high=Math.max(open,close)+Math.random()*12;
    const low=Math.min(open,close)-Math.random()*12;
    const x=i*(canvas.width/46)+10;
    const up=close<open;
    ctx.strokeStyle=up?'#31d0aa':'#ea4f88';ctx.fillStyle=up?'#31d0aa':'#ea4f88';
    ctx.beginPath();ctx.moveTo(x,high);ctx.lineTo(x,low);ctx.stroke();
    ctx.fillRect(x-5,Math.min(open,close),10,Math.max(4,Math.abs(close-open)));
  }
}

function renderMarkets(items=assets) {
  $('#marketGrid').innerHTML=items.map((a,i)=>`
    <article class="asset-card glass-card">
      <div class="asset-head"><span class="asset-icon" style="--coin:${a.color}">${a.icon}</span><div><strong>${a.name}</strong><small>${a.symbol}</small></div><button class="watch-toggle" data-id="${a.id}" aria-label="Add ${a.name} to watchlist">☆</button></div>
      <div class="asset-price"><strong>${formatPrice(a.price)}</strong><span class="${a.change>=0?'trend-up':'trend-down'}">${a.change>=0?'↗':'↘'} ${Math.abs(a.change).toFixed(2)}%</span></div>
      <canvas class="sparkline" width="250" height="48" data-positive="${a.change>=0}"></canvas>
      <div class="asset-meta"><div><span>24h Volume</span><b>${a.volume}</b></div><div><span>Market Cap</span><b>${a.marketCap}</b></div></div>
    </article>`).join('');
  $$('.sparkline').forEach(c=>sparkline(c,c.dataset.positive==='true'));
  $$('.watch-toggle').forEach(btn=>btn.addEventListener('click',()=>{btn.classList.toggle('active');btn.textContent=btn.classList.contains('active')?'★':'☆';showToast(btn.classList.contains('active')?'Added to watchlist':'Removed from watchlist');}));
  renderTicker(items);
  renderCompare(items.slice(0,5));
}

function renderTicker(items) {
  $('#ticker').innerHTML=items.slice(0,6).map(a=>`<div><span class="coin-small" style="background:${a.color}">${a.icon}</span><b>${a.symbol}</b><strong>${formatPrice(a.price)}</strong><em class="${a.change>=0?'trend-up':'trend-down'}">${a.change>=0?'+' : ''}${a.change.toFixed(2)}%</em></div>`).join('');
}

function renderCompare(items) {
  $('#compareBody').innerHTML=items.map(a=>`<tr><td><div class="table-asset"><span class="asset-icon small" style="--coin:${a.color}">${a.icon}</span><span><b>${a.name}</b><small>${a.symbol}</small></span></div></td><td>${formatPrice(a.price)}</td><td>${a.marketCap}</td><td>${a.volume}</td><td><span class="${a.change>=0?'trend-up':'trend-down'}">${a.change>=0?'+':''}${a.change}%</span></td><td><button class="watch-toggle table-watch" data-id="${a.id}">☆</button></td></tr>`).join('');
}

async function fetchMarketData() {
  try {
    const ids=sampleAssets.map(a=>a.id).join(',');
    const res=await fetch(`https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=${ids}&price_change_percentage=24h`);
    if(!res.ok) throw new Error('API unavailable');
    const data=await res.json();
    if(!data.length) throw new Error('No market data');
    assets=data.map((a,i)=>({id:a.id,name:a.name,symbol:a.symbol.toUpperCase(),price:a.current_price,change:a.price_change_percentage_24h||0,volume:a.total_volume>=1e9?'$'+(a.total_volume/1e9).toFixed(1)+'B':'$'+(a.total_volume/1e6).toFixed(0)+'M',marketCap:a.market_cap>=1e9?'$'+(a.market_cap/1e9).toFixed(1)+'B':'$'+(a.market_cap/1e6).toFixed(0)+'M',color:sampleAssets[i]?.color||'#872ca2',icon:sampleAssets[i]?.icon||a.symbol[0].toUpperCase()}));
    $('#marketStatus').innerHTML='<i></i> Live market data';
    renderMarkets();
  } catch(e) {
    $('#marketStatus').innerHTML='<i></i> Sample data';
  }
}

function showToast(message) {
  const toast=$('#toast');toast.textContent=message;toast.classList.add('show');
  clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>toast.classList.remove('show'),2600);
}

document.addEventListener('DOMContentLoaded',()=>{
  const themeToggle=$('#themeToggle');
  const savedTheme=localStorage.getItem('novacrypto-theme');
  const initialTheme=savedTheme||(matchMedia('(prefers-color-scheme: light)').matches?'light':'dark');
  function applyTheme(theme){
    document.documentElement.dataset.theme=theme;
    themeToggle.setAttribute('aria-label',theme==='dark'?'Switch to light mode':'Switch to dark mode');
    themeToggle.setAttribute('title',theme==='dark'?'Switch to light mode':'Switch to dark mode');
    const themeColor=document.querySelector('meta[name="theme-color"]');
    if(themeColor)themeColor.setAttribute('content',theme==='dark'?'#100d19':'#f7f8fc');
  }
  applyTheme(initialTheme);
  themeToggle.addEventListener('click',()=>{
    const nextTheme=document.documentElement.dataset.theme==='dark'?'light':'dark';
    applyTheme(nextTheme);
    localStorage.setItem('novacrypto-theme',nextTheme);
  });

  renderMarkets();
  fetchMarketData();
  drawHeroChart();drawMarketChart();drawPortfolioChart();drawCandles();

  const header=$('#header');
  addEventListener('scroll',()=>header.classList.toggle('scrolled',scrollY>20));
  $$('.nav-links a').forEach(a=>a.addEventListener('click',()=>{ $$('.nav-links a').forEach(x=>x.classList.remove('active'));a.classList.add('active');$('.nav-links').classList.remove('open');$('.menu-toggle').setAttribute('aria-expanded','false');}));
  $('.menu-toggle').addEventListener('click',e=>{$('.nav-links').classList.toggle('open');e.currentTarget.setAttribute('aria-expanded',$('.nav-links').classList.contains('open'));});
  $('.announcement-close').addEventListener('click',()=>$('.announcement').remove());

  $('#marketSearchBtn').addEventListener('click',()=>{$('#marketSearch').classList.toggle('open');if($('#marketSearch').classList.contains('open'))$('#marketSearchInput').focus();});
  $('#marketSearchInput').addEventListener('input',e=>renderMarkets(assets.filter(a=>(a.name+a.symbol).toLowerCase().includes(e.target.value.toLowerCase()))));

  $$('[data-period-tabs] button').forEach(btn=>btn.addEventListener('click',()=>{$$('[data-period-tabs] button').forEach(b=>b.classList.remove('active'));btn.classList.add('active');drawMarketChart();}));
  $$('.order-tabs button').forEach(btn=>btn.addEventListener('click',()=>{$$('.order-tabs button').forEach(b=>b.classList.remove('active'));btn.classList.add('active');$('.trade-submit').textContent=`Place Demo ${btn.dataset.side==='buy'?'Buy':'Sell'}`;$('.trade-submit').className=`trade-submit ${btn.dataset.side==='sell'?'sell':''}`;}));
  $$('.order-types button').forEach(btn=>btn.addEventListener('click',()=>{$$('.order-types button').forEach(b=>b.classList.remove('active'));btn.classList.add('active');}));
  $$('.chart-tools button').forEach(btn=>btn.addEventListener('click',()=>{$$('.chart-tools button').forEach(b=>b.classList.remove('active'));btn.classList.add('active');drawCandles();}));

  const price=$('#orderPrice'), amount=$('#orderAmount'), fee=$('#orderFee');
  function updateFee(){fee.textContent='$'+((Number(price.value)||0)*(Number(amount.value)||0)*.00025).toFixed(2);}
  price.addEventListener('input',updateFee);amount.addEventListener('input',updateFee);
  $('#orderRange').addEventListener('input',e=>{amount.value=((Number(e.target.value)/100)*.5).toFixed(3);updateFee();});
  $('#tradeSubmit').addEventListener('click',()=>showToast('Demo order created — no real funds used'));
  $$('.pair').forEach(p=>p.addEventListener('click',()=>{$$('.pair').forEach(x=>x.classList.remove('active'));p.classList.add('active');$('#tradePair').textContent=p.querySelector('b').textContent;drawCandles();}));

  const countdownTarget=Date.now()+7*86400000+18*3600000+42*60000+16*1000;
  setInterval(()=>{const d=Math.max(0,countdownTarget-Date.now());$('#days').textContent=String(Math.floor(d/86400000)).padStart(2,'0');$('#hours').textContent=String(Math.floor(d%86400000/3600000)).padStart(2,'0');$('#minutes').textContent=String(Math.floor(d%3600000/60000)).padStart(2,'0');$('#seconds').textContent=String(Math.floor(d%60000/1000)).padStart(2,'0');},1000);

  $('#txSearchBtn').addEventListener('click',()=>{const q=$('#txSearch').value.trim();if(!q){showToast('Enter a transaction hash or wallet address');return;}$('#explorerResult').querySelector('.tx-status strong').textContent=q.length>18?q.slice(0,12)+'…'+q.slice(-8):q;showToast('Transaction lookup submitted');});
  $$('.alert-btn').forEach(b=>b.addEventListener('click',()=>{b.classList.toggle('active');showToast(b.classList.contains('active')?'Price alert enabled':'Price alert disabled');}));
  $('#addWatchlist').addEventListener('click',()=>showToast('Choose an asset from Market Watch'));
  $$('.wallet-btn').forEach(b=>b.addEventListener('click',()=>showToast('Wallet connection interface ready')));
  $$('.login-btn').forEach(b=>b.addEventListener('click',()=>showToast('Secure sign-in interface ready')));

  $$('.faq-item button').forEach(btn=>btn.addEventListener('click',()=>{const item=btn.parentElement;item.classList.toggle('open');$$('.faq-item').forEach(x=>{if(x!==item)x.classList.remove('open');});}));
  $('#newsletter').addEventListener('submit',e=>{e.preventDefault();showToast('Subscribed successfully');e.currentTarget.reset();});

  window.addEventListener('resize',()=>{drawHeroChart();drawMarketChart();drawPortfolioChart();drawCandles();});
});
