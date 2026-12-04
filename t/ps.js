"use strict";
var PS = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // ../et4/apps/web/src/edition/pron-score.ts
  var pron_score_exports = {};
  __export(pron_score_exports, {
    ACCEPT: () => ACCEPT,
    DEL_PENALTY: () => DEL_PENALTY,
    ENGLISH: () => ENGLISH,
    SUB_PENALTY: () => SUB_PENALTY,
    accepted: () => accepted,
    scoreCtc: () => scoreCtc
  });
  var VOWELS = "\u0259 \u0250 \u025A \u028C \u1D7B \u026A i i\u02D0 \xE6 a a\u02D0 \u025B e e\u02D0 e\u026A \u0252 \u0251 \u0251\u02D0 \u0254 \u0254\u02D0 o\u028A \u0259\u028A o o\u02D0 \u028A u u\u02D0 \u025C \u025C\u02D0 a\u026A a\u028A \u0254\u026A".split(" ");
  var ACCEPT = {
    \u0259\u028A: ["\u0259\u028A", "o\u028A", "o", "o\u02D0"],
    \u0252: ["\u0252", "\u0251", "\u0251\u02D0", "\u0254"],
    \u0251\u02D0: ["\u0251\u02D0", "\u0251\u02D0\u0279", "a", "a\u02D0", "\u0251"],
    \u0254\u02D0: ["\u0254\u02D0", "\u0254\u02D0\u0279", "\u0254", "o\u02D0", "o\u02D0\u0279"],
    \u025C\u02D0: ["\u025C\u02D0", "\u025C", "\u025A"],
    \u0259: ["\u0259", "\u0250", "\u025A", "\u028C", "\u1D7B", "\u026A"],
    \u0250: ["\u0250", "\u0259", "\u028C", "\u025A"],
    \u026A: ["\u026A", "\u1D7B", "i", "\u0259"],
    "\u1D7B": ["\u1D7B", "\u026A", "\u0259", "i"],
    i: ["i", "i\u02D0", "\u026A"],
    i\u02D0: ["i\u02D0", "i"],
    u\u02D0: ["u\u02D0", "u"],
    \u028A: ["\u028A", "u"],
    e\u0259: ["e\u0259", "\u025B\u0279", "\u025B", "\u025B\u02D0", "e"],
    \u026A\u0259: ["\u026A\u0259", "i\u0259", "\u026A\u0279"],
    \u028A\u0259: ["\u028A\u0259", "\u028A\u0279", "\u0254\u02D0", "\u0254\u02D0\u0279"],
    \u025B: ["\u025B", "e"],
    e: ["e", "\u025B"],
    e\u026A: ["e\u026A", "e", "e\u02D0"],
    \u028C: ["\u028C", "\u0250", "\u0259"],
    \u00E6: ["\xE6", "a"],
    a: ["a", "\xE6"],
    i\u0259: ["i\u0259", "\u026A\u0259", "\u026A\u0279", "i\u02D0", "\u026A"],
    V: VOWELS,
    // nguyên âm của từ chức năng (a, an, the, to...): đọc nhẹ hay mạnh đều đúng
    a\u026A: ["a\u026A"],
    a\u028A: ["a\u028A"],
    \u0254\u026A: ["\u0254\u026A", "o\u026A"],
    \u0279: ["\u0279", "r", "\u027E"],
    t: ["t", "\u027E", "\u0294"],
    d: ["d", "\u027E"],
    l: ["l", "\u026B", "\u0259l"],
    n: ["n", "n\u0329"],
    \u0261: ["\u0261"]
  };
  var ENGLISH = new Set(
    "n s t \u0259 l a i k d m \u025B \u027E e \u026A p o \u0250 z \xF0 f j v b \u0279 \u028A i\u02D0 r w \u028C u \u0261 \xE6 a\u026A \u0283 h \u0254 \u0251\u02D0 \u014B \u025A e\u026A u\u02D0 o\u028A \u1D7B \u03B8 a\u028A \u025C \u0251 d\u0292 \u0259l \u025C\u02D0 \u0292 t\u0283 \u0254\u02D0 \u0294 i\u0259 \u0254\u026A \u0252 \u0259\u028A e\u0259 \u028A\u0259 \u026A\u0259 n\u0329 \u026B l\u0329 \u0251\u02D0\u0279 \u0254\u02D0\u0279 o\u02D0 o\u02D0\u0279 a\u02D0 \u025B\u0279 \u026A\u0279 \u028A\u0279 \u025B\u02D0 e\u02D0 o\u026A a\u026A\u025A a\u026A\u0259".split(" ")
  );
  function accepted(expected) {
    return ACCEPT[expected] ?? [expected];
  }
  var NEG = -1e30;
  function logSumExp(xs) {
    let m = NEG;
    for (const x of xs) if (x > m) m = x;
    if (m === NEG) return NEG;
    let s = 0;
    for (const x of xs) s += Math.exp(x - m);
    return m + Math.log(s);
  }
  function scoreCtc(logits, T, V, vocab, words, blank = 0, opts = {}) {
    const index = /* @__PURE__ */ new Map();
    vocab.forEach((tok, i) => tok !== void 0 && index.set(tok, i));
    const keep = vocab.map((tok, i) => i === blank || opts.englishOnly === false || ENGLISH.has(tok));
    const lp = new Float32Array(T * V).fill(NEG);
    for (let t = 0; t < T; t++) {
      let m = -Infinity;
      for (let v = 0; v < V; v++) if (keep[v]) m = Math.max(m, Number(logits[t * V + v]));
      let s2 = 0;
      for (let v = 0; v < V; v++) if (keep[v]) s2 += Math.exp(Number(logits[t * V + v]) - m);
      const z = m + Math.log(s2);
      for (let v = 0; v < V; v++) if (keep[v]) lp[t * V + v] = Number(logits[t * V + v]) - z;
    }
    const seq = [];
    words.forEach(([, phs], wi) => {
      for (const ph of phs.split(" ").filter(Boolean)) {
        const ids = accepted(ph).map((a) => index.get(a)).filter((x) => x !== void 0);
        if (ids.length) seq.push({ word: wi, expected: ph, ids });
      }
    });
    const N = seq.length;
    if (!N || T < N) return null;
    const emit = (t, n) => logSumExp(seq[n].ids.map((id) => lp[t * V + id]));
    const S = 2 * N + 1;
    const em = new Float32Array(T * N);
    for (let t = 0; t < T; t++) for (let n = 0; n < N; n++) em[t * N + n] = emit(t, n);
    const e = (t, s2) => s2 % 2 === 0 ? lp[t * V + blank] : em[t * N + (s2 - 1) / 2];
    const score = new Float64Array(S).fill(NEG);
    const back = new Int8Array(T * S);
    score[0] = e(0, 0);
    score[1] = e(0, 1);
    for (let t = 1; t < T; t++) {
      const prev2 = score.slice();
      for (let s2 = 0; s2 < S; s2++) {
        let best = prev2[s2];
        let b = 0;
        if (s2 >= 1 && prev2[s2 - 1] > best) {
          best = prev2[s2 - 1];
          b = 1;
        }
        if (s2 >= 2 && s2 % 2 === 1 && seq[(s2 - 1) / 2].expected !== seq[(s2 - 3) / 2].expected && prev2[s2 - 2] > best) {
          best = prev2[s2 - 2];
          b = 2;
        }
        score[s2] = best === NEG ? NEG : best + e(t, s2);
        back[t * S + s2] = b;
      }
    }
    let s = score[S - 1] >= score[S - 2] ? S - 1 : S - 2;
    const frames = Array.from({ length: N }, () => []);
    for (let t = T - 1; t >= 0; t--) {
      if (s % 2 === 1) frames[(s - 1) / 2].push(t);
      s -= back[t * S + s];
    }
    const phones = opts.method === "max" ? maxPosterior() : gopCtc(lp, T, V, vocab, blank, seq, e, S, opts.delPenalty ?? DEL_PENALTY, opts.subPenalty ?? SUB_PENALTY);
    function maxPosterior() {
      return seq.map((q, n) => {
        let best = 0;
        let heard = null;
        let heardP = -1;
        for (const t of frames[n]) {
          const nonBlank = [];
          for (let v = 0; v < V; v++) if (v !== blank) nonBlank.push(lp[t * V + v]);
          const zNB = logSumExp(nonBlank);
          const p = Math.exp(em[t * N + n] - zNB);
          if (p > best) best = p;
          let bi = -1;
          let bv = -Infinity;
          for (let v = 0; v < V; v++)
            if (v !== blank && lp[t * V + v] > bv) {
              bv = lp[t * V + v];
              bi = v;
            }
          const pb = Math.exp(bv - zNB);
          if (pb > heardP) {
            heardP = pb;
            heard = vocab[bi] ?? null;
          }
        }
        const ok = heard !== null && q.ids.some((id) => vocab[id] === heard);
        return { expected: q.expected, score: Math.round(best * 100), heard: ok ? null : heard };
      });
    }
    const wordsOut = words.map((w, wi) => {
      const ps = phones.filter((_, n) => seq[n].word === wi);
      const sc = ps.length ? ps.reduce((a, p) => a + p.score, 0) / ps.length : 0;
      return { word: w[0], score: Math.round(sc), phones: ps };
    });
    const accuracy = Math.round(phones.reduce((a, p) => a + p.score, 0) / N);
    const said = wordsOut.filter((w) => w.phones.filter((p) => p.score >= 30).length * 2 >= w.phones.length).length;
    const completeness = Math.round(100 * said / Math.max(1, wordsOut.length));
    const out = [];
    let prev = -1;
    for (let t = 0; t < T; t++) {
      let bi = 0;
      let bv = -Infinity;
      for (let v = 0; v < V; v++)
        if (lp[t * V + v] > bv) {
          bv = lp[t * V + v];
          bi = v;
        }
      if (bi !== prev && bi !== blank) out.push(vocab[bi] ?? "");
      prev = bi;
    }
    return { accuracy, completeness, words: wordsOut, heard_ipa: out.join(""), heard_ratio: out.length / N };
  }
  var DEL_PENALTY = Math.log(0.1);
  var SUB_PENALTY = Math.log(0.5);
  var RIVALS = "p b t d k \u0261 f v \u03B8 \xF0 s z \u0283 \u0292 h t\u0283 d\u0292 m n \u014B l \u0279 w j i\u02D0 \u026A \u025B \xE6 \u0251\u02D0 \u0252 \u0254\u02D0 \u028A u\u02D0 \u028C \u025C\u02D0 \u0259 e\u026A a\u026A \u0254\u026A a\u028A o\u028A \u0259\u028A \u026A\u0259 e\u0259 \u028A\u0259 i".split(
    " "
  );
  function lse2(a, b) {
    if (a === NEG) return b;
    if (b === NEG) return a;
    return a > b ? a + Math.log1p(Math.exp(b - a)) : b + Math.log1p(Math.exp(a - b));
  }
  function gopCtc(lp, T, V, vocab, blank, seq, e, S, delPenalty, subPenalty) {
    const N = seq.length;
    const tok = (s) => seq[(s - 1) / 2].expected;
    const A = new Float64Array(T * S).fill(NEG);
    const B = new Float64Array(T * S).fill(NEG);
    A[0] = e(0, 0);
    A[1] = e(0, 1);
    for (let t = 1; t < T; t++)
      for (let s = 0; s < S; s++) {
        let v = A[(t - 1) * S + s];
        if (s >= 1) v = lse2(v, A[(t - 1) * S + s - 1]);
        if (s >= 3 && s % 2 === 1 && tok(s) !== tok(s - 2)) v = lse2(v, A[(t - 1) * S + s - 2]);
        A[t * S + s] = v === NEG ? NEG : v + e(t, s);
      }
    B[(T - 1) * S + S - 1] = e(T - 1, S - 1);
    B[(T - 1) * S + S - 2] = e(T - 1, S - 2);
    for (let t = T - 2; t >= 0; t--)
      for (let s = 0; s < S; s++) {
        let v = B[(t + 1) * S + s];
        if (s + 1 < S) v = lse2(v, B[(t + 1) * S + s + 1]);
        if (s % 2 === 1 && s + 2 < S && tok(s) !== tok(s + 2)) v = lse2(v, B[(t + 1) * S + s + 2]);
        B[t * S + s] = v === NEG ? NEG : v + e(t, s);
      }
    const total = lse2(A[(T - 1) * S + S - 1], A[(T - 1) * S + S - 2]);
    const index = /* @__PURE__ */ new Map();
    vocab.forEach((x, i) => index.set(x, i));
    const rivals = RIVALS.map((r) => ({ r, id: index.get(r) })).filter(
      (x) => x.id !== void 0 && lp[x.id] !== NEG
    );
    return seq.map((q, n) => {
      const s = 2 * n + 1;
      const prevTok = n > 0 ? seq[n - 1].expected : null;
      const nextTok = n + 1 < N ? seq[n + 1].expected : null;
      const into = (t, cand) => {
        if (t < 0) return NEG;
        let v = A[t * S + s - 1];
        if (n > 0 && cand !== prevTok) v = lse2(v, A[t * S + s - 2]);
        return v;
      };
      const outOf = (t, cand) => {
        if (t >= T) return n === N - 1 ? 0 : NEG;
        let v = B[t * S + s + 1];
        if (n + 1 < N && cand !== nextTok) v = lse2(v, B[t * S + s + 2]);
        return v;
      };
      let best = { what: q.expected, lp: total };
      let all = total;
      for (const { r, id } of rivals) {
        if (q.ids.includes(id)) continue;
        let g = NEG;
        let sum = NEG;
        for (let t = 0; t < T; t++) {
          const enter = t === 0 ? n === 0 ? 0 : NEG : into(t - 1, r);
          const stay = lse2(g, enter);
          g = stay === NEG ? NEG : stay + lp[t * V + id];
          if (g !== NEG) sum = lse2(sum, g + outOf(t + 1, r));
        }
        sum += subPenalty;
        all = lse2(all, sum);
        if (sum > best.lp) best = { what: r, lp: sum };
      }
      let del = NEG;
      if (n === 0) del = lse2(B[s + 1] ?? NEG, n + 1 < N ? B[s + 2] : NEG);
      else
        for (let t = 0; t < T - 1; t++) {
          const a = A[t * S + s - 2];
          if (a === NEG) continue;
          let b = B[(t + 1) * S + s + 1];
          if (n + 1 < N && nextTok !== prevTok) b = lse2(b, B[(t + 1) * S + s + 2]);
          del = lse2(del, a + b);
        }
      if (n === N - 1 && n > 0) del = lse2(del, A[(T - 1) * S + s - 2]);
      del += delPenalty;
      all = lse2(all, del);
      if (del > best.lp) best = { what: "", lp: del };
      const p = Math.exp(total - all);
      return { expected: q.expected, score: Math.round(p * 100), heard: best.what === q.expected ? null : best.what };
    });
  }
  return __toCommonJS(pron_score_exports);
})();
