function shuffle(list) {
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
}

// 辞書順では清濁・大小を除いた読みを先に比較し、長音は直前の母音に展開する。
function kanaKey(reading) {
  const small = 'ぁぃぅぇぉっゃゅょゎゕゖ';
  const large = 'あいうえおつやゆよわかけ';
  const rows = ['あかさたなはまやらわ','いきしちにひみりゐ','うくすつぬふむゆる','えけせてねへめれゑ','おこそとのほもよろを'];
  let key = '';
  for (const kana of reading.normalize('NFD').replace(/[\u3099\u309a]/g, '')) {
    if (kana === 'ー') {
      const vowel = rows.findIndex(row => row.includes(key.slice(-1)));
      key += 'あいうえお'[vowel] ?? kana;
    } else {
      key += large[small.indexOf(kana)] ?? kana;
    }
  }
  return key;
}

function sortChoices(readings) {
  const collator = new Intl.Collator('ja');
  return readings.map(text => ({text, key: kanaKey(text)}))
    .sort((a,b) => a.key < b.key ? -1 : a.key > b.key ? 1 : collator.compare(a.text,b.text))
    .map(item => item.text);
}

function draw(l, r, c, d) {
  if (![l,r,c,d].every(Number.isInteger) || l < 1 || r > words.length || l >= r)
    throw Error('1～7500 の範囲で、開始番号を終了番号より小さくしてください。');
  if (c < 1 || d < 0 || r - l < c)
    throw Error('問題数は1～' + (r-l) + '、ダミー数は0以上にしてください。');
  const used = new Set();
  function take(pool, size) {
    const selected = [];
    for (const word of shuffle(pool)) {
      if (selected.length === size) break;
      if (used.has(word[0])) continue;
      used.add(word[0]);
      selected.push(word);
    }
    return selected;
  }
  const correct = take(words.slice(l-1,r), c);
  if (correct.length < c) throw Error('この範囲で異なる読みは' + correct.length + '種類です。問題数を減らしてください。');
  const dummy = take(words.slice(), d);
  if (dummy.length < d) throw Error('この問題数ではダミーは最大' + dummy.length + '個です。');
  const choices = sortChoices([...correct, ...dummy].map(word => word[0]));
  const position = new Map(choices.map((reading, i) => [reading, i]));
  dummy.sort((a, b) => position.get(a[0]) - position.get(b[0]));
  return {correct, dummy, choices};
}

const $ = id => document.getElementById(id);
let end = 1323;
let round;
for (const [i, button] of [...$('levels').children].entries()) {
  button.onclick = () => {
    for (const item of $('levels').children) item.setAttribute('aria-pressed', item === button);
    end = [1323,2917,7500,null][i];
    $('custom').hidden = $('lo').disabled = $('hi').disabled = end !== null;
    $('error').textContent = '';
  };
}

function add(parent, tag, text = '') {
  const element = document.createElement(tag);
  element.textContent = text;
  parent.append(element);
  return element;
}

function start() {
  const l = end ? 1 : $('lo').valueAsNumber;
  const r = end ?? $('hi').valueAsNumber;
  const c = $('count').valueAsNumber;
  const d = $('extra').valueAsNumber;
  $('error').textContent = '';
  try {
    round = draw(l,r,c,d);
  } catch (error) {
    $('error').textContent = error.message;
    return;
  }
  $('setup').hidden = true;
  $('quiz').hidden = false;
  $('results').hidden = true;
  $('results').replaceChildren();
  $('summary').textContent = l + ' ～ ' + r + '　全' + c + '問　ダミー' + d + '個';
  $('questions').replaceChildren();
  round.correct.forEach((word,i) => {
    const row = add($('questions'),'div');
    row.className = 'row';
    add(row,'b',i+1);
    add(row,'div',word[2]);
  });
  $('bank').replaceChildren();
  for (const reading of round.choices) {
    const choice = add($('bank'), 'button', reading);
    choice.type = 'button';
    choice.setAttribute('aria-pressed', 'false');
    choice.onclick = () => {
      const marked = choice.getAttribute('aria-pressed') === 'true';
      choice.setAttribute('aria-pressed', String(!marked));
    };
  }
  window.scrollTo(0,0);
}

function reveal(full) {
  const panel = $('results');
  panel.replaceChildren();
  panel.hidden = false;
  function group(title, entries) {
    const heading = add(panel, 'h2', title);
    if (!full) heading.className = 'hint-title';
    entries.forEach(([reading,word,question,meaning,alternatives],i) => {
      const row = add(panel,'div');
      row.className = 'row';
      add(row,'b',entries === round.correct ? i+1 : '－');
      const body = add(row,'div');
      const spellings = alternatives ? word + '・' + alternatives : word;
      add(body,'strong',full ? spellings + '（' + reading + '）' : reading);
      if (full) add(body,'div',meaning);
    });
  }
  group(full ? '解答' : 'ヒント',round.correct);
  if (full && round.dummy.length) group('ダミー',round.dummy);
  panel.scrollIntoView({block:'start'});
}
$('setup').onsubmit = event => { event.preventDefault(); start(); };
$('next').onclick = start;
$('back').onclick = () => {
  $('quiz').hidden = true;
  $('setup').hidden = false;
};
$('hint').onclick = () => reveal(false);
$('answer').onclick = () => reveal(true);
