window.H = async function (device, dtype, clips) {
  const B = 'https://raw.githubusercontent.com/honghuetb3010-dot/english-teacher/pron-test/t/';
  const id = 'onnx-community/wav2vec2-lv-60-espeak-cv-ft-ONNX';
  const log = (window.__hlog = window.__hlog || []);
  const t0 = performance.now();
  const T = (window.__T ||= await import('https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.7.1'));
  if (!window.PS) { const s = document.createElement('script'); s.textContent = (await fetch(B + 'ps.js').then(r => r.text())) + ';window.PS=PS;'; document.head.appendChild(s); }
  const fe = (window.__fe ||= await T.AutoFeatureExtractor.from_pretrained(id));
  if (!window.__inv) { const v = await fetch(`https://huggingface.co/${id}/resolve/main/vocab.json`).then(r => r.json()); window.__inv = []; for (const [k, i] of Object.entries(v)) __inv[i] = k; }
  const key = device + dtype;
  window.__models ||= {};
  const m = (__models[key] ||= await T.AutoModelForCTC.from_pretrained(id, { dtype, device }));
  log.push('ready ' + key + ' ' + Math.round(performance.now() - t0));
  const refs = await fetch(B + 'refs.json?' + Date.now()).then(r => r.json());
  for (const c of clips) {
    const a = await T.read_audio(B + c + '.ogg?' + Date.now(), 16000);
    const t1 = performance.now();
    const o = await m(await fe(a));
    const L = o.logits; const [, Tn, V] = L.dims;
    const r = PS.scoreCtc(L.data, Tn, V, __inv, refs[c.split('_')[0]]);
    log.push(c + ' ' + Math.round(performance.now() - t1) + 'ms acc ' + r.accuracy + ' comp ' + r.completeness + ' | ' +
      r.words.map(w => w.word + ':' + w.score + w.phones.filter(p => p.score < 50).map(p => '[' + p.expected + '>' + (p.heard ?? '-') + ' ' + p.score + ']').join('')).join(' ') + ' || ' + r.heard_ipa);
  }
  return log;
};
