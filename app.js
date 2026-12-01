const NOTES = [
  { pc: 0, de: 'C', en: 'C', label: 'C' }, { pc: 1, de: 'Cis', en: 'C♯', label: 'C♯ / D♭' },
  { pc: 2, de: 'D', en: 'D', label: 'D' }, { pc: 3, de: 'Es', en: 'E♭', label: 'E♭ / D♯' },
  { pc: 4, de: 'E', en: 'E', label: 'E' }, { pc: 5, de: 'F', en: 'F', label: 'F' },
  { pc: 6, de: 'Fis', en: 'F♯', label: 'F♯ / G♭' }, { pc: 7, de: 'G', en: 'G', label: 'G' },
  { pc: 8, de: 'As', en: 'A♭', label: 'A♭ / G♯' }, { pc: 9, de: 'A', en: 'A', label: 'A' },
  { pc: 10, de: 'B', en: 'B♭', label: 'B♭ / A♯' }, { pc: 11, de: 'H', en: 'B', label: 'H (B natural)' }
];

const CHORDS = [
  { iv: [0, 2, 3, 7, 10], name: '短九和音', symbol: 'm9', family: 'minor', text: '短七和音に9度が加わった響きです。9度は旋律や音域に合わせてなじませます。' },
  { iv: [0, 2, 4, 7, 11], name: '長九和音', symbol: 'maj9', family: 'major', text: '長七和音に9度が加わった、広がりのある響きです。' },
  { iv: [0, 2, 4, 7, 10], name: '属九和音', symbol: '9', family: 'major', text: '属七和音に9度が加わります。3度と7度の進行先を意識します。' },
  { iv: [0, 2, 4, 5, 7, 10], name: '属十一和音', symbol: '11', family: 'major', text: '多くの構成音を含みます。実際の譜面では省略音や声部の役割も確認してください。' },
  { iv: [0, 2, 4, 7, 9], name: '長六・九和音', symbol: '6/9', family: 'major', text: '6度と9度が加わった開放的な響きです。' },
  { iv: [0, 3, 6, 9], name: '減七和音', symbol: 'dim7', family: 'diminished', text: '対称的で緊張感の強い響きです。複数の根音候補が出る場合は調や進行先を確認します。' },
  { iv: [0, 3, 6, 10], name: '半減七和音', symbol: 'm7♭5', family: 'diminished', text: '減三和音に短7度が加わった響きです。次の和音への進み方が手がかりになります。' },
  { iv: [0, 3, 7, 10], name: '短七和音', symbol: 'm7', family: 'minor', text: '短三和音に短7度が加わります。根音と3度の色をそろえます。' },
  { iv: [0, 3, 7, 11], name: '短三和音・長七', symbol: 'm(maj7)', family: 'minor', text: '短三和音に長7度が加わった、緊張感のある響きです。' },
  { iv: [0, 4, 7, 10], name: '属七和音', symbol: '7', family: 'major', text: '長三和音に短7度が加わった和音です。3度と7度の解決先を聴きます。' },
  { iv: [0, 4, 7, 11], name: '長七和音', symbol: 'maj7', family: 'major', text: '長三和音に長7度が加わり、やわらかな緊張感をつくります。' },
  { iv: [0, 4, 7, 9], name: '長六和音', symbol: '6', family: 'major', text: '長三和音に6度が加わった、開いた響きです。' },
  { iv: [0, 3, 7, 9], name: '短六和音', symbol: 'm6', family: 'minor', text: '短三和音に6度が加わります。6度は和声の流れに合わせて調整します。' },
  { iv: [0, 4, 6, 10], name: '属七・減五', symbol: '7♭5', family: 'other', text: '変化した5度が含まれます。根音と3度、次への声部進行を確認します。' },
  { iv: [0, 4, 8, 10], name: '属七・増五', symbol: '7♯5', family: 'other', text: '増5度を含む属七和音です。増5度の行き先を意識します。' },
  { iv: [0, 3, 6], name: '減三和音', symbol: 'dim', family: 'diminished', text: '短3度と減5度を持つ和音です。濁りを避け、各声部の進行先をそろえます。' },
  { iv: [0, 4, 8], name: '増三和音', symbol: 'aug', family: 'augmented', text: '長3度と増5度を持つ和音です。各音が進む方向を合わせます。' },
  { iv: [0, 3, 7], name: '短三和音', symbol: 'm', family: 'minor', text: '短3度が和音の色を決めます。根音を基準に3度の響きをそろえます。' },
  { iv: [0, 4, 7], name: '長三和音', symbol: '', family: 'major', text: '長3度と完全5度を持つ和音です。3度と5度の響きを整えます。' },
  { iv: [0, 2, 4, 7], name: '長三和音・付加9', symbol: 'add9', family: 'major', text: '長三和音に9度が加わります。付加音は和音の芯を隠さない音量にします。' },
  { iv: [0, 5, 7], name: 'サスペンデッド・フォー', symbol: 'sus4', family: 'suspended', text: '3度の代わりに4度が響きます。解決する場合はその動きを合わせます。' },
  { iv: [0, 2, 7], name: 'サスペンデッド・ツー', symbol: 'sus2', family: 'suspended', text: '3度の代わりに2度が響く、開放的な和音です。' },
  { iv: [0, 7], name: 'パワーコード', symbol: '5', family: 'power', text: '3度を含まないため、長調・短調の色は確定しません。' }
];

const INSTRUMENTS = {
  concert: { label: '実音', shift: 0 }, bb: { label: 'B♭管', shift: 2 }, bbTreble: { label: 'B♭ト音譜', shift: 2 },
  f: { label: 'F管', shift: 7 }, eb: { label: 'E♭管', shift: 9 }
};
const KEYS = [
  ['C','C major',0,'major'],['G','G major',7,'major'],['D','D major',2,'major'],['A','A major',9,'major'],['E','E major',4,'major'],['B','B major',11,'major'],['F♯','F♯ major',6,'major'],
  ['F','F major',5,'major'],['B♭','B♭ major',10,'major'],['E♭','E♭ major',3,'major'],['A♭','A♭ major',8,'major'],['D♭','D♭ major',1,'major'],['G♭','G♭ major',6,'major'],
  ['A','A minor',9,'minor'],['E','E minor',4,'minor'],['B','B minor',11,'minor'],['F♯','F♯ minor',6,'minor'],['C♯','C♯ minor',1,'minor'],['G♯','G♯ minor',8,'minor'],
  ['D','D minor',2,'minor'],['G','G minor',7,'minor'],['C','C minor',0,'minor'],['F','F minor',5,'minor'],['B♭','B♭ minor',10,'minor'],['E♭','E♭ minor',3,'minor']
].map(([tonic,label,pc,mode])=>({tonic,label,pc,mode}));
const selected = new Set();
const $ = id => document.getElementById(id);
const noteGrid = $('noteGrid');
const mod = n => ((n % 12) + 12) % 12;
const germanName = pc => NOTES[mod(pc)].de;
const chordName = pc => NOTES[mod(pc)].en;
const noteLabel = pc => NOTES[mod(pc)].label;
const orderedNotes = () => [...selected].sort((a,b)=>a-b);
const setKey = values => [...values].sort((a,b)=>a-b).join(',');

function createNoteButtons() {
  NOTES.forEach(note => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'note-chip';
    button.dataset.pc = note.pc;
    button.setAttribute('aria-pressed','false');
    button.setAttribute('aria-label', `${note.de}, ${note.label}`);
    button.innerHTML = `${note.de}<small>${note.label}</small>`;
    button.addEventListener('click', () => {
      selected.has(note.pc) ? selected.delete(note.pc) : selected.add(note.pc);
      render();
    });
    noteGrid.append(button);
  });
}

function createKeyOptions() {
  const select = $('keySelect');
  ['major','minor'].forEach(mode => {
    const group = document.createElement('optgroup');
    group.label = mode === 'major' ? '長調' : '短調';
    KEYS.filter(key => key.mode === mode).forEach(key => {
      const option = document.createElement('option');
      option.value = `${key.pc}:${key.mode}:${key.label}`;
      option.textContent = key.label;
      group.append(option);
    });
    select.append(group);
  });
}

function getChord(root, pcs) {
  const intervals = pcs.map(pc => mod(pc-root));
  const chord = CHORDS.find(item => setKey(item.iv) === setKey(intervals));
  return chord || null;
}

function getCandidates(pcs) {
  const candidates = [];
  for (const root of pcs) {
    const chord = getChord(root, pcs);
    if (chord) candidates.push({root, chord});
  }
  return candidates;
}

function keyFromSelect() {
  const value = $('keySelect').value;
  if (!value) return null;
  const [pc,mode,label] = value.split(':');
  return {pc:Number(pc),mode,label};
}

function keyDegree(root,key,chord) {
  if (!key) return null;
  const scale = key.mode === 'major' ? [0,2,4,5,7,9,11] : [0,2,3,5,7,8,10];
  const index = scale.indexOf(mod(root-key.pc));
  if (index < 0) return {chromatic:true,label:'音階外の根音',function:'借用和音・変化和音の可能性'};
  const major = [
    ['I','主和音（トニック）'],['ii','前属和音'],['iii','トニック側の和音'],['IV','下属和音（前属）'],
    ['V','属和音（ドミナント）'],['vi','トニック側の和音'],['vii°','導音を含む属機能']
  ];
  const minor = [
    ['i','主和音（トニック）'],['ii°','前属和音'],['III','トニック側の和音'],['iv','下属和音（前属）'],
    ['v / V','属和音（短調では和声的短音階も確認）'],['VI','トニック側の和音'],['VII / vii°','短調の下属音・導音を確認']
  ];
  const compatible = !chord || keyFitsChord({root,chord},key);
  const fn = compatible ? (key.mode === 'major' ? major : minor)[index][1]
    : '根音は音階内ですが和音の音質は音階外（副属・借用などの可能性）';
  return {chromatic:false,label:(key.mode === 'major' ? major : minor)[index][0],function:fn};
}

function resolveRoot(pcs,candidates,manual,key) {
  if (manual !== 'auto') {
    const root = Number(manual);
    return {root,chord:getChord(root,pcs),ambiguous:false,candidates};
  }
  if (candidates.length === 1) return {...candidates[0],ambiguous:false,candidates};
  if (candidates.length > 1 && key) {
    const inKey = candidates.filter(candidate => keyFitsChord(candidate,key));
    if (inKey.length === 1) return {...inKey[0],ambiguous:false,candidates};
  }
  if (candidates.length > 1) return {...candidates[0],ambiguous:true,candidates};
  return {root:pcs[0] || 0,chord:null,ambiguous:false,candidates};
}

function keyFitsChord(candidate,key) {
  const scale = key.mode === 'major' ? [0,2,4,5,7,9,11] : [0,2,3,5,7,8,10];
  const degree = scale.indexOf(mod(candidate.root-key.pc));
  if (degree < 0) return false;
  const chordTonesInScale = candidate.chord.iv.every(interval => scale.includes(mod(candidate.root + interval - key.pc)));
  if (chordTonesInScale) return true;
  // In minor keys, the raised leading tone is routinely used in dominant-function chords.
  return key.mode === 'minor' && degree === 4 && candidate.chord.family === 'major';
}

function roleFor(interval) {
  const roles = {
    0:['根音','和音の基準'],1:['♭9','強い緊張'],2:['9度','色彩・広がり'],3:['短3度','短調の色'],
    4:['長3度','長調の色'],5:['4度','支え・経過音'],6:['♭5','不安定な支え'],7:['5度','響きの芯'],
    8:['♭6','色彩音'],9:['6度','広がり'],10:['短7度','進行する力'],11:['長7度','半音の緊張']
  };
  return roles[interval] || ['構成音','響きの一部'];
}

function tuningAdvice(interval,chord) {
  if (interval === 0) return '基準音。低音と根音を聴いて整える';
  if (chord?.family === 'major') {
    if (interval === 4) return '−14¢前後（長3度の一例）';
    if (interval === 7) return '+2¢前後（完全5度の一例）';
  }
  if (chord?.family === 'minor') {
    if (interval === 3) return '+16¢前後（短3度の一例）';
    if (interval === 7) return '+2¢前後（完全5度の一例）';
  }
  if (chord?.family === 'diminished') {
    if (interval === 3) return '+16¢前後（短3度の一例）';
    if (interval === 6) return '−17¢前後（減5度の一例）';
  }
  if (chord?.family === 'augmented') {
    if (interval === 4) return '−14¢前後（長3度の一例）';
    if (interval === 8) return '−4¢前後（増5度の一例）';
  }
  if ([10,11].includes(interval)) return '固定値なし。機能と解決先を聴く';
  if ([1,2,5,8,9].includes(interval)) return '固定値なし。調性と声部進行を聴く';
  return '周りの響きを聴いて調整';
}

function balanceAdvice(interval) {
  if (interval === 0) return '土台：低音を安定させ、全体の基準をつくる';
  if ([3,4].includes(interval)) return '和音の色：明瞭に響かせつつ、旋律より前に出すぎない';
  if ([6,7,8].includes(interval)) return '芯を支える：根音と溶ける音量で、響きを保つ';
  if ([10,11].includes(interval)) return 'テンション：音量を足さず、進行方向が伝わる輪郭を保つ';
  return '色づけ：主旋律と和音の芯を聴き、響きになじませる';
}

function inversionFor(chord,root,bass) {
  if (bass === null || !chord) return null;
  const bassInterval = mod(bass-root);
  let sequence = [];
  const standardTriad = chord.iv.length === 3 && ['', 'm', 'dim', 'aug'].includes(chord.symbol);
  const standardSeventh = chord.iv.length === 4 && chord.symbol.includes('7');
  if (standardTriad) sequence = chord.iv;
  if (standardSeventh) sequence = chord.iv;
  if (!sequence.length) return chord.iv.includes(bassInterval) ? '構成音をベースにした配置' : '和音外のベース音';
  const index = sequence.indexOf(bassInterval);
  const labels3 = ['基本形','第1転回形','第2転回形'];
  const labels4 = ['基本形','第1転回形','第2転回形','第3転回形'];
  return (sequence.length === 3 ? labels3 : labels4)[index] || 'ベース音を確認';
}

function updateSelects(pcs) {
  const root = $('rootSelect'), oldRoot = root.value;
  root.innerHTML = '<option value="auto">自動で推定</option>' + pcs.map(pc => `<option value="${pc}">${germanName(pc)}（${chordName(pc)}）</option>`).join('');
  root.value = oldRoot === 'auto' || pcs.includes(Number(oldRoot)) ? oldRoot : 'auto';
  for (const id of ['partSelect','bassSelect']) {
    const select = $(id), old = select.value;
    const first = id === 'partSelect' ? '<option value="">未選択</option>' : '<option value="">指定しない</option>';
    select.innerHTML = first + pcs.map(pc => `<option value="${pc}">${germanName(pc)}（${chordName(pc)}）</option>`).join('');
    if (pcs.includes(Number(old))) select.value = old;
    else if (id === 'bassSelect') select.value = '';
    else if (pcs.length === 1) select.value = String(pcs[0]);
  }
}

function render() {
  const pcs = orderedNotes();
  noteGrid.querySelectorAll('.note-chip').forEach(button => {
    const active = selected.has(Number(button.dataset.pc));
    button.classList.toggle('selected',active);
    button.setAttribute('aria-pressed',String(active));
  });
  $('noteCount').textContent = `${pcs.length}音`;
  $('selectedNotes').innerHTML = pcs.length
    ? pcs.map(pc => `<span class="selected-pill" title="${noteLabel(pc)}">${germanName(pc)}</span>`).join('')
    : '<span class="empty">まだ音が選ばれていません</span>';
  updateSelects(pcs);
  if (pcs.length < 2) { emptyResult(); return; }

  const key = keyFromSelect();
  const manual = $('rootSelect').value;
  const candidates = getCandidates(pcs);
  const resolved = resolveRoot(pcs,candidates,manual,key);
  const {root,chord,ambiguous} = resolved;
  const bass = $('bassSelect').value === '' ? null : Number($('bassSelect').value);
  const instrument = INSTRUMENTS[$('instrumentSelect').value];
  const selectedPart = $('partSelect').value === '' ? null : Number($('partSelect').value);
  const intervals = pcs.map(pc => mod(pc-root));
  const slash = bass !== null && bass !== root ? `/${chordName(bass)}` : '';
  let title = chord ? `${chordName(root)}${chord.symbol}${slash}` : pcs.length < 3 ? `${chordName(root)}を基準にした2音` : '和音候補を確認';
  if (ambiguous) title = candidates.map(item => `${chordName(item.root)}${item.chord.symbol}`).join(' または ') + '（候補）';
  $('chordName').textContent = title;
  $('mobileChord').textContent = title;
  $('mobileResult').hidden = false;
  $('qualityBadge').textContent = ambiguous ? '根音候補あり' : chord ? chord.name : pcs.length < 3 ? '音程を表示' : '和音候補なし';
  $('qualityBadge').classList.toggle('active',!!chord && !ambiguous);

  const inversion = inversionFor(chord,root,bass);
  let summary = chord ? chord.text : pcs.length < 3
    ? '2音の音程を表示しています。和音名を絞るには、譜面の構成音を追加してください。'
    : '登録された和音と一致しません。調を指定するか、根音を手動で選ぶと構成音の役割を確認できます。';
  if (ambiguous) summary = '同じ音の組み合わせに複数の和音名が当てはまります。カードは候補の先頭を仮の根音として表示しています。調を選ぶか、根音を手動で指定してください。';
  else if (!chord && manual === 'auto' && pcs.length >= 3) summary += ' 根音が未確定のため、最初に選んだ音を仮の基準音としてカードを表示しています。';
  if (inversion && bass !== null) summary += ` 最低音は${germanName(bass)}（${chordName(bass)}）で、${inversion}です。`;
  $('chordSummary').textContent = summary;

  const keyInfo = keyDegree(root,key,chord);
  const keyBox = $('keyAnalysis');
  if (key && keyInfo && !ambiguous && (chord || manual !== 'auto')) {
    keyBox.hidden = false;
    keyBox.innerHTML = `<span class="key-label">${key.label}での位置</span><strong>${keyInfo.label}</strong><span>${keyInfo.function}</span>`;
  } else keyBox.hidden = true;

  $('soundMap').innerHTML = pcs.map((pc,index) => {
    const interval = intervals[index];
    const [role,description] = roleFor(interval);
    const mine = selectedPart === pc;
    const written = germanName(pc+instrument.shift);
    const partLine = mine ? `<br>記譜音: ${written}` : '';
    return `<article class="voice-card ${mine?'is-mine':''}"><div class="voice-note">${germanName(pc)}</div><div class="voice-role">${role}${mine?' · あなた':''}</div><div class="voice-detail">${description}<br>音程: ${tuningAdvice(interval,chord)}<br>響き方: ${balanceAdvice(interval)}${partLine}</div></article>`;
  }).join('');

  const thirds = intervals.filter(interval => [3,4].includes(interval)).map(role => roleFor(role)[0]);
  $('balanceText').textContent = '音量の固定比ではなく、役割で整えます。根音と最低音を土台にし、3度は和音の色が分かる明瞭さで、5度は芯に溶け込ませます。旋律がある場合は旋律を優先します。';
  $('tuningText').textContent = `${thirds.length ? thirds.join('・')+'の響きを先に聴きます。' : ''}長三和音は3度を約14¢下げ、短三和音は短3度を約16¢上げる練習例があります。7度や付加音は固定値で決めず、調性と解決先で合わせます。`;
  if (selectedPart === null) {
    $('myNote').textContent = '担当音を選択してください';
    $('myNoteHint').textContent = '上の「自分の担当音」から選ぶと、和音内の役割と楽器の記譜音を表示します。';
  } else {
    const interval = mod(selectedPart-root);
    const [role] = roleFor(interval);
    $('myNote').textContent = `${germanName(selectedPart)}（${role}） → ${instrument.label}譜では ${germanName(selectedPart+instrument.shift)}`;
    $('myNoteHint').textContent = `実音は${noteLabel(selectedPart)}。オクターブは入力音域から判定していません。`;
  }
}

function emptyResult() {
  $('mobileResult').hidden = true;
  $('chordName').textContent = '音を選ぶと、ここに和音が表示されます';
  $('qualityBadge').textContent = '待機中';
  $('qualityBadge').classList.remove('active');
  $('chordSummary').textContent = '譜面にある音名を2つ以上選択してください。';
  $('keyAnalysis').hidden = true;
  $('soundMap').innerHTML = '<div class="sound-empty">音を選ぶと、各音の役割と合わせ方がここに並びます。</div>';
  $('balanceText').textContent = '和音を選ぶと役割ごとの音量の考え方を表示します。';
  $('tuningText').textContent = '和音の種類に応じた音程の参考値を表示します。';
  $('myNote').textContent = '担当音を選択してください';
  $('myNoteHint').textContent = '譜面上の音名と、和音の中での役割を表示します。';
}

function loadExample(name) {
  const examples = {c7:[0,4,7,10],f:[5,9,0],bbmaj7:[10,2,5,9],gm7:[7,10,2,5]};
  selected.clear();
  (examples[name] || []).forEach(pc => selected.add(pc));
  render();
}

createNoteButtons();
createKeyOptions();
render();
$('clearBtn').addEventListener('click',() => { selected.clear(); $('rootSelect').value='auto'; $('keySelect').value=''; $('bassSelect').value=''; render(); });
['rootSelect','instrumentSelect','partSelect','bassSelect','keySelect'].forEach(id => $(id).addEventListener('change',render));
document.querySelectorAll('[data-example]').forEach(button => button.addEventListener('click',() => loadExample(button.dataset.example)));
$('helpBtn').addEventListener('click',() => $('helpDialog').showModal());
$('closeHelp').addEventListener('click',() => $('helpDialog').close());

let installPromptEvent = null;
const installDialog = $('installDialog');
function showInstallInstructions() {
  const ua = navigator.userAgent;
  const ios = /iPhone|iPad|iPod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const android = /Android/i.test(ua);
  const standalone = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  const action = $('installAction');
  action.hidden = !installPromptEvent;
  if (standalone) $('installInstructions').innerHTML = '<p>ホーム画面から起動しています。いつでも和音の確認に使えます。</p>';
  else if (ios) $('installInstructions').innerHTML = '<p><strong>iPhone・iPad（Safari）</strong></p><ol><li>共有ボタンをタップ</li><li>「ホーム画面に追加」を選択</li><li>右上の「追加」をタップ</li></ol>';
  else if (android) $('installInstructions').innerHTML = '<p><strong>Android（Chrome）</strong></p><ol><li>右上のメニュー（⋮）をタップ</li><li>「アプリをインストール」または「ホーム画面に追加」を選択</li><li>画面の案内に沿って追加</li></ol>';
  else $('installInstructions').innerHTML = '<p><strong>スマートフォンのブラウザー</strong></p><ol><li>ブラウザーのメニューまたは共有ボタンを開く</li><li>「ホーム画面に追加」または「アプリをインストール」を選択</li></ol><p>表示されない場合はiPhoneではSafari、AndroidではChromeで開いてください。</p>';
  if (!installDialog.open) installDialog.showModal();
}
async function installApp() {
  if (!installPromptEvent) { showInstallInstructions(); return; }
  installPromptEvent.prompt();
  const choice = await installPromptEvent.userChoice;
  if (choice.outcome === 'accepted') $('installBtn').textContent = '追加しました';
  installPromptEvent = null;
}
$('installBtn').addEventListener('click',installApp);
$('installHintBtn').addEventListener('click',showInstallInstructions);
$('closeInstall').addEventListener('click',() => installDialog.close());
$('installAction').addEventListener('click',async () => { installDialog.close(); await installApp(); });
$('jumpToResult').addEventListener('click',() => $('resultPanel').scrollIntoView({behavior:'smooth',block:'start'}));
window.addEventListener('beforeinstallprompt',event => { event.preventDefault(); installPromptEvent = event; });
window.addEventListener('appinstalled',() => { $('installBtn').textContent='追加済み'; $('installBtn').disabled=true; });
if (window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true) {
  $('installBtn').textContent='ホーム画面から起動中'; $('installBtn').disabled=true;
}
if ('serviceWorker' in navigator) window.addEventListener('load',() => navigator.serviceWorker.register('/sw.js').catch(() => {}));
