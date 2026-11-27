"use strict";
const INK_PEN = ['油性','油性（低粘度）','油性（加圧）','ゲル（顔料）','ゲル（染料）','水性','その他'];
const AX_DESIGN = {k:'design',l:'デザイン',d:'見た目の好み'};
const AX_COST = {k:'cost',l:'コスパ',d:'値段に対する満足度'};
const AX_BLEED = {k:'bleed',l:'裏抜け',d:'裏に抜けにくいか'};
const AX_KNOCK = {k:'knock',l:'ノック感',d:'押し心地や音'};
const LEGEND_PEN = [['油性','粘度が高め。乾きが速く水に強い。低粘度タイプはなめらか。'],['ゲル','水性インクをゲル状にしたもの。発色がよく、色数が多い傾向。'],['水性','インクが軽く、力を入れずに書ける。紙によってはにじみやすい。']];
const CATS = {
  ball:{label:'単色ボールペン', unit:'本', sizeLabel:'ボール径', inks:INK_PEN, colors:true, colorLabel:'色数', noteLabel:'色のメモ', defInk:'ゲル（顔料）', defColor:'#1B1D2A',
    axes:[{k:'flow',l:'インクの出',d:'速記についてこれるか・かすれないか'},{k:'dry',l:'乾き・にじみ',d:'すぐ乾くか・にじまない・のびない'},AX_BLEED,{k:'feel',l:'書き心地',d:'なめらかさ・好きかどうか'},AX_KNOCK,AX_DESIGN,AX_COST],
    legend:LEGEND_PEN},
  multi:{label:'多色ボールペン', unit:'本', sizeLabel:'ボール径', inks:INK_PEN, colors:true, colorLabel:'色数', noteLabel:'色の構成', defInk:'油性（低粘度）', defColor:'#1B1D2A',
    axes:[{k:'flow',l:'インクの出',d:'速記についてこれるか・かすれないか'},{k:'dry',l:'乾き・にじみ',d:'すぐ乾くか・にじまない・のびない'},AX_BLEED,{k:'switch',l:'切り替え',d:'色の切り替えやすさ'},AX_KNOCK,{k:'grip',l:'握りやすさ',d:'太さ・重さ・バランス'},AX_DESIGN,AX_COST],
    legend:LEGEND_PEN.concat([['替芯','多色は替芯の規格がシリーズごとに違う。好きなインクを入れ替えられるかも確認ポイント。']])},
  sharp:{label:'シャーペン', unit:'本', sizeLabel:'芯径', inks:null, colors:false, defColor:'#4A4A4A',
    axes:[{k:'feel',l:'書き心地',d:'紙あたり・なめらかさ'},{k:'grip',l:'握りやすさ',d:'グリップ・重さ・バランス'},{k:'tip',l:'芯先の安定',d:'細さが続くか・ブレないか'},{k:'speed',l:'速記',d:'速く書いても折れにくいか'},{k:'weight',l:'適度な重さ',d:'重すぎず軽すぎないか'},AX_DESIGN,AX_COST],
    legend:[['0.3mm','細い字向き。小さい手帳や書き込みに。'],['0.5mm','いちばん標準的。替芯も手に入りやすい。'],['0.7mm以上','折れにくく、速記やマークシート向き。']]},
  sign:{label:'サインペン', unit:'本', sizeLabel:'線幅', inks:['水性（染料）','水性（顔料）','油性','その他'], colors:true, colorLabel:'色数', noteLabel:'色のメモ', defInk:'水性（顔料）', defColor:'#1B1D2A',
    axes:[{k:'flow',l:'インクの出',d:'かすれ・インク切れのしにくさ'},{k:'dry',l:'乾き・にじみ',d:'すぐ乾くか・線がにじまないか'},{k:'bleed',l:'裏抜け',d:'裏に抜けにくいか'},{k:'color',l:'カラー展開',d:'好きな色がそろうか'},AX_DESIGN,AX_COST],
    legend:[['染料','発色がよいが、水や光に弱め。'],['顔料','水や光に強く、にじみ・裏抜けしにくい傾向。'],['油性','乾きが速く、紙以外にも書けるものが多い。']]},
  fp:{label:'プラマン・万年筆', unit:'本', sizeLabel:'線幅', inks:['水性','水性（染料）','水性（顔料）','その他'], colors:true, colorLabel:'色数', noteLabel:'色のメモ', defInk:'水性', defColor:'#1B1D2A',
    axes:[{k:'flow',l:'インクの出',d:'かすれ・インク切れのしにくさ'},{k:'dry',l:'乾き・にじみ',d:'すぐ乾くか・線がにじまないか'},{k:'bleed',l:'裏抜け',d:'裏に抜けにくいか'},{k:'line',l:'線の強弱',d:'とめ・はね・はらいの出やすさ'},AX_DESIGN,AX_COST],
    legend:[['プラマン','プラスチックのペン先の水性ペン。万年筆のように筆圧で線の太さが変わる。'],['万年筆','金属のペン先。ペン先の硬さや字幅で書き味が大きく変わる。'],['カートリッジ','インクの互換性はメーカーごと。好きな色を使えるかも確認ポイント。']]},
  hl:{label:'蛍光ペン', unit:'本', sizeLabel:'線幅', inks:['水性（顔料）','水性（染料）','固形','その他'], colors:true, colorLabel:'色数', noteLabel:'色のメモ', defInk:'水性（顔料）', defColor:'#F2E23A',
    axes:[{k:'vivid',l:'発色',d:'色がはっきり出るか・好みの色味か'},{k:'smear',l:'文字のにじみ',d:'引いたときに下の文字がにじまないか'},{k:'bleed',l:'裏抜け',d:'裏に抜けにくいか'},{k:'color',l:'カラー展開',d:'好きな色がそろうか'},AX_DESIGN,AX_COST],
    legend:[['顔料','重ねてもにじみにくく、色あせしにくい傾向。'],['染料','発色が明るい。ボールペンの文字はにじみやすいことがある。'],['固形','クレヨン状。にじまず裏抜けしないが、線は太め。']]}
};
const CAT_ORDER = ['ball','multi','sharp','sign','fp','hl'];
const TAB_ORDER = CAT_ORDER.concat(['brand']);
const BRAND_ALIASES = [['三菱鉛筆',['uni','ユニ','mitsubishi','三菱']],['ぺんてる',['pentel','ペンテル']],['パイロット',['pilot']],['ゼブラ',['zebra']],
  ['トンボ鉛筆',['tombow','トンボ']],['サクラクレパス',['sakura','サクラ']],['プラチナ万年筆',['platinum','プラチナ']],['セーラー万年筆',['sailor','セーラー']],
  ['ステッドラー',['staedtler']],['ラミー',['lamy']],['ファーバーカステル',['faber-castell','faber castell','ファーバー']],['オート',['ohto']],['コクヨ',['kokuyo']],['ぺんてる',[]]];
function brandOf(p){
  const m = String(p.maker||'').trim(); if(!m) return '（メーカー未入力）';
  const low = m.toLowerCase();
  for(const [canon, al] of BRAND_ALIASES){ if(low.includes(canon.toLowerCase()) || al.some(a=>low.includes(a))) return canon; }
  return m;
}
function brandList(){
  const map = new Map();
  state.pens.forEach(p=>{ const b=brandOf(p); if(!map.has(b)) map.set(b,[]); map.get(b).push(p); });
  return Array.from(map, ([name,pens])=>({name,pens})).sort((a,b)=>b.pens.length-a.pens.length || a.name.localeCompare(b.name,'ja'));
}
function brandStats(pens){
  const avgs = pens.map(score).filter(v=>v!=null);
  return {n:pens.length, owned:pens.filter(p=>p.owned).length, rated:avgs.length, avg: avgs.length? avgs.reduce((a,b)=>a+b,0)/avgs.length : null};
}
const STATUSES = ['定番','限定','廃番','不明'];
const KINDS = {ink:'インク色', body:'軸色'};
const MULTI_COLORS = ['#1B1D2A','#D23A3A','#2B5FD0','#2E9A5A','#7A4BC4'];

const $ = s => document.querySelector(s);
const esc = s => String(s==null?'':s).replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safeColor = (c,f) => /^#[0-9a-fA-F]{3,8}$/.test(c||'') ? c : f;
const inkGroup = p => !CATS[p.cat].inks ? '—' : ((p.ink||'その他').split('（')[0] || 'その他');
const inkClass = p => ({'油性':'ink-oil','ゲル':'ink-gel','水性':'ink-water'})[inkGroup(p)]||'';
function avgOf(p){
  const vals = CATS[p.cat].axes.map(a=>p.ratings[a.k]).filter(v=>typeof v==='number');
  return vals.length ? vals.reduce((a,b)=>a+b,0)/vals.length : null;
}
const score = p => (typeof p.overall==='number') ? p.overall : avgOf(p);
const yen = n => (typeof n==='number' && n>0) ? '¥' + n.toLocaleString('ja-JP') : '—';
const vmark = (p,f) => p.verify.includes(f) ? ' <span class="verify-mark">要確認</span>' : '';

/* ---------- イラスト（写真がないときのデフォルト） ---------- */
function penSvg(p){
  const b = safeColor(p.barrel,'#2C3550'), k = safeColor(p.inkColor, CATS[p.cat].defColor);
  const L = 'stroke:var(--pen-line);stroke-width:1';
  const open = `<svg viewBox="0 0 244 90" role="img" aria-label="${esc(p.name)}のイラスト">`;
  if(p.cat==='hl'){
    return open + `<path d="M24 72 L 214 72" style="fill:none;stroke:${k};stroke-width:13;stroke-linecap:butt;opacity:.55"/>
    <rect x="6" y="19" width="34" height="30" rx="6" style="fill:${b};${L}"/>
    <rect x="38" y="18" width="150" height="32" rx="9" style="fill:${b};${L}"/>
    <rect x="58" y="25" width="70" height="7" rx="3.5" style="fill:${k};opacity:.8"/>
    <path d="M188 22 L206 26 L206 42 L188 46 Z" style="fill:${b};${L}"/>
    <path d="M206 27 L222 30 L216 41 L206 41 Z" style="fill:${k};${L}"/></svg>`;
  }
  if(p.cat==='sign'){
    return open + `<path d="M18 72 C 56 58, 84 84, 120 70 S 180 62, 226 70" style="fill:none;stroke:${k};stroke-width:4.2;stroke-linecap:round"/>
    <rect x="6" y="23" width="40" height="22" rx="5" style="fill:${b};${L}"/>
    <rect x="12" y="17" width="26" height="6" rx="3" style="fill:var(--clip);stroke:var(--pen-line);stroke-width:.8"/>
    <rect x="44" y="24" width="140" height="20" rx="6" style="fill:${b};${L}"/>
    <rect x="70" y="31" width="60" height="6" rx="3" style="fill:${k};opacity:.85"/>
    <path d="M184 25 L212 31 L212 37 L184 43 Z" style="fill:var(--grip);${L}"/>
    <path d="M212 31.5 L224 33 Q226 34 224 35 L212 36.5 Z" style="fill:${k};${L}"/></svg>`;
  }
  if(p.cat==='fp'){
    return open + `<path d="M18 74 C 40 66, 52 82, 74 72 C 92 64, 104 60, 118 74 L 126 66 C 150 60, 178 82, 226 70" style="fill:none;stroke:${k};stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round"/>
    <rect x="6" y="24" width="18" height="18" rx="5" style="fill:${b};${L}"/>
    <rect x="22" y="21" width="140" height="24" rx="9" style="fill:${b};${L}"/>
    <rect x="34" y="15" width="70" height="6" rx="3" style="fill:var(--clip);stroke:var(--pen-line);stroke-width:.8"/>
    <rect x="160" y="24" width="30" height="18" rx="4" style="fill:var(--grip);${L}"/>
    <path d="M190 25 L210 28 Q226 33 210 38 L190 41 Z" style="fill:var(--clip);${L}"/>
    <line x1="200" y1="33" x2="224" y2="33" style="stroke:var(--pen-line);stroke-width:.8"/>
    <circle cx="204" cy="33" r="1.4" style="fill:var(--pen-line)"/></svg>`;
  }
  if(p.cat==='multi'){
    const n = Math.max(2, Math.min(5, p.colorCount||3));
    let tabs=''; for(let i=0;i<n;i++) tabs += `<rect x="${12+i*13}" y="10" width="9" height="13" rx="2" style="fill:${MULTI_COLORS[i]};stroke:var(--pen-line);stroke-width:.8"/>`;
    let strokes=''; for(let i=0;i<Math.min(n,4);i++) strokes += `<path d="M${20+i*52} 76 q 12 -10 24 0 t 22 0" style="fill:none;stroke:${MULTI_COLORS[i]};stroke-width:2.4;stroke-linecap:round"/>`;
    return open + strokes + tabs + `
    <rect x="6" y="20" width="168" height="28" rx="9" style="fill:${b};${L}"/>
    <rect x="166" y="22" width="36" height="24" rx="5" style="fill:var(--grip);${L}"/>
    <path d="M202 24 L224 32 L224 36 L202 44 Z" style="fill:${b};${L}"/>
    <circle cx="226.5" cy="34" r="2.4" style="fill:${k}"/></svg>`;
  }
  const sharp = p.cat==='sharp';
  let ridges=''; for(let x=174;x<=198;x+=5) ridges += `<line x1="${x}" y1="25" x2="${x}" y2="41" style="stroke:var(--pen-line);stroke-width:.8"/>`;
  const stroke = sharp
    ? `<path d="M20 74 C 60 70, 90 76, 130 72 S 190 70, 226 72" style="fill:none;stroke:var(--lead);stroke-width:1.6;stroke-linecap:round;opacity:.75"/>`
    : `<path d="M18 74 C 50 60, 70 86, 100 72 S 150 62, 178 74 S 214 80, 226 70" style="fill:none;stroke:${k};stroke-width:2.6;stroke-linecap:round"/>`;
  const tip = sharp
    ? `<rect x="223" y="31.5" width="9" height="3" style="fill:var(--clip);stroke:var(--pen-line);stroke-width:.6"/><rect x="232" y="32.4" width="5" height="1.3" style="fill:var(--lead)"/>`
    : `<circle cx="226.5" cy="33" r="2.4" style="fill:${k}"/>`;
  return open + stroke + `
  <rect x="8" y="27" width="16" height="12" rx="3" style="fill:${b};${L}"/>
  <rect x="22" y="22" width="150" height="22" rx="7" style="fill:${b};${L}"/>
  <rect x="30" y="16" width="80" height="6" rx="3" style="fill:var(--clip);stroke:var(--pen-line);stroke-width:.8"/>
  <rect x="168" y="23" width="36" height="20" rx="4" style="fill:var(--grip);${L}"/>${ridges}
  <path d="M204 25 L224 31 L224 35 L204 41 Z" style="fill:${b};${L}"/>${tip}</svg>`;
}
function penSvgV(p){
  // 横向きのイラストを90度回して、ペン先が上の縦向きにする
  return penSvg(p).replace('viewBox="0 0 244 90"','viewBox="0 0 90 244"')
    .replace(/(<svg[^>]*>)/,'$1<g transform="translate(0,244) rotate(-90)">').replace(/<\/svg>$/,'</g></svg>');
}
function cells(v){ let s=''; for(let i=1;i<=5;i++) s+=`<i class="${typeof v==='number'&&i<=v?'on':''}"></i>`; return `<span class="cells" aria-label="${typeof v==='number'?v+' / 5':'未評価'}">${s}</span>`; }

/* ---------- 購入リンク（公開サイト用） ---------- */
function shopOf(p){ return p.shop && typeof p.shop==='object' ? p.shop : {}; }
function okUrl(u, hosts){
  try{ const x=new URL(String(u).trim()); return x.protocol==='https:' && hosts.some(h=>x.hostname===h||x.hostname.endsWith('.'+h)) ? x.href : ''; }catch(_){ return ''; }
}
const RK_HOSTS = ['rakuten.co.jp'];
const AMZ_HOSTS = ['amazon.co.jp','amzn.to','amzn.asia'];
function parseRakutenCode(code){
  // 楽天アフィリエイトの「商品リンク」HTMLから、リンク先と画像URLを取り出す
  const txt = String(code||'');
  const hrefs = Array.from(txt.matchAll(/href\s*=\s*["']([^"']+)["']/gi)).map(m=>m[1].replace(/&amp;/g,'&'));
  const srcs = Array.from(txt.matchAll(/src\s*=\s*["']([^"']+)["']/gi)).map(m=>m[1].replace(/&amp;/g,'&'));
  const url = hrefs.map(h=>okUrl(h,RK_HOSTS)).find(Boolean) || (okUrl(txt,RK_HOSTS)||'');
  const img = srcs.map(h=>okUrl(h,['thumbnail.image.rakuten.co.jp','image.rakuten.co.jp','r10s.jp','rakuten.co.jp'])).find(Boolean) || '';
  return {url, img};
}
function shopStatus(sh){
  const parts = [];
  parts.push(sh.rakutenUrl ? '楽天リンク：設定済み' : '楽天リンク：未設定');
  parts.push(sh.rakutenImg ? '楽天画像：設定済み（この画面では表示できません。公開サイトで表示されます）' : '楽天画像：未設定');
  parts.push(sh.amazonUrl ? 'Amazonリンク：設定済み' : 'Amazonリンク：未設定');
  return parts.map(esc).join('<br>');
}
function shopTags(p){
  const s = shopOf(p);
  return (s.rakutenUrl?'<span class="tag shop">楽天</span>':'') + (s.amazonUrl?'<span class="tag shop">Amazon</span>':'');
}

function swatch(c){ return safeColor(c.hex,'#9AA0B0'); }
function colorSummary(p){
  const live = p.colors.filter(c=>c.st!=='廃番');
  const ink = live.filter(c=>c.kind!=='body');
  const show = (ink.length?ink:live).slice(0,12);
  return {show, more:(ink.length?ink:live).length-show.length, total:p.colors.length, gone:p.colors.length-live.length};
}
const SOURCES_HTML = `<ul class="srclist">
      <li><a href="https://digitalpr.jp/r/80747" target="_blank" rel="noopener">三菱鉛筆 プレスリリース：ジェットストリーム スタンダード新軸色</a></li>
      <li><a href="https://www.watch.impress.co.jp/docs/news/1575354.html" target="_blank" rel="noopener">家電Watch：JETSTREAM Lite touch ink</a></li>
      <li><a href="https://www.watch.impress.co.jp/docs/news/2066478.html" target="_blank" rel="noopener">家電Watch：ジェットストリーム 4&amp;1 新色</a></li>
      <li><a href="https://digitalpr.jp/r/64323" target="_blank" rel="noopener">三菱鉛筆 プレスリリース：ユニボール ワン フィーカカラー</a></li>
      <li><a href="https://www.watch.impress.co.jp/docs/news/1634949.html" target="_blank" rel="noopener">家電Watch：ユニボール ワン クリエイティブカラー</a></li>
      <li><a href="https://digitalpr.jp/pdf.php?r=129789" target="_blank" rel="noopener">三菱鉛筆 プレスリリース：ユニボール ワン 3</a></li>
      <li><a href="https://digitalpr.jp/pdf.php?r=124147" target="_blank" rel="noopener">三菱鉛筆 プレスリリース：uniball ZENTO 0.7mm</a></li>
      <li><a href="https://digitalpr.jp/pdf.php?r=136676" target="_blank" rel="noopener">三菱鉛筆 プレスリリース：uniball ZENTO 3色ボールペン</a></li>
      <li><a href="https://www.watch.impress.co.jp/docs/news/1230674.html" target="_blank" rel="noopener">家電Watch：ユニボール ワン 発売時の20色</a></li>
      <li><a href="https://www.itmedia.co.jp/news/article/2110/30/1211030037/5" target="_blank" rel="noopener">ITmedia：ユニボール ワン F の軸色</a></li>
      <li><a href="https://getnavi.jp/stationery/682714/" target="_blank" rel="noopener">GetNavi web：シグノの色の変遷（廃番色）</a></li>
      <li><a href="https://store.shopping.yahoo.co.jp/eshop-yoshidaya/sxn150c07-4902778148594.html" target="_blank" rel="noopener">販売店：ジェットストリーム カラーインク 8色</a></li>
      <li><a href="https://www.pentel.co.jp/products/pen/tradio_plaman/" target="_blank" rel="noopener">ぺんてる：トラディオ プラマン</a></li>
      <li><a href="https://house.blancoodesign.com/tradio-pulaman/" target="_blank" rel="noopener">個人ブログ：トラディオ・プラマン海外モデル</a></li>
      <li><a href="https://www.pilot.co.jp/press_release/2021/02/15/post_84.html" target="_blank" rel="noopener">パイロット：アクロインキ0.3mm（アクロボール・ドクターグリップ4+1）</a></li>
      <li><a href="https://www.pilot.co.jp/promotion/special_sites/acroball/" target="_blank" rel="noopener">パイロット：アクロボール特設サイト</a></li>
      <li><a href="https://bungu-pen-note.com/juiceup/" target="_blank" rel="noopener">文房具ペンノート：ジュースアップ</a></li>
      <li><a href="https://www.pilot.co.jp/press_release/2021/11/30/a.html" target="_blank" rel="noopener">パイロット：ジュースアップ3・4</a></li>
      <li><a href="https://www.pilot.co.jp/press_release/2022/11/28/the_drgrip.html" target="_blank" rel="noopener">パイロット：THE Dr.GRIP</a></li>
      <li><a href="https://webcatalog.pilot.co.jp/products/DispDetail.do?volumeName=00004&amp;itemID=t000100001953" target="_blank" rel="noopener">パイロット：S20</a></li>
      <li><a href="https://www.zebraservice.jp/shop/c/c11010104/" target="_blank" rel="noopener">ゼブラ公式ストア：サラサクリップ0.5</a></li>
      <li><a href="https://netshop.create-sd.co.jp/shop/g/g4901681577217/" target="_blank" rel="noopener">販売店：ゼブラ ブレン</a></li>
      <li><a href="https://www.zebra.co.jp/pro/detail/blen3c/" target="_blank" rel="noopener">ゼブラ：ブレン3C</a></li>
      <li><a href="https://www.zebraservice.jp/shop/e/esarasa3c/" target="_blank" rel="noopener">ゼブラ公式ストア：サラサクリップ3C</a></li>
      <li><a href="https://www.zebra.co.jp/pro/detail/del_guard/" target="_blank" rel="noopener">ゼブラ：デルガード</a></li>
      <li><a href="https://www.tombow.com/products/monograph_lite/" target="_blank" rel="noopener">トンボ鉛筆：モノグラフライト</a></li>
      <li><a href="https://www.tombow.com/press/260521/" target="_blank" rel="noopener">トンボ鉛筆：エアプレス新色</a></li>
      <li><a href="https://www.tombow.com/press/180226/" target="_blank" rel="noopener">トンボ鉛筆：モノグラフマルチ</a></li>
      <li><a href="https://www.tombow.com/sp/monograph10th/" target="_blank" rel="noopener">トンボ鉛筆：モノグラフ10周年</a></li>
      <li><a href="https://www.buntobi.com/articles/entry/news/018353/" target="_blank" rel="noopener">ブンボーグ：モノグラフファイン</a></li>
      <li><a href="https://www.craypas.co.jp/products/feature/ballsignid/index.html" target="_blank" rel="noopener">サクラクレパス：ボールサインiD特集</a></li>
      <li><a href="https://www.craypas.co.jp/products/ball/001/0141/238512.html" target="_blank" rel="noopener">サクラクレパス：ボールサインiD 3C</a></li>
      <li><a href="https://www.j-cast.com/trend/2009/11/06053264.html" target="_blank" rel="noopener">J-CAST：パワータンク（加圧ボールペン）</a></li>
      <li><a href="https://digitalpr.jp/pdf.php?r=86188" target="_blank" rel="noopener">三菱鉛筆 プレスリリース：KURUTOGA Metal</a></li>
      <li><a href="https://www.watch.impress.co.jp/docs/news/1671237.html" target="_blank" rel="noopener">家電Watch：KURUTOGA Wood</a></li>
      <li><a href="https://digitalpr.jp/pdf.php?r=128618" target="_blank" rel="noopener">三菱鉛筆 プレスリリース：クルトガ KSモデル同等エンジンの説明</a></li>
    </ul>`;

/* ---------- 公開サイト（閲覧専用） ---------- */
let state = {pens:[]};
const ui = {cat:'ball', brand:null, ink:'all', view:'card', sort:'avg', tableSort:null, detail:null, colorsFor:null, showSrc:false, showAbout:false};
try{ const h=(location.hash||'').slice(1); if(CATS[h]||h==='brand') ui.cat=h; }catch(_){}
try{ const v=localStorage.getItem('pen-view'); if(v==='card'||v==='table') ui.view=v; }catch(_){}

function shopImg(p){
  const u = shopOf(p).rakutenImg; if(!u) return '';
  // 楽天の画像サーバーが返す大きさを指定（_ex=幅x高さ）。なければそのまま
  return /[?&]_ex=\d+x\d+/.test(u) ? u.replace(/([?&]_ex=)\d+x\d+/, '$1400x400') : u;
}
function figure(p, vertical){
  const img = shopImg(p);
  return img ? `<img src="${esc(img)}" alt="${esc(p.name)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" data-fallback="${esc(p.id)}"${vertical?' data-v="1"':''}>`
             : (vertical ? penSvgV(p) : penSvg(p));
}
function hookFallbacks(root){
  root.querySelectorAll('img[data-fallback]').forEach(img=>img.addEventListener('error',()=>{
    const p = state.pens.find(x=>x.id===img.dataset.fallback); if(!p) return;
    const w=document.createElement('span'); w.innerHTML=img.dataset.v?penSvgV(p):penSvg(p); img.replaceWith(w.firstElementChild);
  },{once:true}));
}
const pubMark = (p,f) => p.verify && p.verify.includes(f) ? ' <span class="unverified" title="公開情報で確認できていない値です">未確認</span>' : '';
function buyLinks(p, big){
  const s = shopOf(p), out=[];
  if(s.rakutenUrl) out.push(`<a class="buy rk${big?' big':''}" href="${esc(s.rakutenUrl)}" target="_blank" rel="sponsored noopener">楽天市場で見る</a>`);
  if(s.amazonUrl) out.push(`<a class="buy amz${big?' big':''}" href="${esc(s.amazonUrl)}" target="_blank" rel="sponsored noopener">Amazonで見る</a>`);
  return out.length ? `<div class="buys">${out.join('')}<span class="pr">PR</span></div>` : '';
}
function colorsPreview(p){
  if(!p.colors.length) return '';
  const s = colorSummary(p);
  return `<div class="swrow"><span class="sw" aria-hidden="true">${s.show.map(c=>`<i style="background:${swatch(c)}" title="${esc(c.n)}"></i>`).join('')}</span>${s.more>0?`<span style="font-size:11px;color:var(--muted)">+${s.more}</span>`:''}<button class="linkbtn" data-colors="${esc(p.id)}">カラー詳細（${s.total}）</button></div>`;
}
function filtered(){
  let list = ui.cat==='brand' ? state.pens.filter(p=>brandOf(p)===ui.brand) : state.pens.filter(p=>p.cat===ui.cat && (ui.ink==='all'||inkGroup(p)===ui.ink));
  const by = {
    avg:(a,b)=>(score(b)??-1)-(score(a)??-1) || (avgOf(b)??-1)-(avgOf(a)??-1),
    name:(a,b)=>a.name.localeCompare(b.name,'ja'),
    price:(a,b)=>(a.price??1e9)-(b.price??1e9),
    colors:(a,b)=>(b.colorCount??-1)-(a.colorCount??-1)
  }[ui.sort] || (()=>0);
  return list.slice().sort(by);
}
function adNotice(){
  const rk = state.pens.some(p=>shopOf(p).rakutenUrl), amz = state.pens.some(p=>shopOf(p).amazonUrl);
  if(!rk && !amz) return '';
  const progs = [rk?'楽天アフィリエイト':'', amz?'Amazonアソシエイト':''].filter(Boolean).join('・');
  return `<p class="adnote"><span class="pr">PR</span>このサイトはアフィリエイト広告（${progs}）を利用しています。「楽天市場で見る」「Amazonで見る」から購入されると、運営者に紹介料が入ることがあります。${amz?'Amazonのアソシエイトとして、ペン評価帳は適格販売により収入を得ています。':''}</p>`;
}

function render(){
  const isBrand = ui.cat==='brand';
  const C = CATS[isBrand?'ball':ui.cat];
  const inPage = state.pens.filter(p=>p.cat===ui.cat);
  const inkGroups = C.inks && !isBrand ? ['all', ...Array.from(new Set(inPage.map(inkGroup)))] : ['all'];
  if(!inkGroups.includes(ui.ink)) ui.ink='all';
  if(ui.sort==='colors' && (isBrand || !C.colors)) ui.sort='avg';
  const brands = brandList();
  if(isBrand && ui.brand && !brands.some(b=>b.name===ui.brand)) ui.brand=null;
  const sorts = [['avg','総合評価が高い順'],['name','名前順'],['price','価格が安い順']].concat(!isBrand&&C.colors?[['colors','色数が多い順']]:[]);
  const showControls = !isBrand || ui.brand;
  $('#app').innerHTML = `
  <header class="top">
    <div>
      <h1>ペン評価帳<span class="dot">.</span></h1>
      <p class="lead">文房具好きが実際に書いて付けた、筆記具の主観レビューです。評価は個人の感想で、スペックはメーカーなどの公開情報をもとにまとめています。</p>
    </div>
    <div class="topbtns"><button class="btn srcbtn" data-act="about">このサイトについて</button><button class="btn srcbtn" data-act="src-open">スペックの出典</button></div>
  </header>
  ${adNotice()}
  <div class="tabs-scroll"><div class="tabs" role="tablist" aria-label="筆記具の種類">
    ${CAT_ORDER.map(c=>`<button class="tab" role="tab" id="tab-${c}" data-cat="${c}" aria-selected="${ui.cat===c}" aria-controls="panel">${CATS[c].label}<span class="cnt">${state.pens.filter(p=>p.cat===c).length}</span></button>`).join('')}
    <span class="tabsep" aria-hidden="true"></span>
    <button class="tab" role="tab" id="tab-brand" data-cat="brand" aria-selected="${isBrand}" aria-controls="panel">ブランド別<span class="cnt">${brands.length}</span></button>
  </div></div>
  <section class="panel" id="panel" role="tabpanel" aria-labelledby="tab-${ui.cat}" data-cat="${ui.cat}">
    <div class="toolbar">
      ${isBrand ? `<div class="chips" aria-label="ブランドを選ぶ"><button class="chip" data-brand="" aria-pressed="${!ui.brand}">すべてのブランド</button>${brands.map(b=>`<button class="chip" data-brand="${esc(b.name)}" aria-pressed="${ui.brand===b.name}">${esc(b.name)} ${b.pens.length}</button>`).join('')}</div>`
        : (C.inks ? `<div class="chips" aria-label="インクで絞り込み">${inkGroups.map(g=>`<button class="chip" data-ink="${esc(g)}" aria-pressed="${ui.ink===g}">${g==='all'?'インク全部':esc(g)}</button>`).join('')}</div>` : '')}
      ${!isBrand ? `<span style="font-size:12px;color:var(--muted);font-variant-numeric:tabular-nums">${inPage.length} 本 ・ 評価済み ${inPage.filter(p=>score(p)!=null).length}</span>` : ''}
      <span class="spacer"></span>
      ${showControls ? `<select class="sort" id="sort" aria-label="並び順">${sorts.map(([v,l])=>`<option value="${v}" ${ui.sort===v?'selected':''}>${l}</option>`).join('')}</select>
      <div class="seg" aria-label="表示形式">${[['card','カード'],['table','表']].map(([v,l])=>`<button data-view="${v}" aria-pressed="${ui.view===v}">${l}</button>`).join('')}</div>` : ''}
    </div>
    ${!isBrand ? `<div class="legend">${C.legend.map(([b,t])=>`<div><b>${esc(b)}</b>${esc(t)}</div>`).join('')}</div>` : ''}
    <div id="list"></div>
  </section>
  <footer class="foot">
    <span>ペン評価帳</span>
    ${state.updated ? `<span>最終更新 ${esc(new Date(state.updated).toLocaleDateString('ja-JP'))}</span>` : ''}
  </footer>
  <div id="detail-host"></div><div id="colors-host"></div><div id="src-host"></div>`;
  renderList(); renderDetail(); renderColors(); renderModal();
}
function renderList(){
  const host = $('#list'); if(!host) return;
  if(ui.cat==='brand'){ host.innerHTML = brandBody(); hookFallbacks(host); return; }
  const list = filtered();
  if(!list.length){ host.innerHTML = `<div class="empty"><p>${state.pens.some(p=>p.cat===ui.cat)?'このインクのペンはありません。「インク全部」に戻すと一覧が出ます。':`${esc(CATS[ui.cat].label)}はまだ登録されていません。`}</p></div>`; return; }
  host.innerHTML = ui.view==='card' ? cardGrid(list) : table(list, ui.cat);
  hookFallbacks(host);
}
function brandBody(){
  const brands = brandList();
  if(!ui.brand){
    return `<div class="bgrid">${brands.map(b=>{ const st=brandStats(b.pens);
      return `<button class="bcard" data-brand="${esc(b.name)}" aria-label="${esc(b.name)}の一覧を見る">
        <h3 class="bname">${esc(b.name)}</h3>
        <div class="bstats"><span><b>${st.n}</b>本</span><span>平均 <b>${st.avg==null?'—':st.avg.toFixed(1)}</b>${st.rated?`（${st.rated}本）`:''}</span></div>
        <div class="bpills">${CAT_ORDER.map(c=>{const n=b.pens.filter(p=>p.cat===c).length; return n?`<span class="bpill" data-cat="${c}">${esc(CATS[c].label)} ${n}</span>`:'';}).join('')}</div>
        <div class="bthumbs" aria-hidden="true">${b.pens.slice().sort((x,y)=>(shopImg(y)?1:0)-(shopImg(x)?1:0)).slice(0,5).map(p=>`<span>${figure(p,true)}</span>`).join('')}</div>
      </button>`; }).join('')}</div>`;
  }
  const list = filtered(), st = brandStats(list);
  const groups = CAT_ORDER.map(c=>({c, items:list.filter(p=>p.cat===c)})).filter(g=>g.items.length);
  return `<button class="backlink" data-brand="">← ブランド一覧</button>
    <div class="bhead"><h2>${esc(ui.brand)}</h2><div class="bstats"><span><b>${st.n}</b>本</span><span>評価済み <b>${st.rated}</b></span><span>平均 <b>${st.avg==null?'—':st.avg.toFixed(1)}</b></span></div></div>
    ${groups.map(g=>`<section data-cat="${g.c}"><h3 class="bsec">${esc(CATS[g.c].label)}<small>${g.items.length}本</small></h3>${ui.view==='card'?cardGrid(g.items):table(g.items,g.c)}</section>`).join('')}`;
}
function cardGrid(items){
  return `<div class="grid">${items.map(p=>{
    const a = avgOf(p), C = CATS[p.cat];
    return `<article class="card" data-open="${esc(p.id)}" data-cat="${p.cat}" tabindex="0" aria-label="${esc(p.name)}の詳細を見る">
      <div class="card-top">
        <div class="fig">${figure(p,true)}</div>
        <div class="card-info">
          <div class="maker">${esc(p.maker)}${p.model?' ・ '+esc(p.model):''}</div>
          <h3 class="name">${esc(p.name)}</h3>
          <div class="tags">${C.inks?`<span class="tag ${inkClass(p)}">${esc(p.ink||'—')}</span>`:''}<span class="tag">${esc(C.sizeLabel)} ${esc(p.sizes||'—')}${p.sizes?' mm':''}</span>${C.colors&&p.colorCount?`<span class="tag">${p.colorCount}色</span>`:''}</div>
          ${colorsPreview(p)}
          <div class="avg">${typeof p.overall==='number'
            ? `<span class="ov"><small>総合</small><span class="num">${p.overall}</span><small>/ 5</small></span>`
            : `<span class="num none">${a==null?'未評価':'総合は未評価'}</span>`}
            <span class="meta">${a!=null?`<span class="sub">項目平均 ${a.toFixed(1)}</span><br>`:''}${yen(p.price)}</span></div>
        </div>
      </div>
      ${p.memo?`<p class="cmemo">${esc(p.memo.length>70?p.memo.slice(0,70)+'…':p.memo)}</p>`:''}
      <div class="scores">${C.axes.map(ax=>`<span class="lbl">${ax.l}</span>${cells(p.ratings[ax.k])}`).join('')}</div>
      ${buyLinks(p)}
    </article>`;
  }).join('')}</div>`;
}
function table(items,c){
  const C = CATS[c], axes = C.axes;
  let rows = items.slice();
  if(ui.tableSort && ui.tableSort.cat===c){
    const {key,dir} = ui.tableSort;
    const val = p => key==='overall'?p.overall: key==='avg'?avgOf(p): key==='price'?p.price: key==='colors'?p.colorCount: key==='name'?p.name: p.ratings[key];
    rows.sort((a,b)=>{ const x=val(a), y=val(b); if(x==null&&y==null) return 0; if(x==null) return 1; if(y==null) return -1;
      return (typeof x==='string'? x.localeCompare(y,'ja') : x-y) * (dir==='asc'?1:-1); });
  }
  const th = (key,label) => { const s = ui.tableSort&&ui.tableSort.cat===c&&ui.tableSort.key===key ? (ui.tableSort.dir==='asc'?'ascending':'descending') : null;
    return `<th><button data-tsort="${key}" data-tcat="${c}" ${s?`aria-sort="${s}"`:''}>${label}</button></th>`; };
  return `<div class="table-wrap"><table>
    <thead><tr><th>画像</th>${th('name','名前')}${C.inks?'<th>インク</th>':''}<th>${C.sizeLabel}</th>${C.colors?th('colors','色数'):''}
    ${th('overall','総合')}${axes.map(a=>th(a.k,a.l)).join('')}${th('avg','項目平均')}${th('price','価格')}<th>購入</th></tr></thead>
    <tbody>${rows.map(p=>{const a=avgOf(p), s=shopOf(p); return `<tr data-open="${esc(p.id)}" tabindex="0">
      <td><div class="thumb">${figure(p)}</div></td>
      <td><b>${esc(p.name)}</b><div style="font-size:11.5px;color:var(--muted)">${esc(p.maker)}</div></td>
      ${C.inks?`<td>${esc(p.ink||'—')}</td>`:''}
      <td class="n">${esc(p.sizes||'—')}</td>
      ${C.colors?`<td class="n">${p.colorCount??'—'}</td>`:''}
      <td class="rate ${p.overall==null?'none':''}"><b>${p.overall??'—'}</b></td>
      ${axes.map(ax=>{const v=p.ratings[ax.k]; return `<td class="rate ${v==null?'none':''}">${v??'—'}</td>`;}).join('')}
      <td class="n">${a==null?'—':a.toFixed(1)}</td>
      <td class="n">${yen(p.price)}</td>
      <td style="white-space:nowrap">${s.rakutenUrl?`<a class="tlink" href="${esc(s.rakutenUrl)}" target="_blank" rel="sponsored noopener">楽天</a> `:''}${s.amazonUrl?`<a class="tlink" href="${esc(s.amazonUrl)}" target="_blank" rel="sponsored noopener">Amazon</a>`:''}${s.rakutenUrl||s.amazonUrl?' <span class="pr">PR</span>':'—'}</td>
    </tr>`;}).join('')}</tbody></table></div>`;
}
function renderDetail(){
  const host = $('#detail-host'); if(!host) return;
  const p = state.pens.find(x=>x.id===ui.detail);
  if(!p){ host.innerHTML=''; document.body.style.overflow=''; return; }
  document.body.style.overflow='hidden';
  const C = CATS[p.cat], a = avgOf(p), s = shopOf(p);
  const img = figure(p,true);
  const spec = [['メーカー',esc(p.maker||'—')],['品番',esc(p.model||'—')+pubMark(p,'model')]]
    .concat(C.inks?[['インク',esc(p.ink||'—')]]:[])
    .concat([[C.sizeLabel, esc(p.sizes?p.sizes+' mm':'—')+pubMark(p,'sizes')]])
    .concat(C.colors?[['色数', (p.colorCount?p.colorCount+'色':'—')+pubMark(p,'colorCount')+(p.colorNote?`<br><small>${esc(p.colorNote)}</small>`:'')]]:[])
    .concat([['参考価格', yen(p.price)+(p.price?'（税込）':'')+pubMark(p,'price')]]);
  host.innerHTML = `<div class="overlay" data-act="close-bg" data-cat="${p.cat}"><div class="sheet" role="dialog" aria-modal="true" aria-labelledby="d-title">
    <div class="sheet-head"><div style="min-width:0"><div class="maker">${esc(CATS[p.cat].label)} ・ ${esc(p.maker)}</div><h2 id="d-title">${esc(p.name)}</h2></div><button class="close" data-act="close" aria-label="閉じる">×</button></div>
    <div class="photo-box"><div class="fig">${s.rakutenUrl&&shopImg(p)?`<a href="${esc(s.rakutenUrl)}" target="_blank" rel="sponsored noopener" class="figlink">${img}</a>`:img}</div></div>
    ${buyLinks(p,true)}
    <div class="blk"><h3>評価</h3>
      <div class="dscore"><div class="ov"><small>総合</small><span class="num">${p.overall??'—'}</span><small>/ 5</small></div>${a!=null?`<span class="sub">項目平均 ${a.toFixed(1)}</span>`:''}</div>
      <div class="scores dsc">${C.axes.map(ax=>`<span class="lbl">${ax.l}<small>${esc(ax.d)}</small></span>${cells(p.ratings[ax.k])}`).join('')}</div>
    </div>
    ${p.memo?`<div class="blk"><h3>ひとことレビュー</h3><p class="dmemo">${esc(p.memo)}</p></div>`:''}
    <div class="blk"><h3>スペック</h3><dl class="spec">${spec.map(([k,v])=>`<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl>
      ${p.features?`<p class="dfeat">${esc(p.features)}</p>`:''}
      ${p.colors.length?`<button class="btn" data-colors="${esc(p.id)}">カラーバリエーションを見る（${p.colors.length}）</button>`:''}
    </div>
  </div></div>`;
  hookFallbacks(host);
}
function renderColors(){
  const host = $('#colors-host'); if(!host) return;
  const p = state.pens.find(x=>x.id===ui.colorsFor);
  if(!p){ host.innerHTML=''; return; }
  const groups = Object.keys(KINDS).map(k=>({k, items:p.colors.filter(c=>(c.kind||'ink')===k)})).filter(g=>g.items.length);
  const order = c => STATUSES.indexOf(c.st)<0 ? 9 : STATUSES.indexOf(c.st);
  const count = (arr,st) => arr.filter(c=>c.st===st).length;
  host.innerHTML = `<div class="cmodal" data-act="colors-bg" data-cat="${p.cat}"><div class="cbox" role="dialog" aria-modal="true" aria-labelledby="c-title">
    <div class="sheet-head"><div style="min-width:0"><h2 id="c-title">${esc(p.name)}</h2><p class="csum">カラーバリエーション ${p.colors.length} 件${p.colorCount?` ・ 公称 ${p.colorCount} 色`:''}${p.colorNote?` ・ ${esc(p.colorNote)}`:''}</p></div><button class="close" data-act="colors-close" aria-label="閉じる">×</button></div>
    ${groups.map(g=>`<div class="cgroup"><h3>${KINDS[g.k]}<span style="font-weight:400;font-variant-numeric:tabular-nums">${g.items.length}件（${STATUSES.map(st=>count(g.items,st)?st+' '+count(g.items,st):'').filter(Boolean).join('・')}）</span></h3>
      ${g.items.slice().sort((a,b)=>order(a)-order(b)).map(c=>`<div class="crow ${c.st==='廃番'?'gone':''}"><span class="dot" style="background:${swatch(c)}"></span><div class="cn">${esc(c.n)}${c.note?`<small>${esc(c.note)}</small>`:''}</div><span class="st st-${esc(STATUSES.includes(c.st)?c.st:'不明')}">${esc(c.st||'不明')}</span></div>`).join('')}
    </div>`).join('')}
    <p class="cfoot">色見本の丸はイメージで、実際のインク色とは異なります。「不明」は現行品か廃番かを確認できなかった色です。</p>
  </div></div>`;
}
function renderModal(){
  const host = $('#src-host'); if(!host) return;
  if(ui.showSrc){
    host.innerHTML = `<div class="cmodal" data-act="modal-bg"><div class="cbox" role="dialog" aria-modal="true" aria-labelledby="m-title">
      <div class="sheet-head"><div style="min-width:0"><h2 id="m-title">スペックの出典</h2><p class="csum">価格は参考価格（税込）です。限定品・セット品は含めていません。</p></div><button class="close" data-act="modal-close" aria-label="閉じる">×</button></div>
      ${SOURCES_HTML}
      <p class="cfoot">「未確認」が付いた値は、公開情報で確定できなかったものです。</p></div></div>`;
  } else if(ui.showAbout){
    host.innerHTML = `<div class="cmodal" data-act="modal-bg"><div class="cbox" role="dialog" aria-modal="true" aria-labelledby="m-title">
      <div class="sheet-head"><h2 id="m-title">このサイトについて</h2><button class="close" data-act="modal-close" aria-label="閉じる">×</button></div>
      <div class="about">
        <p>ペン評価帳は、単色・多色ボールペン、シャーペン、サインペン、プラマン、蛍光ペンを実際に書いて比べた、個人の評価ノートです。</p>
        <p>評価（1〜5）とひとことレビューは運営者個人の感想です。使う紙や書き方によって感じ方は変わります。</p>
        <p>スペックはメーカー公式ページやプレスリリースなどをもとにまとめています。価格や色展開は変わることがあるので、購入前に販売ページでご確認ください。</p>
        <p>商品画像は楽天市場の商品ページから提供されている画像です。画像がない商品は、軸色とインク色をもとにしたイラストで表示しています。</p>
        <p>このサイトはアフィリエイト広告を利用することがあります。広告リンクには「PR」と表示しています。</p>
      </div></div></div>`;
  } else host.innerHTML='';
}
function setCat(c){ ui.cat=c; ui.ink='all'; try{ history.replaceState(null,'','#'+c); }catch(_){} render(); }

document.addEventListener('click', e=>{
  const t = e.target.closest('a,button,[data-open],.overlay,.cmodal'); if(!t) return;
  if(t.tagName==='A') return;
  if(t.dataset.colors){ ui.colorsFor=t.dataset.colors; renderColors(); return; }
  if(t.dataset.cat && t.classList.contains('tab')){ setCat(t.dataset.cat); return; }
  if(t.dataset.brand!==undefined && !t.closest('.overlay,.cmodal')){ ui.brand=t.dataset.brand||null; render(); const pn=$('#panel'); if(pn&&ui.brand&&pn.scrollIntoView) pn.scrollIntoView({block:'start'}); return; }
  if(t.dataset.ink){ ui.ink=t.dataset.ink; render(); return; }
  if(t.dataset.view){ ui.view=t.dataset.view; try{ localStorage.setItem('pen-view',ui.view); }catch(_){} render(); return; }
  if(t.dataset.tsort){ const k=t.dataset.tsort,c=t.dataset.tcat,cur=ui.tableSort; ui.tableSort={cat:c,key:k,dir:cur&&cur.cat===c&&cur.key===k&&cur.dir==='desc'?'asc':'desc'}; renderList(); return; }
  if(t.dataset.open && !t.closest('.overlay,.cmodal')){ ui.detail=t.dataset.open; renderDetail(); return; }
  switch(t.dataset.act){
    case 'close': ui.detail=null; renderDetail(); return;
    case 'close-bg': if(e.target===t){ ui.detail=null; renderDetail(); } return;
    case 'colors-close': ui.colorsFor=null; renderColors(); return;
    case 'colors-bg': if(e.target===t){ ui.colorsFor=null; renderColors(); } return;
    case 'src-open': ui.showSrc=true; ui.showAbout=false; renderModal(); return;
    case 'about': ui.showAbout=true; ui.showSrc=false; renderModal(); return;
    case 'modal-close': ui.showSrc=ui.showAbout=false; renderModal(); return;
    case 'modal-bg': if(e.target===t){ ui.showSrc=ui.showAbout=false; renderModal(); } return;
  }
});
document.addEventListener('keydown', e=>{
  if(e.key==='Escape'){
    if(ui.colorsFor){ ui.colorsFor=null; renderColors(); return; }
    if(ui.showSrc||ui.showAbout){ ui.showSrc=ui.showAbout=false; renderModal(); return; }
    if(ui.detail){ ui.detail=null; renderDetail(); return; }
  }
  if((e.key==='Enter'||e.key===' ') && e.target.matches && e.target.matches('[data-open]')){ e.preventDefault(); ui.detail=e.target.dataset.open; renderDetail(); return; }
  if(e.target.matches && e.target.matches('.tab') && (e.key==='ArrowRight'||e.key==='ArrowLeft')){
    const i=TAB_ORDER.indexOf(ui.cat), n=TAB_ORDER[(i+(e.key==='ArrowRight'?1:-1)+TAB_ORDER.length)%TAB_ORDER.length];
    setCat(n); const nt=document.getElementById('tab-'+n); if(nt) nt.focus();
  }
});
document.addEventListener('change', e=>{ if(e.target.id==='sort'){ ui.sort=e.target.value; renderList(); } });

fetch('data.json', {cache:'no-cache'}).then(r=>{ if(!r.ok) throw new Error(r.status); return r.json(); }).then(d=>{
  state = d && Array.isArray(d.pens) ? d : {pens:[]};
  state.pens.forEach(p=>{ p.ratings=p.ratings||{}; p.verify=p.verify||[]; p.colors=Array.isArray(p.colors)?p.colors:[]; if(!CATS[p.cat]) p.cat='ball'; });
  render();
}).catch(()=>{
  $('#app').innerHTML = '<div class="empty"><p>データを読み込めませんでした。時間をおいて再読み込みしてください。</p></div>';
});
