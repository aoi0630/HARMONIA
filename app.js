const NOTES = [
  { pc: 0, de: 'C', en: 'C', label: 'C' }, { pc: 1, de: 'Cis', en: 'C♯', label: 'C♯ / D♭' },
  { pc: 2, de: 'D', en: 'D', label: 'D' }, { pc: 3, de: 'Es', en: 'E♭', label: 'E♭ / D♯' },
  { pc: 4, de: 'E', en: 'E', label: 'E' }, { pc: 5, de: 'F', en: 'F', label: 'F' },
  { pc: 6, de: 'Fis', en: 'F♯', label: 'F♯ / G♭' }, { pc: 7, de: 'G', en: 'G', label: 'G' },
  { pc: 8, de: 'As', en: 'A♭', label: 'A♭ / G♯' }, { pc: 9, de: 'A', en: 'A', label: 'A' },
  { pc: 10, de: 'B', en: 'B♭', label: 'B♭ / A♯' }, { pc: 11, de: 'H', en: 'B', label: 'B♮' }
];

const CHORDS = [
  { iv: [0, 2, 3, 7, 10], name: '短九和音', symbol: 'm9', family: 'minor', text: '短七和音に9度が加わった響きです。9度は旋律や音域に合わせてなじませます。' },
  { iv: [0, 2, 4, 7, 11], name: '長九和音', symbol: 'maj9', family: 'major', text: '長七和音に9度が加わった、広がりのある響きです。' },
  { iv: [0, 2, 4, 7, 10], name: '属九和音', symbol: '9', family: 'major', text: '属七和音に9度が加わります。3度と7度の進行先を意識します。' },
  { iv: [0, 2, 4, 5, 7, 10], name: '属十一和音', symbol: '11', family: 'major', text: '多くの構成音を含みます。実際の譜面では省略音や声部の役割も確認してください。' },
  { iv: [0, 2, 4, 7, 9], name: '長六・九和音', symbol: '6/9', family: 'major', text: '6度と9度が加わった開放的な響きです。' },
  { iv: [0, 2, 3, 7], name: '短三和音・付加9', symbol: 'madd9', family: 'minor', text: '短三和音に9度が加わります。' },
  { iv: [0, 4, 5, 7], name: '長三和音・付加4', symbol: 'add4', family: 'major', text: '長三和音に4度が加わります。3度と4度の近さに注意します。' },
  { iv: [0, 5, 7, 10], name: '属七・サスフォー', symbol: '7sus4', family: 'suspended', text: '3度の代わりに4度があり、短7度も含む和音です。' },
  { iv: [0, 2, 7, 10], name: '属七・サスツー', symbol: '7sus2', family: 'suspended', text: '3度の代わりに2度があり、短7度も含む和音です。' },
  { iv: [0, 3, 5, 7, 10], name: '短七・付加11', symbol: 'm7add11', family: 'minor', text: '短七和音に11度が加わります。' },
  { iv: [0, 2, 3, 5, 7, 10], name: '短十一和音', symbol: 'm11', family: 'minor', text: '短七和音に9度と11度を加えた響きです。' },
  { iv: [0, 2, 4, 7, 9, 10], name: '属十三和音', symbol: '13', family: 'major', text: '属七和音に9度と13度を含む響きです。実際の譜面では省略音も確認します。' },
  { iv: [0, 4, 6, 7, 11], name: '長七・増十一', symbol: 'maj7♯11', family: 'major', text: '長七和音に増11度が加わった響きです。' },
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

const NOTE_READINGS = { C:'ツェー', Cis:'ツィス', D:'デー', Es:'エス', E:'エー', F:'エフ', Fis:'フィス', G:'ゲー', As:'アス', A:'アー', B:'ベー（B♭）', H:'ハー（B♮）' };
const CHORD_READINGS = {
  '':'ドゥア', m:'モール', m9:'マイナー・ナインス', maj9:'メジャー・ナインス', '9':'ナインス', '11':'イレブンス', '6/9':'シックス・ナイン',
  dim7:'ディミニッシュ・セブンス', 'm7♭5':'マイナー・セブン・フラット・ファイブ', m7:'マイナー・セブンス', 'm(maj7)':'マイナー・メジャー・セブンス',
  '7':'セブンス', maj7:'メジャー・セブンス', '6':'シックス', m6:'マイナー・シックス', '7♭5':'セブン・フラット・ファイブ',
  '7♯5':'セブン・シャープ・ファイブ', dim:'ディミニッシュ', aug:'オーギュメント', add9:'アド・ナイン', madd9:'マイナー・アド・ナイン', add4:'アド・フォー', '7sus4':'セブンス・サス・フォー', '7sus2':'セブンス・サス・ツー', m7add11:'マイナー・セブン・アド・イレブン', m11:'マイナー・イレブン', '13':'サーティーンス', 'maj7♯11':'メジャー・セブン・シャープ・イレブン', sus4:'サス・フォー', sus2:'サス・ツー', '5':'ファイブ'
};

const KEYS = [
  ['C','C major',0,'major'],['G','G major',7,'major'],['D','D major',2,'major'],['A','A major',9,'major'],['E','E major',4,'major'],['B','B major',11,'major'],['F♯','F♯ major',6,'major'],
  ['F','F major',5,'major'],['B♭','B♭ major',10,'major'],['E♭','E♭ major',3,'major'],['A♭','A♭ major',8,'major'],['D♭','D♭ major',1,'major'],['G♭','G♭ major',6,'major'],
  ['A','A minor',9,'minor'],['E','E minor',4,'minor'],['B','B minor',11,'minor'],['F♯','F♯ minor',6,'minor'],['C♯','C♯ minor',1,'minor'],['G♯','G♯ minor',8,'minor'],
  ['D','D minor',2,'minor'],['G','G minor',7,'minor'],['C','C minor',0,'minor'],['F','F minor',5,'minor'],['B♭','B♭ minor',10,'minor'],['E♭','E♭ minor',3,'minor']
].map(([tonic,label,pc,mode])=>({tonic,label,pc,mode}));
const selected = new Set();
const selectedNextNotes = new Set();
const $ = id => document.getElementById(id);
const noteGrid = $('noteGrid');
const mod = n => ((n % 12) + 12) % 12;
const germanName = pc => NOTES[mod(pc)].de;
const chordName = pc => NOTES[mod(pc)].en;
const orderedNotes = () => [...selected].sort((a,b)=>a-b);
const setKey = values => [...values].sort((a,b)=>a-b).join(',');
let audioContext = null;
let activeChordAudio = null;
let currentChordAudio = null;
let selectedCandidateKey = null;
let showAllCandidates = false;
const candidateKey = candidate => `${candidate.root}:${candidate.chord.symbol}:${candidate.inferred ? 'near' : 'exact'}`;

function resetChordAudio(message = '') {
  if (activeChordAudio) {
    const now = audioContext?.currentTime || 0;
    try {
      activeChordAudio.master.gain.cancelScheduledValues(now);
      activeChordAudio.master.gain.setTargetAtTime(0.0001, now, 0.025);
      activeChordAudio.oscillators.forEach(oscillator => oscillator.stop(now + 0.12));
    } catch (error) {}
    activeChordAudio = null;
  }
  const button = $('playChordBtn');
  if (button) button.textContent = button.dataset.defaultLabel || '▶ 和音を聴く';
  const status = $('audioStatus');
  if (status) status.textContent = message;
}

async function playSelectedChord() {
  if (activeChordAudio) {
    resetChordAudio('再生を停止しました');
    return;
  }
  if (!currentChordAudio || currentChordAudio.pcs.length < 2) return;

  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  const status = $('audioStatus');
  if (!AudioContextClass) {
    status.textContent = 'このブラウザーでは音声を再生できません';
    return;
  }

  try {
    // Safari on iOS may treat Web Audio as ambient audio and mute it with
    // the ring/silent switch. AudioSession is not available in every browser.
    try {
      if (navigator.audioSession) navigator.audioSession.type = 'playback';
    } catch (error) {}
    audioContext ||= new AudioContextClass();
    await audioContext.resume();
    const {pcs, root, bass, chord} = currentChordAudio;
    const pureTriad = chord?.iv.length === 3 && (chord.symbol === '' || chord.symbol === 'm');
    const intervalRatio = interval => {
      if (pureTriad && interval === 7) return 3 / 2;
      if (pureTriad && interval === 4 && chord.symbol === '') return 5 / 4;
      if (pureTriad && interval === 3 && chord.symbol === 'm') return 6 / 5;
      return Math.pow(2, interval / 12);
    };
    const tones = pcs.map(pc => {
      const interval = mod(pc - root);
      return {pc, interval, ratio:intervalRatio(interval)};
    });
    const rootFrequency = midi => 440 * Math.pow(2, (midi - 69) / 12);
    const bassTone = bass === null ? null : tones.find(tone => tone.pc === bass);
    // Keep the demo in a middle register: phone speakers reproduce C3 and
    // nearby bass notes poorly, while C4–B4 remains clear on small speakers.
    const referenceFrequency = bassTone ? rootFrequency(60 + bass) : rootFrequency(60 + root);
    const referenceRatio = bassTone ? bassTone.ratio : 1;
    const pitches = tones.map(tone => {
      let relativeRatio = tone.ratio / referenceRatio;
      if (bassTone) while (relativeRatio < 1) relativeRatio *= 2;
      return {...tone, frequency:referenceFrequency * relativeRatio};
    }).sort((a,b)=>a.frequency-b.frequency);
    const now = audioContext.currentTime;
    const master = audioContext.createGain();
    const compressor = audioContext.createDynamicsCompressor();
    master.gain.setValueAtTime(1.35, now);
    compressor.threshold.setValueAtTime(-8, now);
    compressor.knee.setValueAtTime(8, now);
    compressor.ratio.setValueAtTime(12, now);
    compressor.attack.setValueAtTime(0.003, now);
    compressor.release.setValueAtTime(0.14, now);
    master.connect(compressor);
    compressor.connect(audioContext.destination);
    const oscillators = [];
    const partials = [1, 0.16, 0.045];
    const noteLevel = 0.3 / Math.sqrt(pitches.length);

    pitches.forEach(tone => {
      const roleLevel = !chord ? 1 : tone.interval === 0 ? 1 : tone.interval === 7 ? 0.84 : [3,4].includes(tone.interval) ? 0.74 : 0.62;
      partials.forEach((partial, index) => {
        const oscillator = audioContext.createOscillator();
        const envelope = audioContext.createGain();
        const peak = noteLevel * roleLevel * partial;
        oscillator.type = 'sine';
        oscillator.frequency.setValueAtTime(tone.frequency * (index + 1), now);
        envelope.gain.setValueAtTime(0.0001, now);
        envelope.gain.exponentialRampToValueAtTime(peak, now + 0.035);
        envelope.gain.setValueAtTime(peak, now + 0.04);
        oscillator.connect(envelope);
        envelope.connect(master);
        oscillator.start(now);
        oscillators.push(oscillator);
      });
    });

    const button = $('playChordBtn');
    button.textContent = '■ 停止する';
    const appleMobile = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    const silentModeHint = appleMobile && !navigator.audioSession
      ? ' このブラウザーはマナーモード中に再生できない場合があります。'
      : '';
    status.textContent = '和音を再生中です。止めるときはボタンを押してください。' + silentModeHint;
    activeChordAudio = {master, oscillators};
  } catch (error) {
    resetChordAudio('音声を再生できませんでした。もう一度お試しください');
  }
}

function createNoteButtons() {
  NOTES.forEach(note => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'note-chip';
    button.dataset.pc = note.pc;
    button.setAttribute('aria-pressed','false');
    button.setAttribute('aria-label', note.de + '（' + note.label + '）');
    button.innerHTML = note.de + '<small>' + note.label + '</small>';
    button.addEventListener('click', () => {
      selected.has(note.pc) ? selected.delete(note.pc) : selected.add(note.pc);
      selectedCandidateKey = null;
      showAllCandidates = false;
      render();
    });
    noteGrid.append(button);
  });
}

function createNextNoteButtons() {
  const grid = $('nextNoteGrid');
  NOTES.forEach(note => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'note-chip';
    button.dataset.nextPc = note.pc;
    button.setAttribute('aria-pressed','false');
    button.setAttribute('aria-label', note.de + '（' + note.label + '）');
    button.innerHTML = note.de + '<small>' + note.label + '</small>';
    button.addEventListener('click',() => {
      selectedNextNotes.has(note.pc) ? selectedNextNotes.delete(note.pc) : selectedNextNotes.add(note.pc);
      render();
    });
    grid.append(button);
  });
}

function roleAdvice(interval,chord=null) {
  if (!chord) return '基準音からの音程です。和音内の役割やピッチの高低は特定していません。';
  if (chord?.symbol === 'dim7' && interval === 9) return '減7度を含む不安定な響きです。次の和音でどの音へ進むかを譜面で確かめ、各声部の解決をそろえます。';
  if ((chord?.symbol === 'aug' || chord?.symbol === '7♯5') && interval === 8) return '増5度の変化音です。和音の色だけでなく、次の和音へどの方向に進むかを確かめます。';
  if (['dim','dim7','m7♭5','7♭5'].includes(chord?.symbol) && interval === 6) return '減5度は和音に緊張感を加えます。ほかの構成音との響きと、次の和音への動きを聴きます。';
  if (interval === 0) return '和音の土台になる音です。音程を安定させ、他の音と重なった時に響きが落ち着くか確かめます。';
  if (interval === 3 || interval === 4) return '長調・短調の印象を決める音です。根音を先に聴き、その音との響きが自然にまとまるよう合わせます。';
  if (interval === 7) return '和音の輪郭を支える音です。根音と一緒に鳴らして、響きの芯が揺れないか確かめます。';
  if (interval === 10 || interval === 11) return '次の和音へ進みたくなる響きを含む音です。解決先がある場合は、次の音への動きも合わせます。';
  if ([1,2,5,6,8,9].includes(interval)) return '色合いや緊張感を加える音です。旋律や次の和音とのつながりを聴いて、目立たせ方を決めます。';
  return '他の音と一緒に鳴らし、和音の中でどのくらい前に出るかを確かめます。';
}

function pitchAdvice(chord, interval) {
  if (!chord) return '和音の根音がまだ確定していないため、上下の固定目安は出せません。根音候補を確認し、音を伸ばしてうなりが落ち着く方向を聴きます。';
  if (interval === 0) return '根音は全体の基準です。まず音程を安定させ、他の音が重なった時に和音全体が落ち着くか聴きます。';
  if (interval === 7) return '根音との5度を聴きます。純正寄りに合わせる時は、平均律の目盛りよりほんの少し高めが目安になることがあります。根音と一緒に伸ばし、うなりで確かめます。';
  if (interval === 4 && chord.family === 'major') return '長3度は長調らしさを決めます。根音と長く伸ばす時、平均律より少し低めにすると響きが落ち着く場合があります。曲の進行や旋律を優先し、固定の補正にはしません。';
  if (interval === 3 && chord.family === 'minor') return '短3度は短調らしさを決めます。純正寄りでは平均律より少し広めになる場合もありますが、いつも上げるわけではありません。根音との響きと次の音への動きを優先します。';
  if (interval === 10 || interval === 11) return '7度は次の和音へ向かう力を作ることがあります。高低を一律に決めず、解決先へ進む動きと他の声部との響きを合わせます。';
  return '音を高く／低くする決まった目安はありません。根音との響き、旋律の流れ、次の和音へのつながりを聴いて調整します。';
}

function toneAdvice(chord, interval) {
  if (!chord) return '和音の形が未確定です。まず譜面の音と音程を確かめ、音量や音色の判断はその後にします。';
  if (interval === 0) return '和音の土台として、音量と音色を安定させます。';
  if (interval === 8 && (chord.symbol === 'aug' || chord.symbol === '7♯5')) return '増5度が和音の緊張感を作ります。長3度と混ざらないよう輪郭を保ち、次の音へ向かう流れが聞こえる音量にします。';
  if (interval === 6 && ['dim','dim7','m7♭5','7♭5'].includes(chord.symbol)) return '減5度が不安定さを作る音です。強調しすぎず、根音や3度とのまとまりと解決先を聴きます。';
  if (chord.symbol === 'dim7' && interval === 9) return '減7度は次へ進みたくなる緊張音です。音量で押し出すより、解決先へ向かう動きをそろえます。';
  if (interval === 3 && chord.family === 'minor') return '短調の色を担う音です。暗い音色を作ることとピッチを下げることは別です。根音に溶ける音量で芯を保ちます。';
  if (interval === 4 && chord.family === 'major') return '長調の色を担う音です。明るい音色にするためにピッチまで上げず、根音との音程は別に合わせます。音量は前に出すぎないようにします。';
  if (interval === 7) return '和音の輪郭を支えます。根音と釣り合う音量で、響きの芯をそろえます。';
  if (interval === 10 || interval === 11) return '和音に緊張感を加える音です。強く押し出すより、次の音へ向かう流れが聞こえるバランスにします。';
  return '色合いを加える音です。旋律として必要な存在感を保ちながら、和音の中に溶ける音量にします。';
}

function practiceAdvice(chord, ambiguous, inferred=false) {
  if (inferred) return {title:'譜面と照らし合わせる', text:'近い候補です。足りない音や加わった音を確認します。'};
  if (ambiguous) return {title:'候補を選ぶ', text:'見たい和音を選ぶと、その候補に合わせた音ごとのポイントを表示します。'};
  if (!chord && selected.size === 2) return {title:'両方の音が聞こえるバランスから', text:'2音を聞き分けられる音量で始めます。旋律を担う音があれば、少し前に出してみます。'};
  if (!chord) return {title:'譜面も確認する', text:'調や最低音、前後の和音から根音を探します。'};
  if (chord.symbol === '5') return {title:'根音と5度を聴く', text:'2音で土台をそろえます。長調・短調の色は決まりません。'};
  if (chord.family === 'suspended') return {title:'2度・4度の動きを聴く', text:'根音と5度を土台に、解決先への動きを確かめます。'};
  if (chord.family === 'augmented' || ['7♭5','7♯5'].includes(chord.symbol)) return {title:'変化した音を聴く', text:'根音と3度を土台に、5度の響きと進行先を確かめます。'};
  if (chord.family === 'diminished') return {title:'緊張音の行き先を聴く', text:'根音から重ね、次の和音への解決を確かめます。'};
  return {title:'根音から順に聴く', text:'根音と5度を土台に、3度で長調・短調の色を確認します。'};
}

function createKeyOptions() {
  const select = $('keySelect');
  ['major','minor'].forEach(mode => {
    const group = document.createElement('optgroup');
    group.label = mode === 'major' ? '長調' : '短調';
    const seen = new Set();
    KEYS.filter(key => key.mode === mode).forEach(key => {
      if (seen.has(key.pc)) return;
      seen.add(key.pc);
      const option = document.createElement('option');
      const displayLabel = `${germanName(key.pc)}-${key.mode === 'major' ? 'Dur' : 'Moll'}`;
      option.value = `${key.pc}:${key.mode}:${displayLabel}`;
      option.textContent = displayLabel;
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
    if (chord) candidates.push({root, chord, inferred:false, missing:[], extra:[]});
  }
  if (candidates.length || pcs.length < 3) return candidates;

  const near = [];
  for (const root of pcs) {
    const observed = new Set(pcs.map(pc => mod(pc-root)));
    for (const chord of CHORDS) {
      const expected = new Set(chord.iv);
      const shared = chord.iv.filter(interval => observed.has(interval));
      const missing = chord.iv.filter(interval => !observed.has(interval));
      const extra = [...observed].filter(interval => !expected.has(interval));
      if (shared.length < Math.min(3, pcs.length)) continue;

      // Keep near matches conservative: a three-note voicing may omit one
      // tone from a four-note chord; larger voicings may differ by one tone.
      const plausible = pcs.length === 3
        ? chord.iv.length === 4 && missing.length === 1 && extra.length === 0
        : missing.length + extra.length === 1;
      if (!plausible) continue;

      const score = missing.length * 1.15 + extra.length * 1.35 + Math.max(0, chord.iv.length - 3) * 0.025;
      near.push({root, chord, inferred:true, missing, extra, score});
    }
  }
  near.sort((a,b)=>a.score-b.score || a.chord.iv.length-b.chord.iv.length);
  if (!near.length) return [];
  const bestScore = near[0].score;
  return near.filter(candidate => candidate.score <= bestScore + 0.04);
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
    const match = candidates.find(candidate => candidate.root === root);
    return match ? {...match,ambiguous:false,candidates} : {root,chord:getChord(root,pcs),inferred:false,ambiguous:false,candidates};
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

function progressionHint(candidate,key) {
  const {root,chord} = candidate;
  const chordBySymbol = symbol => CHORDS.find(item => item.symbol === symbol);
  const label = (note,symbol) => {
    const definition = chordBySymbol(symbol);
    return definition ? `${germanName(note)}${symbol}` : germanName(note);
  };
  if (key && keyFitsChord(candidate,key)) {
    const degree = mod(root-key.pc);
    const tonic = label(key.pc,key.mode === 'major' ? '' : 'm');
    const dominant = label(key.pc+7,'7');
    if (degree === 7) {
      const beforeOne = key.mode === 'major' ? label(key.pc+2,'m7') : label(key.pc+2,'m7♭5');
      const beforeTwo = label(key.pc+5,key.mode === 'major' ? '' : 'm');
      return `例：${beforeOne}・${beforeTwo} → ${chordTitle(root,chord)} → ${tonic}`;
    }
    if (degree === 11 && chord.family === 'diminished') return `例：${chordTitle(root,chord)} → ${tonic}（導音→主和音）`;
    if ((key.mode === 'major' && [2,5].includes(degree)) || (key.mode === 'minor' && [2,5].includes(degree))) {
      return `例：${tonic} → ${chordTitle(root,chord)} → ${dominant}`;
    }
    if (degree === 0) return `例：${dominant} → ${chordTitle(root,chord)} → ${label(key.pc+(key.mode === 'major' ? 5 : 5),key.mode === 'major' ? '' : 'm')}`;
  }
  if (['7','9','13'].includes(chord.symbol)) {
    const target = root+5;
    return `例：${chordTitle(root,chord)} → ${label(target,key && target%12 === key.pc && key.mode === 'minor' ? 'm' : '')}`;
  }
  if (chord.symbol === 'sus4') return `例：${chordTitle(root,chord)} → ${label(root,'')}`;
  if (['dim','dim7','m7♭5'].includes(chord.symbol)) {
    const target = root+1;
    return `例：${chordTitle(root,chord)} → ${label(target,key && target%12 === key.pc && key.mode === 'minor' ? 'm' : '')}`;
  }
  if (chord.symbol === 'm7') {
    const target = root+10;
    return `例：${chordTitle(root,chord)} → ${label(root+5,'7')} → ${label(target,key && target%12 === key.pc && key.mode === 'minor' ? 'm' : '')}`;
  }
  if (chord.symbol === 'm') return `例：${label(root-5,'7')} → ${chordTitle(root,chord)}`;
  if (chord.symbol === '' || chord.symbol === 'maj7') return `例：${label(root-5,'7')} → ${chordTitle(root,chord)}`;
  return '';
}

function progressionMatch(candidate,nextCandidates,key) {
  const {root,chord} = candidate;
  for (const next of nextCandidates) {
    const movement = mod(next.root-root);
    const nextTonicLike = ['', 'm', 'maj7', 'm7', '6', 'm6', 'add9', 'madd9'].includes(next.chord.symbol);
    if (key && keyFitsChord(candidate,key) && keyFitsChord(next,key)) {
      const currentDegree = mod(root-key.pc);
      const nextDegree = mod(next.root-key.pc);
      if (currentDegree === 7 && nextDegree === 0) return key.mode === 'major' ? 'V→I' : 'V→i';
      if (currentDegree === 11 && chord.family === 'diminished' && nextDegree === 0) return '導音→主和音';
      if (currentDegree === 2 && nextDegree === 7) return key.mode === 'major' ? 'ii→V' : 'ii°→V';
      if (currentDegree === 5 && nextDegree === 7) return key.mode === 'major' ? 'IV→V' : 'iv→V';
    }
    if (['7','9','13'].includes(chord.symbol) && movement === 5 && nextTonicLike) return '属和音→主和音';
    if (chord.symbol === 'm7' && movement === 5 && next.chord.symbol === '7') return 'ii→V';
    if (['dim','dim7','m7♭5'].includes(chord.symbol) && movement === 1 && nextTonicLike) return '導音→主和音';
    if (chord.symbol === 'sus4' && movement === 0 && next.chord.symbol === '') return 'sus4の解決';
  }
  return '';
}

function roleFor(interval,chord=null) {
  if (!chord) return interval === 0
    ? ['基準音','音程を比べる基準の音']
    : [`${intervalName(interval)}上`,`基準音からの音程`];
  if (!chord.iv.includes(mod(interval))) return ['候補外の音','推定した和音の型に含まれない音'];
  if (chord?.symbol === 'aug' && interval === 8 || chord?.symbol === '7♯5' && interval === 8) return ['増5度','和音に広がりを加える音'];
  if (['dim','dim7','m7♭5','7♭5'].includes(chord?.symbol) && interval === 6) return ['減5度','不安定な支え'];
  if (chord?.symbol === 'dim7' && interval === 9) return ['減7度','解決へ向かう緊張音'];
  const roles = {
    0:['根音','和音の基準'],1:['♭9','強い緊張'],2:['9度','色彩・広がり'],3:['短3度','短調の色'],
    4:['長3度','長調の色'],5:['4度','支え・経過音'],6:['♭5','不安定な支え'],7:['5度','響きの芯'],
    8:['♭6','色彩音'],9:['6度','広がり'],10:['短7度','進行する力'],11:['長7度','半音の緊張']
  };
  return roles[interval] || ['構成音','響きの一部'];
}

function chordTitle(root,chord,bass=null) {
  const rootName=germanName(root);
  const quality=chord.symbol===''?'-Dur':chord.symbol==='m'?'-Moll':chord.symbol;
  const slash=bass!==null&&bass!==root?`/${germanName(bass)}`:'';
  return `${rootName}${quality}${slash}`;
}

function chordPronunciation(root,chord,bass=null) {
  const rootName = germanName(root);
  const suffix = CHORD_READINGS[chord.symbol] || chord.name;
  const bassText = bass !== null && bass !== root ? `、最低音は${NOTE_READINGS[germanName(bass)]}` : '';
  return `${NOTE_READINGS[rootName]}・${suffix}${bassText}`;
}

function intervalName(interval,chord=null) {
  if (['dim','dim7','m7♭5','7♭5'].includes(chord?.symbol) && interval === 6) return '減5度';
  if ((chord?.symbol === 'aug' || chord?.symbol === '7♯5') && interval === 8) return '増5度';
  if (chord?.symbol === 'dim7' && interval === 9) return '減7度';
  return ['完全1度','短2度','長2度','短3度','長3度','完全4度','増4度／減5度','完全5度','短6度','長6度','短7度','長7度'][mod(interval)];
}

function dyadRelationship(pcs) {
  const distance = mod(pcs[1] - pcs[0]);
  const semitones = Math.min(distance, 12 - distance);
  const names = {
    1:'短2度／長7度', 2:'長2度／短7度', 3:'短3度／長6度',
    4:'長3度／短6度', 5:'完全4度／完全5度', 6:'増4度／減5度'
  };
  return `${names[semitones] || '同音'}の関係（半音${semitones}つ分）`;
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
  root.innerHTML = '<option value="auto">自動で探す</option>' + pcs.map(pc => `<option value="${pc}">${germanName(pc)}（${chordName(pc)}）</option>`).join('');
  root.value = oldRoot === 'auto' || pcs.includes(Number(oldRoot)) ? oldRoot : 'auto';
  const bass = $('bassSelect'), oldBass = bass.value;
  bass.innerHTML = '<option value="">指定しない</option>' + pcs.map(pc => `<option value="${pc}">${germanName(pc)}（${chordName(pc)}）</option>`).join('');
  bass.value = pcs.includes(Number(oldBass)) ? oldBass : '';
}

function render() {
  resetChordAudio();
  const inputPcs = orderedNotes();
  const pcs = inputPcs;
  noteGrid.querySelectorAll('.note-chip').forEach(button => {
    const active = selected.has(Number(button.dataset.pc));
    button.classList.toggle('selected',active);
    button.setAttribute('aria-pressed',String(active));
  });
  $('nextNoteGrid').querySelectorAll('.note-chip').forEach(button => {
    const active = selectedNextNotes.has(Number(button.dataset.nextPc));
    button.classList.toggle('selected',active);
    button.setAttribute('aria-pressed',String(active));
  });
  $('noteCount').textContent = `${inputPcs.length}音`;
  $('resultPanel').classList.toggle('has-result',inputPcs.length >= 2);
  $('selectedNotes').innerHTML = inputPcs.length
    ? inputPcs.map(pc => `<span class="selected-pill" title="選んだ音">${germanName(pc)}</span>`).join('')
    : '<span class="empty">選んだ音がここに並びます</span>';
  updateSelects(pcs);
  if (pcs.length < 2) { emptyResult(); return; }

  const key = keyFromSelect();
  const manual = $('rootSelect').value;
  const candidates = getCandidates(pcs);
  const nextPcs = [...selectedNextNotes].sort((a,b)=>a-b);
  const nextCandidates = nextPcs.length >= 2 ? getCandidates(nextPcs).filter(candidate => !candidate.inferred) : [];
  $('nextChordControls').hidden = candidates.length < 2;
  $('clearNextChord').hidden = nextPcs.length === 0;
  $('nextChordLabel').textContent = nextPcs.length < 2
    ? (nextPcs.length ? '1音選択中' : '')
    : nextCandidates.length === 1 ? `次：${chordTitle(nextCandidates[0].root,nextCandidates[0].chord)}`
      : nextCandidates.length > 1 ? `次：和音候補${nextCandidates.length}件` : '次：和音候補なし';
  let resolved = resolveRoot(pcs,candidates,manual,key);
  const selectedCandidate = candidates.find(candidate => candidateKey(candidate) === selectedCandidateKey);
  const candidateSelected = Boolean(selectedCandidate);
  if (selectedCandidate) resolved = {...selectedCandidate,ambiguous:false,candidates,candidateSelected:true};
  const {root,chord,ambiguous,inferred=false} = resolved;
  const bass = $('bassSelect').value === '' ? null : Number($('bassSelect').value);
  currentChordAudio = {pcs:[...pcs],root,bass,chord:ambiguous || inferred ? null : chord};
  const listenButton = $('playChordBtn');
  $('chordListenRow').hidden = false;
  listenButton.dataset.defaultLabel = chord && !ambiguous && !inferred ? '▶ 和音を聴く' : inferred ? '▶ 選んだ音を聴く' : '▶ 選んだ音を聴く';
  listenButton.textContent = listenButton.dataset.defaultLabel;
  $('rootPicker').hidden = candidates.length > 1 || Boolean(chord && !ambiguous && !inferred);
  const intervals = pcs.map(pc => mod(pc-root));
  let title = chord ? chordTitle(root,chord,bass) : pcs.length === 2 ? '2音の関係' : '和音候補なし';
  let reading = chord ? chordPronunciation(root,chord,bass) : '';
  if (ambiguous) {
    title = `和音候補が${candidates.length}件`;
    reading = '';
  } else if (inferred && chord) {
    title = `${chordTitle(root,chord)}に近い構成`;
    reading = `推定候補：${chordPronunciation(root,chord)}`;
  }
  $('chordName').textContent = title;
  $('mobileChord').textContent = title;
  $('chordReading').textContent = reading ? `読み：${reading}` : '';
  $('mobileChordReading').textContent = reading ? `読み：${reading}` : '';
  $('chordReading').hidden = !reading;
  $('mobileChordReading').hidden = !reading;
  $('mobileResult').hidden = false;
  $('qualityBadge').textContent = ambiguous ? '候補を選択' : candidateSelected ? '選択した候補' : inferred ? '近い候補・推定' : chord ? chord.name : pcs.length < 3 ? '2音' : '和音候補なし';
  $('qualityBadge').classList.toggle('active',!!chord && !ambiguous && !inferred && !candidateSelected);
  $('qualityBadge').classList.toggle('candidate-selected',candidateSelected);
  $('qualityBadge').classList.toggle('approx',inferred);
  $('qualityBadge').classList.toggle('none',!chord && !ambiguous && !inferred && pcs.length >= 3);
  $('resultPanel').classList.toggle('ambiguous',ambiguous);
  $('resultPanel').classList.toggle('inferred',inferred);
  $('resultPanel').classList.toggle('candidate-selected',candidateSelected);
  $('rolesHeading').textContent = ambiguous ? '候補を選ぶと音ごとの役割を表示' : candidateSelected ? '選択した候補の音ごとの役割' : inferred ? '候補との音の照合' : chord ? '音ごとの役割' : pcs.length === 2 ? '2音の関係' : '選んだ音の音程';
  const candidatePicker = $('candidatePicker');
  const candidateOptions = $('candidateOptions');
  if (candidatePicker && candidateOptions) {
    candidatePicker.hidden = candidates.length < 2;
    const visibleCandidates = showAllCandidates ? candidates : candidates.slice(0,3);
    candidateOptions.innerHTML = candidates.length > 1 ? visibleCandidates.map((candidate,index) => {
      const keyForCandidate = candidateKey(candidate);
      const isCurrent = selectedCandidateKey
        ? keyForCandidate === selectedCandidateKey
        : !ambiguous && candidate.root === root && candidate.chord.symbol === chord?.symbol;
      const nextChordName = nextCandidates.length === 1 ? chordTitle(nextCandidates[0].root,nextCandidates[0].chord) : nextCandidates.length > 1 ? `候補${nextCandidates.length}件` : '';
      const relation = progressionMatch(candidate,nextCandidates,key);
      const progression = nextPcs.length >= 2
        ? nextCandidates.length ? `次${nextChordName}：${relation ? `${relation}の例` : '別の進行もあります'}` : '次の和音候補を特定できません'
        : progressionHint(candidate,key);
      return `<button type="button" class="candidate-option${isCurrent?' selected':''}${relation?' context-match':''}" data-candidate-key="${keyForCandidate}" aria-pressed="${isCurrent}"><span>候補${index+1}</span><strong>${chordTitle(candidate.root,candidate.chord)}${candidate.inferred?'に近い':''}</strong>${progression?`<small>${progression}</small>`:''}</button>`;
    }).join('') + (candidates.length > 3 ? `<button type="button" class="candidate-more-toggle" aria-expanded="${showAllCandidates}">${showAllCandidates ? '候補を閉じる' : `他の候補を見る（＋${candidates.length-3}）`}</button>` : '') : '';
    candidateOptions.querySelectorAll('.candidate-option').forEach(button => button.addEventListener('click',() => {
      selectedCandidateKey = button.dataset.candidateKey;
      $('rootSelect').value = 'auto';
      render();
    }));
    candidateOptions.querySelector('.candidate-more-toggle')?.addEventListener('click',() => {
      showAllCandidates = !showAllCandidates;
      render();
    });
  }

  const inversion = inversionFor(chord,root,bass);
  let summary = chord ? '' : pcs.length < 3
    ? 'この2音だけでは和音名や各音の役割は決まりません。音名上の隔たりを表示しています。'
    : `選んだ音の間隔を、基準音 ${germanName(root)} から表示しています。`;
  if (ambiguous) summary = '音名だけでは根音を決められません。';
  if (candidateSelected) summary = `${chordTitle(root,chord,bass)}を選択中です。候補を切り替えると、各音の役割と練習ポイントも切り替わります。`;
  if (inferred && chord && !candidateSelected) {
    const missingNames = resolved.missing.map(interval => germanName(root+interval));
    const extraNames = resolved.extra.map(interval => germanName(root+interval));
    const differences = [missingNames.length ? `${missingNames.join('・')}が抜けた` : '', extraNames.length ? `${extraNames.join('・')}が加わった` : ''].filter(Boolean).join('、');
    summary = `完全一致ではありません。${differences || '一部の音が一致する'}${chordTitle(root,chord)}に近い構成です。`;
  }
  if (inversion && bass !== null) summary += `　低音 ${germanName(bass)}：${inversion}`;
  $('chordSummary').textContent = summary;
  $('chordSummary').hidden = !summary;

  const keyInfo = keyDegree(root,key,chord);
  const keyBox = $('keyAnalysis');
  if (key && keyInfo && !ambiguous && (!inferred || candidateSelected) && (chord || manual !== 'auto')) {
    keyBox.hidden = false;
    keyBox.innerHTML = `<span class="key-label">${key.label}での位置</span><strong>${keyInfo.label}</strong><span>${keyInfo.function}</span>`;
  } else keyBox.hidden = true;

  const openDetails = new Set([...$('soundMap').querySelectorAll('details[open]')].map(detail => Number(detail.dataset.pc)));
  const adviceChord = (ambiguous || inferred) && !candidateSelected || !chord ? null : chord;
  $('soundMap').innerHTML = ambiguous
    ? ''
    : pcs.map((pc,index) => {
    const interval = intervals[index];
    const dyad = pcs.length === 2;
    const [role,description] = dyad
      ? index === 0 ? ['基準にした音','比較の基準にしています'] : ['もう一方の音','実際の高さは音域によって変わります']
      : roleFor(interval,chord);
    const intervalLabel = dyad ? '2音の音名上の隔たり' : chord ? '和音の中の音程' : `基準音 ${germanName(root)} との音程`;
    const intervalDetail = dyad ? dyadRelationship(pcs) : `${intervalName(interval,chord)}（${interval}半音）`;
    const pitchTip = dyad ? 'オクターブが分からないため、高め・低めの目安は出していません。実際の音域と譜面を確認します。' : pitchAdvice(adviceChord,interval);
    const toneTip = dyad ? 'まず両方の音が聞き分けられる音量で合わせます。固定の音量比はありません。' : toneAdvice(adviceChord,interval);
    const roleTip = dyad ? '旋律を担う音が決まっている場合は少し前に出し、もう一方の音も聞こえる状態を保ちます。' : roleAdvice(interval,chord);
    return `<details class="voice-card" data-pc="${pc}" ${openDetails.has(pc)?'open':''}><summary><span class="voice-note">${germanName(pc)}</span><span class="voice-summary-copy"><span class="voice-role">${role}</span><span class="voice-short">${description}</span></span><span class="voice-toggle">詳しく見る</span><span class="voice-toggle-close">閉じる</span></summary><div class="voice-expanded"><div class="voice-expanded-row"><span>${intervalLabel}</span><strong>${intervalDetail}</strong></div><div class="voice-tip"><b>ピッチを合わせる目安</b><p>${pitchTip}</p></div><div class="voice-tip"><b>${dyad ? '2音のバランス' : '音色・バランス'}</b><p>${toneTip}</p></div><div class="voice-tip"><b>練習で聴くポイント</b><p>${roleTip}</p></div></div></details>`;
  }).join('');

  if (ambiguous) {
    $('analysisHeading').textContent = '候補を選ぶ';
    $('analysisText').textContent = '選んだ和音の音ごとの役割と練習ポイントが表示されます。';
  } else if (candidateSelected) {
    const keyText = key ? (keyFitsChord({root,chord},key) ? `${key.label}の音階に沿う候補です。` : `${key.label}の音階外の音を含みます。譜面の臨時記号も確認してください。`) : '曲の調が分かると、この候補との相性も確認できます。';
    const bassText = bass === null ? '最低音が分かる場合は指定すると、根音との関係を確認できます。' : `最低音 ${germanName(bass)} はこの候補では${chord.iv.includes(mod(bass-root)) ? roleFor(mod(bass-root),chord)[0] : '構成音外'}です。`;
    $('analysisHeading').textContent = '選択した候補のポイント';
    $('analysisText').textContent = [chord.text, key ? keyText : '', bass !== null ? bassText : ''].filter(Boolean).join(' ');
  } else if (inferred && !candidateSelected) {
    $('analysisHeading').textContent = '近い候補として表示する理由';
    $('analysisText').textContent = '入力音と候補の構成音は完全一致していません。譜面の臨時記号、最低音、前後の和音を確認してください。経過音など、和音に含まれない音が混ざっている場合もあります。';
  } else if (chord) {
    const degreeText = keyInfo && key ? `${key.label}の${keyInfo.label}です。` : '';
    const bassText = bass !== null ? `低音 ${germanName(bass)}は${inversion || '和音外の音'}です。` : '';
    $('analysisHeading').textContent = '調・最低音からの補足';
    $('analysisText').textContent = degreeText || bassText;
  } else {
    $('analysisHeading').textContent = pcs.length < 3 ? '2音のバランス' : '候補が見つからない理由';
    $('analysisText').textContent = pcs.length < 3
      ? `音名上の隔たりは${dyadRelationship(pcs)}です。まず両方が聞き分けられる音量で合わせ、旋律を担う音がある場合は少し前に出します。音域や役割が分からないため、固定の音量比・ピッチ目安は出していません。`
      : '登録候補に一致する和音がありません。選んだ音の間隔を表示しています。和音に含まれない音が混ざる場合もあるため、譜面・調・前後の和音を確認します。';
  }
  $('analysisExplanation').hidden = Boolean(!ambiguous && !inferred && chord && !$('analysisText').textContent);
  const practice = practiceAdvice(chord,ambiguous && !candidateSelected,inferred && !candidateSelected);
  $('practiceTitle').textContent = practice.title;
  $('practiceHint').textContent = practice.text;
}

function emptyResult() {
  currentChordAudio = null;
  $('resultPanel').classList.remove('ambiguous','inferred');
  $('resultPanel').classList.remove('candidate-selected');
  $('chordListenRow').hidden = true;
  $('audioStatus').textContent = '';
  $('rootPicker').hidden = true;
  $('mobileResult').hidden = true;
  $('chordName').textContent = '和音の結果がここに出ます';
  $('chordReading').textContent = '';
  $('mobileChordReading').textContent = '';
  $('chordReading').hidden = true;
  $('mobileChordReading').hidden = true;
  $('qualityBadge').textContent = '待機中';
  $('qualityBadge').classList.remove('active');
  $('qualityBadge').classList.remove('approx','none');
  $('qualityBadge').classList.remove('candidate-selected');
  $('rolesHeading').textContent = '音ごとの役割';
  const candidatePicker = $('candidatePicker');
  const candidateOptions = $('candidateOptions');
  $('nextChordControls').hidden = true;
  if (candidatePicker) candidatePicker.hidden = true;
  if (candidateOptions) candidateOptions.innerHTML = '';
  selectedCandidateKey = null;
  showAllCandidates = false;
  $('chordSummary').textContent = '2音以上選ぶと、和音候補と音ごとの役割を確認できます。';
  $('chordSummary').hidden = false;
  $('keyAnalysis').hidden = true;
  $('soundMap').innerHTML = '<div class="sound-empty">選んだ音の役割をここに表示します。</div>';
  $('analysisHeading').textContent = '分析のポイント';
  $('analysisText').textContent = '音名を選ぶと分析が始まります。';
  $('analysisExplanation').hidden = true;
  $('practiceTitle').textContent = '根音から順に聴く';
  $('practiceHint').textContent = '根音と5度を土台に、3度で長調・短調の色を確認します。';
}

createNoteButtons();
createNextNoteButtons();
createKeyOptions();
render();
$('playChordBtn').addEventListener('click',playSelectedChord);
$('clearBtn').addEventListener('click',() => { selected.clear(); selectedNextNotes.clear(); selectedCandidateKey=null; showAllCandidates=false; $('rootSelect').value='auto'; $('keySelect').value=''; $('bassSelect').value=''; render(); });
$('clearNextChord').addEventListener('click',() => { selectedNextNotes.clear(); render(); });
['rootSelect','bassSelect','keySelect'].forEach(id => $(id).addEventListener('change',render));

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
  if (standalone) $('installInstructions').innerHTML = '<p>ホーム画面から起動しています。いつでも和音アナライザーを使えます。</p>';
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
$('shareBtn').addEventListener('click',async () => {
  const shareData = {title:'和音アナライザー',text:'合奏中に聞いた音から、和音候補と各音の役割を確認できます。',url:location.href};
  try {
    if (navigator.share) await navigator.share(shareData);
    else if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(shareData.url);
      $('shareBtn').textContent = 'リンクをコピーしました';
      setTimeout(() => $('shareBtn').textContent = 'このツールを共有', 2200);
    } else window.prompt('このリンクをコピーしてください',shareData.url);
  } catch (error) {
    if (error.name !== 'AbortError') window.prompt('このリンクをコピーしてください',shareData.url);
  }
});
$('closeInstall').addEventListener('click',() => installDialog.close());
$('installAction').addEventListener('click',async () => { installDialog.close(); await installApp(); });
$('jumpToResult').addEventListener('click',() => $('resultPanel').scrollIntoView({behavior:'smooth',block:'start'}));
window.addEventListener('beforeinstallprompt',event => { event.preventDefault(); installPromptEvent = event; });
window.addEventListener('appinstalled',() => { $('installBtn').textContent='追加済み'; $('installBtn').disabled=true; });
if (window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true) {
  $('installBtn').textContent='ホーム画面から起動中'; $('installBtn').disabled=true;
}
if ('serviceWorker' in navigator) window.addEventListener('load',() => navigator.serviceWorker.register('sw.js').catch(() => {}));


const resultFeedback = ['chordName','mobileChord','qualityBadge'].map($).filter(Boolean);
if (window.gsap && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const resultObserver = new MutationObserver(() => {
    window.gsap.fromTo(resultFeedback, {opacity:0.72}, {
      opacity:1, duration:0.18, ease:'power1.out', overwrite:true
    });
  });
  resultFeedback.forEach(element => resultObserver.observe(element, {childList:true, characterData:true, subtree:true}));
}
