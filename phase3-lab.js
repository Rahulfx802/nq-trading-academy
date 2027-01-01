/* Skew — Phase 3: Visual Learning Lab (14 Interactive Visualisations)
   All series are ILLUSTRATIVE / SIMULATED DATA for learning only. */
(() => {
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const css = (v, fb = '#888') => getComputedStyle(document.body).getPropertyValue(v).trim() || fb;
  const { blackScholes, bondPrice } = window.P3_MATH;
  const makeRng = seed => { let s = Math.max(1, seed % 2147483647); return () => (s = (s * 16807) % 2147483647) / 2147483647; };

  function prepCanvas(canvas, height = 220) {
    const dpr = window.devicePixelRatio || 1;
    const w = Math.max(260, canvas.clientWidth || 500);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.height = height + 'px';
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, height);
    return { ctx, w, h: height };
  }

  function buildLab() {
    const host = document.getElementById('p3LabBody');
    if (!host) return;
    host.innerHTML = `
      <div class="p3-lab-grid" id="p3LabGrid">
        <!-- 1. Bond Price vs Yield Simulator -->
        <div class="card p3-lab-card">
          <div class="between"><h3>1. Bond Price vs Yield Curve</h3><span class="p3-badge sim">SIMULATED</span></div>
          <div class="p3-lab-controls">
            <label class="field"><span>Coupon (%) <b id="lb1c-v">4.5</b></span><input id="lb1c" type="range" min="1" max="8" step="0.5" value="4.5"></label>
            <label class="field"><span>Maturity (yrs) <b id="lb1n-v">10</b></span><input id="lb1n" type="range" min="2" max="30" step="1" value="10"></label>
            <label class="field"><span>Active Yield (%) <b id="lb1y-v">5.0</b></span><input id="lb1y" type="range" min="1" max="10" step="0.25" value="5.0"></label>
          </div>
          <div class="p3-canvas-wrap"><canvas id="cvBond"></canvas></div>
          <div id="lb1out" class="xs muted"></div>
        </div>

        <!-- 2. Yield Curve Visualisation -->
        <div class="card p3-lab-card">
          <div class="between"><h3>2. Yield Curve &amp; 3. Inversion Demo</h3><span class="p3-badge sim">ILLUSTRATIVE</span></div>
          <div class="p3-tabs" style="margin-bottom:4px;">
            <button type="button" class="p3-tab" data-yc="normal" aria-pressed="true">Normal</button>
            <button type="button" class="p3-tab" data-yc="flat" aria-pressed="false">Flat</button>
            <button type="button" class="p3-tab" data-yc="inverted" aria-pressed="false">Inverted</button>
            <button type="button" class="p3-tab" data-yc="bearsteep" aria-pressed="false">Bear Steepener</button>
            <button type="button" class="p3-tab" data-yc="bullsteep" aria-pressed="false">Bull Steepener</button>
          </div>
          <div class="p3-canvas-wrap"><canvas id="cvYC"></canvas></div>
          <div id="lb2out" class="xs muted"></div>
        </div>

        <!-- 4. Options Greeks Visualisation -->
        <div class="card p3-lab-card">
          <div class="between"><h3>4. Options Greeks Across Spot</h3><span class="p3-badge sim">BSM MODEL</span></div>
          <div class="p3-lab-controls">
            <label class="field"><span>Greek</span><select id="lb4g"><option value="delta">Delta (Δ)</option><option value="gamma">Gamma (Γ)</option><option value="vega">Vega (ν)</option><option value="theta">Theta (Θ/day)</option></select></label>
            <label class="field"><span>DTE (days) <b id="lb4d-v">30</b></span><input id="lb4d" type="range" min="1" max="120" step="1" value="30"></label>
            <label class="field"><span>IV (%) <b id="lb4iv-v">20</b></span><input id="lb4iv" type="range" min="10" max="60" step="1" value="20"></label>
          </div>
          <div class="p3-canvas-wrap"><canvas id="cvGreeks"></canvas></div>
          <div id="lb4out" class="xs muted">Strike K = 100, Rate r = 4%. Try 1–3 days to see how gamma concentrates near the strike.</div>
        </div>

        <!-- 5. Implied Volatility Surface -->
        <div class="card p3-lab-card">
          <div class="between"><h3>5. Implied Volatility Surface (Heatmap)</h3><span class="p3-badge sim">SIMULATED</span></div>
          <div class="p3-lab-controls">
            <label class="field"><span>Base ATM IV (%) <b id="lb5b-v">18</b></span><input id="lb5b" type="range" min="12" max="40" step="1" value="18"></label>
            <label class="field"><span>Skew Steepness <b id="lb5s-v">1.0</b></span><input id="lb5s" type="range" min="0.2" max="2.2" step="0.1" value="1.0"></label>
          </div>
          <div id="lb5grid" class="table-scroll"></div>
          <div class="xs muted">Illustrative equity-index surface: notice higher IV at lower strikes (downside crash protection demand) and higher short-dated event sensitivity.</div>
        </div>

        <!-- 6. Gamma Exposure Distribution -->
        <div class="card p3-lab-card">
          <div class="between"><h3>6. Gamma Exposure (GEX) Distribution</h3><span class="p3-badge sim">SIMULATED</span></div>
          <div class="p3-lab-controls">
            <label class="field"><span>Simulated Spot <b id="lb6s-v">21550</b></span><input id="lb6s" type="range" min="21050" max="21950" step="25" value="21550"></label>
          </div>
          <div class="p3-canvas-wrap"><canvas id="cvGex"></canvas></div>
          <div id="lb6out" class="xs muted"></div>
        </div>

        <!-- 7. Volatility Smile and Skew -->
        <div class="card p3-lab-card">
          <div class="between"><h3>7. Volatility Smile &amp; Equity Skew</h3><span class="p3-badge sim">SIMULATED</span></div>
          <div class="p3-tabs" style="margin-bottom:4px;">
            <button type="button" class="p3-tab" data-sk="smirk" aria-pressed="true">Equity Index Smirk</button>
            <button type="button" class="p3-tab" data-sk="smile" aria-pressed="false">FX Symmetric Smile</button>
            <button type="button" class="p3-tab" data-sk="steep" aria-pressed="false">Crash Panic Skew</button>
          </div>
          <div class="p3-canvas-wrap"><canvas id="cvSmile"></canvas></div>
          <div id="lb7out" class="xs muted"></div>
        </div>

        <!-- 8. Volume Profile Demonstration -->
        <div class="card p3-lab-card">
          <div class="between"><h3>8. Volume Profile (POC / VAH / VAL)</h3><span class="p3-badge sim">SIMULATED</span></div>
          <div class="p3-tabs" style="margin-bottom:4px;">
            <button type="button" class="p3-tab" data-vp="d" aria-pressed="true">D-Shape (Balance)</button>
            <button type="button" class="p3-tab" data-vp="p" aria-pressed="false">P-Shape (Short Cover)</button>
            <button type="button" class="p3-tab" data-vp="b" aria-pressed="false">b-Shape (Liquidation)</button>
            <button type="button" class="p3-tab" data-vp="dd" aria-pressed="false">Double Dist.</button>
          </div>
          <div class="p3-canvas-wrap"><canvas id="cvVP"></canvas></div>
          <div id="lb8out" class="xs muted"></div>
        </div>

        <!-- 9. TPO Profile Demonstration -->
        <div class="card p3-lab-card">
          <div class="between"><h3>9. TPO (Market Profile) Builder</h3><span class="p3-badge sim">SIMULATED</span></div>
          <div class="p3-lab-controls">
            <label class="field"><span>30-min Periods Elapsed (A–M): <b id="lb9p-v">7</b></span><input id="lb9p" type="range" min="1" max="13" step="1" value="7"></label>
          </div>
          <div id="lb9tpo" class="subcard mono" style="font-size:12px;line-height:1.45;"></div>
          <div id="lb9out" class="xs muted"></div>
        </div>

        <!-- 10. CVD Visualisation -->
        <div class="card p3-lab-card">
          <div class="between"><h3>10. Price vs CVD Visualisation</h3><span class="p3-badge sim">SIMULATED</span></div>
          <div class="p3-tabs" style="margin-bottom:4px;">
            <button type="button" class="p3-tab" data-cvd="confirm" aria-pressed="true">Confirmed Rally</button>
            <button type="button" class="p3-tab" data-cvd="bullAbs" aria-pressed="false">Bullish Absorption</button>
            <button type="button" class="p3-tab" data-cvd="bearExh" aria-pressed="false">Bearish Exhaustion</button>
          </div>
          <div class="p3-canvas-wrap"><canvas id="cvCVD"></canvas></div>
          <div id="lb10out" class="xs muted"></div>
        </div>

        <!-- 11. Footprint Chart Simulation -->
        <div class="card p3-lab-card">
          <div class="between"><h3>11. Footprint Bar Imbalance Sim</h3><span class="p3-badge sim">SIMULATED</span></div>
          <div class="p3-lab-controls">
            <label class="field"><span>Imbalance Ratio (×) <b id="lb11r-v">3.0</b></span><input id="lb11r" type="range" min="2" max="5" step="0.5" value="3"></label>
          </div>
          <div id="lb11fp" class="table-scroll"></div>
          <div id="lb11out" class="xs muted"></div>
        </div>

        <!-- 12. Order-Book Depth (DOM) Demonstration -->
        <div class="card p3-lab-card">
          <div class="between"><h3>12. Order-Book Depth (DOM) Walk</h3><span class="p3-badge sim">SIMULATED</span></div>
          <div class="p3-lab-controls">
            <label class="field"><span>Market Buy Size (Contracts): <b id="lb12q-v">12</b></span><input id="lb12q" type="range" min="1" max="32" step="1" value="12"></label>
          </div>
          <div id="lb12dom"></div>
          <div id="lb12out" class="xs muted"></div>
        </div>

        <!-- 13. Market Breadth Visualisation -->
        <div class="card p3-lab-card">
          <div class="between"><h3>13. Market Breadth (A/D, TICK &amp; TRIN)</h3><span class="p3-badge sim">SIMULATED</span></div>
          <div class="p3-lab-controls">
            <label class="field"><span>Advancers <b id="lb13a-v">68</b>%</span><input id="lb13a" type="range" min="15" max="85" step="1" value="68"></label>
            <label class="field"><span>Up Vol Share <b id="lb13u-v">72</b>%</span><input id="lb13u" type="range" min="15" max="85" step="1" value="72"></label>
          </div>
          <div class="p3-canvas-wrap"><canvas id="cvBreadth"></canvas></div>
          <div id="lb13out" class="xs muted"></div>
        </div>

        <!-- 14. Monte Carlo Trading Simulation (Full Width) -->
        <div class="card p3-lab-card" style="grid-column:1 / -1;">
          <div class="between"><h3>14. Monte Carlo Equity Path Simulation</h3><div style="display:flex;gap:8px;align-items:center;"><span class="p3-badge sim">SIMULATED · 500 PATHS</span><button type="button" class="btn" id="lb14run">New Random Run</button></div></div>
          <div class="p3-lab-controls">
            <label class="field"><span>Win Rate (%) <b id="lb14w-v">45</b></span><input id="lb14w" type="range" min="25" max="75" step="1" value="45"></label>
            <label class="field"><span>Avg Win (R) <b id="lb14aw-v">2.0</b></span><input id="lb14aw" type="range" min="0.8" max="4.0" step="0.1" value="2.0"></label>
            <label class="field"><span>Avg Loss (R) <b id="lb14al-v">1.0</b></span><input id="lb14al" type="range" min="0.5" max="2.0" step="0.1" value="1.0"></label>
            <label class="field"><span>Trades / Path <b id="lb14n-v">80</b></span><input id="lb14n" type="range" min="20" max="200" step="10" value="80"></label>
          </div>
          <div class="p3-canvas-wrap"><canvas id="cvMC"></canvas></div>
          <div id="lb14out" class="xs muted"></div>
        </div>
      </div>`;

    const grid = document.getElementById('p3LabGrid');
    const mappings = [12,16,48,51,56,51,62,64,68,70,72,38,80];
    const cards = [...grid.children];
    cards.forEach((card,i)=>{
      const id=Study.code(mappings[i]);
      card.dataset.lesson=id;
      card.dataset.demo=parseInt(card.querySelector('h3').textContent,10);
      card.querySelector('h3').textContent=card.querySelector('h3').textContent.replace(/^\d+\. /,'').replace('3. Inversion','Inversion');
      card.insertAdjacentHTML('beforeend',Study.related(id));
    });
    cards.sort((a,b)=>LAB.byId[a.dataset.lesson].step-LAB.byId[b.dataset.lesson].step);
    grid.append(...cards);
    // State
    let ycMode = 'normal', skMode = 'smirk', vpMode = 'd', cvdMode = 'confirm', mcSeed = 101;

    // 1. Bond Price vs Yield
    function drawBond() {
      const c = +document.getElementById('lb1c').value, n = +document.getElementById('lb1n').value, yAct = +document.getElementById('lb1y').value;
      document.getElementById('lb1c-v').textContent = c.toFixed(1);
      document.getElementById('lb1n-v').textContent = n;
      document.getElementById('lb1y-v').textContent = yAct.toFixed(2);
      const cv = document.getElementById('cvBond'); if (!cv || cv.offsetParent === null) return;
      const { ctx, w, h } = prepCanvas(cv, 210);
      const ys = Array.from({ length: 37 }, (_, i) => 1 + i * 0.25);
      const ps = ys.map(y => bondPrice(c, y, n));
      const pMin = Math.min(...ps) * 0.95, pMax = Math.max(...ps) * 1.04;
      const pad = { l: 48, r: 16, t: 16, b: 26 };
      const X = y => pad.l + ((y - 1) / 9) * (w - pad.l - pad.r);
      const Y = p => pad.t + (1 - (p - pMin) / (pMax - pMin)) * (h - pad.t - pad.b);
      ctx.strokeStyle = css('--border'); ctx.fillStyle = css('--muted'); ctx.font = '11.5px sans-serif';
      [1, 3, 5, 7, 9].forEach(y => { ctx.beginPath(); ctx.moveTo(X(y), pad.t); ctx.lineTo(X(y), h - pad.b); ctx.stroke(); ctx.textAlign = 'center'; ctx.fillText(y + '%', X(y), h - 8); });
      ctx.textAlign = 'right';
      [pMin, (pMin + pMax) / 2, pMax].forEach(p => { ctx.fillText('$' + Math.round(p), pad.l - 5, Y(p) + 4); });
      ctx.strokeStyle = css('--primary'); ctx.lineWidth = 2.8; ctx.beginPath();
      ys.forEach((y, i) => i ? ctx.lineTo(X(y), Y(ps[i])) : ctx.moveTo(X(y), Y(ps[i]))); ctx.stroke();
      const pa = bondPrice(c, yAct, n);
      ctx.fillStyle = css('--warning'); ctx.beginPath(); ctx.arc(X(yAct), Y(pa), 5.5, 0, Math.PI * 2); ctx.fill();
      document.getElementById('lb1out').innerHTML = `At <b>${yAct.toFixed(2)}%</b> yield, a ${n}Y ${c.toFixed(1)}% bond prices at <b>$${pa.toFixed(2)}</b> (${Math.abs(pa-1000)<.005 ? 'Par' : pa < 1000 ? 'Discount' : 'Premium'}). Price falls with yield. Positive convexity means the slope becomes less negative.`;
    }

    // 2 & 3. Yield Curve & Inversion Demo
    const YCS = {
      normal:    { y: [4.0, 4.15, 4.35, 4.55, 4.75, 5.05], msg: 'Normal upward slope (2s10s +60 bp). Growth, inflation and term premium can all affect the slope.' },
      flat:      { y: [4.80, 4.82, 4.80, 4.79, 4.82, 4.88], msg: 'Flat curve (2s10s 0 bp). A pause is one possible explanation.' },
      inverted:  { y: [5.40, 5.05, 4.65, 4.45, 4.35, 4.50], msg: 'INVERTED (2s10s −70 bp; 10Y−3M −105 bp). Check lending conditions and policy expectations.' },
      bearsteep: { y: [4.30, 4.55, 4.85, 5.10, 5.30, 5.65], msg: 'Versus the normal example, 10Y rises 55 bp and 2Y rises 40 bp. Supply pressure is one possible explanation.' },
      bullsteep: { y: [3.95, 3.60, 3.75, 3.92, 4.10, 4.48], msg: 'Versus the inverted example, 2Y falls 145 bp and 10Y falls 25 bp. Markets may anticipate rate cuts.' }
    };
    function drawYC() {
      const cv = document.getElementById('cvYC'); if (!cv || cv.offsetParent === null) return;
      const { ctx, w, h } = prepCanvas(cv, 210);
      const lbls = ['3M', '2Y', '5Y', '7Y', '10Y', '30Y'], d = YCS[ycMode];
      const pad = { l: 42, r: 18, t: 18, b: 26 };
      const X = i => pad.l + (i / (lbls.length - 1)) * (w - pad.l - pad.r);
      const Y = v => pad.t + (1 - (v - 3.2) / 2.8) * (h - pad.t - pad.b);
      ctx.strokeStyle = css('--border'); ctx.fillStyle = css('--muted'); ctx.font = '11.5px sans-serif';
      [3.5, 4.0, 4.5, 5.0, 5.5].forEach(v => { ctx.beginPath(); ctx.moveTo(pad.l, Y(v)); ctx.lineTo(w - pad.r, Y(v)); ctx.stroke(); ctx.textAlign = 'right'; ctx.fillText(v.toFixed(1) + '%', pad.l - 5, Y(v) + 4); });
      lbls.forEach((l, i) => { ctx.textAlign = 'center'; ctx.fillText(l, X(i), h - 8); });
      const col = ycMode === 'inverted' || ycMode === 'bullsteep' ? css('--danger') : ycMode === 'bearsteep' ? css('--warning') : css('--success');
      ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.beginPath();
      d.y.forEach((v, i) => i ? ctx.lineTo(X(i), Y(v)) : ctx.moveTo(X(i), Y(v))); ctx.stroke();
      d.y.forEach((v, i) => { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(X(i), Y(v), 4, 0, Math.PI * 2); ctx.fill(); });
      document.getElementById('lb2out').innerHTML = d.msg;
    }

    // 4. Options Greeks across Spot
    function drawGreeks() {
      const gName = document.getElementById('lb4g').value, dte = +document.getElementById('lb4d').value, iv = +document.getElementById('lb4iv').value;
      document.getElementById('lb4d-v').textContent = dte; document.getElementById('lb4iv-v').textContent = iv;
      const cv = document.getElementById('cvGreeks'); if (!cv || cv.offsetParent === null) return;
      const { ctx, w, h } = prepCanvas(cv, 210);
      const ss = Array.from({ length: 41 }, (_, i) => 80 + i);
      const vals = ss.map(S => blackScholes(S, 100, dte / 365, 0.04, iv / 100, 'call')[gName]);
      const lo = Math.min(...vals), hi = Math.max(...vals), span = hi - lo || 1;
      const pad = { l: 50, r: 16, t: 16, b: 26 };
      const X = i => pad.l + (i / (ss.length - 1)) * (w - pad.l - pad.r);
      const Y = v => pad.t + (1 - (v - lo) / span) * (h - pad.t - pad.b);
      ctx.strokeStyle = css('--border'); ctx.fillStyle = css('--muted'); ctx.font = '11px sans-serif';
      [0, 10, 20, 30, 40].forEach(i => { ctx.textAlign = 'center'; ctx.fillText(ss[i], X(i), h - 8); });
      ctx.textAlign = 'right'; ctx.fillText(hi.toFixed(3), pad.l - 4, pad.t + 8); ctx.fillText(lo.toFixed(3), pad.l - 4, h - pad.b);
      ctx.strokeStyle = css('--primary'); ctx.lineWidth = 2.6; ctx.beginPath();
      vals.forEach((v, i) => i ? ctx.lineTo(X(i), Y(v)) : ctx.moveTo(X(i), Y(v))); ctx.stroke();
    }

    // 5. IV Surface Heatmap
    function drawIVSurface() {
      const base = +document.getElementById('lb5b').value, skew = +document.getElementById('lb5s').value;
      document.getElementById('lb5b-v').textContent = base; document.getElementById('lb5s-v').textContent = skew.toFixed(1);
      const money = [90, 95, 100, 105, 110], dtes = ['7D', '30D', '60D', '90D', '180D'], mult = [1.14, 1.0, 0.96, 0.94, 0.92];
      let html = '<table class="p3-heatmap"><thead><tr><th>DTE \\ %K</th>' + money.map(m => `<th>${m}%</th>`).join('') + '</tr></thead><tbody>';
      dtes.forEach((dt, r) => {
        html += `<tr><th>${dt}</th>` + money.map(m => {
          const offset = (100 - m) * 0.45 * skew * (r === 0 ? 1.25 : 1);
          const smile = Math.pow((m - 100) / 10, 2) * 1.4;
          const iv = Math.max(8, base * mult[r] + offset + smile);
          const alpha = Math.min(0.65, Math.max(0.08, (iv - 10) / 38));
          const col = iv > base + 4 ? `rgba(251,113,133,${alpha})` : `rgba(56,189,248,${alpha})`;
          return `<td style="background:${col};font-weight:600;">${iv.toFixed(1)}%</td>`;
        }).join('') + '</tr>';
      });
      document.getElementById('lb5grid').innerHTML = html + '</tbody></table>';
    }

    // 6. GEX Distribution
    const gexData = [{ s: 21100, g: -120 }, { s: 21200, g: -420 }, { s: 21300, g: -240 }, { s: 21400, g: -40 }, { s: 21500, g: 180 }, { s: 21600, g: 260 }, { s: 21700, g: 310 }, { s: 21800, g: 480 }, { s: 21900, g: 160 }];
    function drawLabGex() {
      const spot = +document.getElementById('lb6s').value; document.getElementById('lb6s-v').textContent = spot;
      const cv = document.getElementById('cvGex'); if (!cv || cv.offsetParent === null) return;
      const { ctx, w, h } = prepCanvas(cv, 210);
      const pad = { l: 48, r: 16, t: 18, b: 14 }, pw = w - pad.l - pad.r, ph = h - pad.t - pad.b, zx = pad.l + pw / 2, rh = ph / gexData.length;
      ctx.strokeStyle = css('--border'); ctx.beginPath(); ctx.moveTo(zx, pad.t); ctx.lineTo(zx, h - pad.b); ctx.stroke();
      ctx.font = '11px sans-serif';
      gexData.forEach((d, i) => {
        const y = pad.t + (gexData.length - 1 - i) * rh, bw = (Math.abs(d.g) / 500) * (pw / 2 - 6);
        ctx.fillStyle = d.g >= 0 ? css('--success') : css('--danger');
        ctx.fillRect(d.g >= 0 ? zx : zx - bw, y + 3, bw, rh - 6);
        ctx.fillStyle = css('--muted'); ctx.textAlign = 'right'; ctx.fillText(d.s, pad.l - 5, y + rh / 2 + 4);
      });
      const sy = pad.t + ph * (1 - (spot - 21050) / 900);
      ctx.strokeStyle = css('--primary'); ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(pad.l, sy); ctx.lineTo(w - pad.r, sy); ctx.stroke();
      document.getElementById('lb6out').textContent = Learning.strikeNote(gexData, spot);
    }

    // 7. Vol Smile & Skew
    const smiles = {
      smirk: { y: [26.5, 22.8, 19.6, 17.5, 16.4, 16.2, 16.8], msg: 'Equity Index Smirk: OTM puts trade at higher IV due to institutional crash protection.' },
      smile: { y: [21.0, 18.2, 16.5, 16.0, 16.6, 18.3, 21.2], msg: 'Symmetric Smile: Common in FX pairs where sharp moves occur in either direction.' },
      steep: { y: [38.0, 31.0, 25.0, 21.0, 19.0, 18.2, 18.0], msg: 'Crash Panic Skew: Extreme downside put demand during macro shocks or sell-offs.' }
    };
    function drawSmile() {
      const cv = document.getElementById('cvSmile'); if (!cv || cv.offsetParent === null) return;
      const { ctx, w, h } = prepCanvas(cv, 200);
      const ks = ['85%', '90%', '95%', '100%', '105%', '110%', '115%'], d = smiles[skMode];
      const pad = { l: 42, r: 14, t: 16, b: 26 }, lo = 14, hi = 40;
      const X = i => pad.l + (i / (ks.length - 1)) * (w - pad.l - pad.r);
      const Y = v => pad.t + (1 - (v - lo) / (hi - lo)) * (h - pad.t - pad.b);
      ctx.strokeStyle = css('--border'); ctx.fillStyle = css('--muted'); ctx.font = '11px sans-serif';
      [15, 25, 35].forEach(v => { ctx.beginPath(); ctx.moveTo(pad.l, Y(v)); ctx.lineTo(w - pad.r, Y(v)); ctx.stroke(); ctx.textAlign = 'right'; ctx.fillText(v + '%', pad.l - 5, Y(v) + 4); });
      ks.forEach((k, i) => { ctx.textAlign = 'center'; ctx.fillText(k, X(i), h - 8); });
      ctx.strokeStyle = css('--warning'); ctx.lineWidth = 2.8; ctx.beginPath();
      d.y.forEach((v, i) => i ? ctx.lineTo(X(i), Y(v)) : ctx.moveTo(X(i), Y(v))); ctx.stroke();
      document.getElementById('lb7out').textContent = d.msg;
    }

    // 8. Volume Profile
    const vps = {
      d: { b: [6,12,22,42,70,92,100,88,65,38,18,10,5], poc: 6, val: 3, vah: 9, msg: 'Balanced D-Shape: market accepts fair value around POC. Test whether price returns or accepts beyond value.' },
      p: { b: [5,7,9,10,15,26,54,84,100,88,60,28,10], poc: 8, val: 6, vah: 10, msg: 'P-Shape: short covering leaves thin single-print stem below higher balance.' },
      b: { b: [10,28,60,92,100,80,46,20,11,8,7,5,4], poc: 4, val: 2, vah: 6, msg: 'b-Shape: long liquidation leaves thin stem above lower balance.' },
      dd: { b: [18,56,88,70,30,10,9,12,35,82,100,72,22], poc: 10, val: 8, vah: 12, msg: 'Double Distribution: two balance bells linked by thin LVN bridge (trend day).' }
    };
    // Use the course convention. Expand one adjacent row at a time and take both on ties.
    Object.values(vps).forEach(d=>{
      d.poc=d.b.indexOf(Math.max(...d.b));
      d.val=d.vah=d.poc;
      const total=d.b.reduce((a,b)=>a+b,0);
      let sum=d.b[d.poc];
      while(sum<0.70*total){
        const lo=d.b[d.val-1]??-1, hi=d.b[d.vah+1]??-1;
        if(lo>=hi) sum+=d.b[--d.val];
        if(hi>=lo) sum+=d.b[++d.vah];
      }
      d.msg+=' Value area covers '+(100*sum/total).toFixed(1)+'% after including whole rows (target 70%).';
    });
    function drawVP() {
      const cv = document.getElementById('cvVP'); if (!cv || cv.offsetParent === null) return;
      const { ctx, w, h } = prepCanvas(cv, 210);
      const d = vps[vpMode], pad = { l: 14, r: 80, t: 14, b: 14 }, pw = w - pad.l - pad.r, rh = (h - pad.t - pad.b) / d.b.length;
      d.b.forEach((v, i) => {
        const y = pad.t + (d.b.length - 1 - i) * rh, inVA = i >= d.val && i <= d.vah;
        ctx.fillStyle = i === d.poc ? css('--warning') : inVA ? css('--primary') : css('--muted');
        ctx.globalAlpha = i === d.poc ? 1 : inVA ? 0.8 : 0.35;
        ctx.fillRect(pad.l, y + 2, (v / 100) * pw, rh - 4);
      });
      ctx.globalAlpha = 1; ctx.font = '11px sans-serif';
      [[d.vah, 'VAH', '--primary'], [d.poc, 'POC', '--warning'], [d.val, 'VAL', '--primary']].forEach(([idx, lbl, col]) => {
        const y = pad.t + (d.b.length - 1 - idx) * rh + rh / 2;
        ctx.strokeStyle = css(col); ctx.setLineDash([4, 3]); ctx.beginPath(); ctx.moveTo(pad.l, y); ctx.lineTo(w - pad.r + 4, y); ctx.stroke();
        ctx.setLineDash([]); ctx.fillStyle = css(col); ctx.textAlign = 'left'; ctx.fillText(lbl, w - pad.r + 8, y + 4);
      });
      document.getElementById('lb8out').textContent = d.msg;
    }

    // 9. TPO Builder
    function drawTPO() {
      const n = +document.getElementById('lb9p').value; document.getElementById('lb9p-v').textContent = n;
      const p = [[2,5],[3,6],[4,6],[3,5],[4,6],[5,7],[6,9],[8,10],[8,11],[9,11],[9,11],[8,10],[9,10]];
      const cnt = {};
      for (let i = 0; i < n; i++) for (let k = p[i][0]; k <= p[i][1]; k++) cnt[k] = (cnt[k] || 0) + 1;
      const poc = +Object.keys(cnt).reduce((a, b) => cnt[b] > cnt[a] ? b : a);
      const rows = Array.from({ length: 10 }, (_, i) => 11 - i).map(k => {
        const str = p.slice(0, n).map((x, j) => k >= x[0] && k <= x[1] ? 'ABCDEFGHIJKLM'[j] : '').join('');
        return `<div style="display:flex;gap:12px;${k === poc ? 'color:var(--warning);font-weight:700;' : ''}"><span style="width:52px;">${21000 + k * 10}</span><span style="letter-spacing:2px;">${str}</span></div>`;
      }).join('');
      document.getElementById('lb9tpo').innerHTML = rows;
      document.getElementById('lb9out').innerHTML = `Developing TPO POC: <b>${21000 + poc * 10}</b> (price level visited across most 30-min periods).`;
    }

    // 10. CVD Visualisation
    const cvds = {
      confirm: { p: [100,104,102,107,105,112,110,116,121], d: [0,180,90,340,290,560,510,790,980], msg: 'Healthy Confirmation: both price and aggressive CVD trend upward together.' },
      bullAbs: { p: [110,106,108,102,99,98,103,109,114], d: [0,-200,-120,-350,-280,-120,90,310,520], msg: 'Bullish Absorption: price ticks slightly lower, yet CVD refuses to make a new low and turns up!' },
      bearExh: { p: [100,105,103,109,113,115,111,106,101], d: [0,260,200,390,310,210,40,-180,-420], msg: 'Bearish Exhaustion: price squeezes higher while aggressive CVD falls off — check for weaker participation.' }
    };
    function drawCVD() {
      const cv = document.getElementById('cvCVD'); if (!cv || cv.offsetParent === null) return;
      const { ctx, w, h } = prepCanvas(cv, 210);
      const d = cvds[cvdMode], pad = { l: 42, r: 16, t: 14, b: 14 }, n = d.p.length;
      const X = i => pad.l + (i / (n - 1)) * (w - pad.l - pad.r);
      const plot = (arr, y0, y1, col) => {
        const lo = Math.min(...arr), hi = Math.max(...arr), sp = hi - lo || 1;
        ctx.strokeStyle = col; ctx.lineWidth = 2.6; ctx.beginPath();
        arr.forEach((v, i) => { const y = y1 - ((v - lo) / sp) * (y1 - y0); i ? ctx.lineTo(X(i), y) : ctx.moveTo(X(i), y); }); ctx.stroke();
      };
      plot(d.p, 16, 94, css('--success'));
      ctx.strokeStyle = css('--border'); ctx.beginPath(); ctx.moveTo(pad.l, 108); ctx.lineTo(w - pad.r, 108); ctx.stroke();
      plot(d.d, 120, 194, css('--primary'));
      ctx.fillStyle = css('--muted'); ctx.font = '11px sans-serif'; ctx.fillText('Price', 6, 30); ctx.fillText('CVD', 6, 136);
      document.getElementById('lb10out').textContent = d.msg+' CVD starts at zero on the first bar. Compare identical resets.';
    }

    // 11. Footprint Chart Sim
    function drawFP() {
      const ratio = +document.getElementById('lb11r').value; document.getElementById('lb11r-v').textContent = ratio.toFixed(1);
      const rows = [[21501.00, 12, 65], [21500.75, 18, 124], [21500.50, 22, 110], [21500.25, 30, 96], [21500.00, 88, 25], [21499.75, 62, 14]];
      let delta = 0;
      const body = rows.map((r, i) => {
        delta += r[2] - r[1];
        const below = rows[i + 1], above = rows[i - 1];
        const buyImb = below && below[1]>0 && r[2] >= ratio * below[1];
        const sellImb = above && above[2]>0 && r[1] >= ratio * above[2];
        return `<tr><td>${r[0].toFixed(2)}</td><td class="${sellImb ? 'p3-fp-sell' : ''}">${r[1]}</td><td class="${buyImb ? 'p3-fp-buy' : ''}">${r[2]}</td></tr>`;
      }).join('');
      document.getElementById('lb11fp').innerHTML = `<table class="p3-fp-table"><thead><tr><th>Price</th><th>Bid Vol</th><th>Ask Vol</th></tr></thead><tbody>${body}</tbody></table>`;
      document.getElementById('lb11out').innerHTML = `Bar Delta: <b>${delta >= 0 ? '+' : ''}${delta}</b>. Highlighted cells flag diagonal Bid×Ask imbalances ≥ <b>${ratio.toFixed(1)}×</b>.`;
    }

    // 12. DOM Walk
    function drawDOM() {
      const q = +document.getElementById('lb12q').value; document.getElementById('lb12q-v').textContent = q;
      const book = [[21501.25, 10], [21501.00, 8], [21500.75, 6], [21500.50, 4], [21500.25, 4]];
      let left = q, cost = 0;
      const rows = [...book].reverse().map(([px, sz]) => {
        const fill = Math.max(0, Math.min(sz, left)); left -= fill; cost += fill * px;
        return { px, sz, fill };
      }).reverse();
      const got = q - Math.max(0, left), avg = got ? cost / got : 0;
      document.getElementById('lb12dom').innerHTML = rows.map(r => `
        <div class="p3-dom-bar" style="margin:3px 0;border:1px solid var(--border);justify-content:space-between;padding:0 10px;">
          <div class="p3-dom-fill" style="right:0;width:${(r.sz / 12) * 100}%;background:var(--danger);"></div>
          <span style="position:relative;">${r.px.toFixed(2)}</span>
          <span style="position:relative;">Size ${r.sz} ${r.fill ? `· <b>Filled ${r.fill}</b>` : ''}</span>
        </div>`).join('');
      document.getElementById('lb12out').innerHTML = `Avg fill: <b>${avg.toFixed(3)}</b> · Slippage: <b>${(avg - 21500.25).toFixed(3)} pts</b>${left > 0 ? ` · ${left} unfilled` : ''}.`;
    }

    // 13. Market Breadth
    function drawBreadth() {
      const adv = +document.getElementById('lb13a').value, upv = +document.getElementById('lb13u').value;
      document.getElementById('lb13a-v').textContent = adv; document.getElementById('lb13u-v').textContent = upv;
      const dec = 100 - adv, dnv = 100 - upv, trin = (adv / dec) / (upv / dnv);
      const cv = document.getElementById('cvBreadth'); if (!cv || cv.offsetParent === null) return;
      const { ctx, w, h } = prepCanvas(cv, 150);
      const bar = (y, pct, lbl, col) => {
        ctx.fillStyle = css('--muted'); ctx.font = '12px sans-serif'; ctx.fillText(lbl, 12, y - 6);
        ctx.fillStyle = col; ctx.fillRect(12, y, ((w - 24) * pct) / 100, 26);
        ctx.fillStyle = css('--danger'); ctx.fillRect(12 + ((w - 24) * pct) / 100, y, ((w - 24) * (100 - pct)) / 100, 26);
      };
      bar(34, adv, `Advancers ${adv}% vs Decliners ${dec}%`, css('--success'));
      bar(96, upv, `Up Volume ${upv}% vs Down Volume ${dnv}%`, css('--primary'));
      document.getElementById('lb13out').innerHTML = `TRIN (Arms Index): <b>${trin.toFixed(2)}</b> — ${trin < 0.85 ? 'Strong bullish volume participation.' : trin > 1.2 ? 'Heavy selling volume breadth.' : 'Balanced / neutral internal efficiency.'}`;
    }

    // 14. Monte Carlo Equity Path Chart
    function drawMC() {
      const wr = +document.getElementById('lb14w').value, aw = +document.getElementById('lb14aw').value, al = +document.getElementById('lb14al').value, n = +document.getElementById('lb14n').value;
      document.getElementById('lb14w-v').textContent = wr; document.getElementById('lb14aw-v').textContent = aw.toFixed(1);
      document.getElementById('lb14al-v').textContent = al.toFixed(1); document.getElementById('lb14n-v').textContent = n;
      const cv = document.getElementById('cvMC'); if (!cv || cv.offsetParent === null) return;
      const { ctx, w, h } = prepCanvas(cv, 240);
      const rng = makeRng(mcSeed), p = wr / 100, paths = [], ends = [], dds = [];
      for (let k = 0; k < 500; k++) {
        let eq = 0, pk = 0, md = 0; const arr = [0];
        for (let i = 0; i < n; i++) { eq += rng() < p ? aw : -al; if (eq > pk) pk = eq; if (pk - eq > md) md = pk - eq; arr.push(eq); }
        ends.push(eq); dds.push(md); if (k < 25) paths.push(arr);
      }
      ends.sort((a, b) => a - b); dds.sort((a, b) => a - b);
      const lo = Math.min(...paths.flat()), hi = Math.max(...paths.flat()), sp = hi - lo || 1, pad = { l: 44, r: 16, t: 16, b: 24 };
      const X = i => pad.l + (i / n) * (w - pad.l - pad.r);
      const Y = v => pad.t + (1 - (v - lo) / sp) * (h - pad.t - pad.b);
      ctx.strokeStyle = css('--border'); ctx.beginPath(); ctx.moveTo(pad.l, Y(0)); ctx.lineTo(w - pad.r, Y(0)); ctx.stroke();
      paths.forEach((arr, idx) => {
        ctx.strokeStyle = idx < 5 ? css('--primary') : css('--muted'); ctx.globalAlpha = idx < 5 ? 0.85 : 0.28; ctx.lineWidth = idx < 5 ? 1.8 : 1;
        ctx.beginPath(); arr.forEach((v, i) => i ? ctx.lineTo(X(i), Y(v)) : ctx.moveTo(X(i), Y(v))); ctx.stroke();
      });
      ctx.globalAlpha = 1; ctx.fillStyle = css('--muted'); ctx.font = '11px sans-serif'; ctx.textAlign = 'right';
      ctx.fillText(hi.toFixed(0) + 'R', pad.l - 5, pad.t + 8); ctx.fillText(lo.toFixed(0) + 'R', pad.l - 5, h - pad.b);
      const q = (a, f) => a[Math.floor(f * (a.length - 1))];
      document.getElementById('lb14out').innerHTML = `500 simulated paths · Median: <b>${q(ends, 0.5).toFixed(1)}R</b> · 5th %ile: <b>${q(ends, 0.05).toFixed(1)}R</b> · 95th %ile: <b>${q(ends, 0.95).toFixed(1)}R</b> · 95th %ile Max DD: <b>${q(dds, 0.95).toFixed(1)}R</b>. Showing 25 sample equity paths. Independent trades, constant win probability and fixed outcomes. No fees or changing regimes.`;
    }

    // Wire events
    const redrawLab = () => { drawBond(); drawYC(); drawGreeks(); drawIVSurface(); drawLabGex(); drawSmile(); drawVP(); drawTPO(); drawCVD(); drawFP(); drawDOM(); drawBreadth(); drawMC(); };
    window.P3_REDRAW_LAB = redrawLab;

    ['lb1c','lb1n','lb1y'].forEach(id => document.getElementById(id).oninput = drawBond);
    ['lb4g','lb4d','lb4iv'].forEach(id => document.getElementById(id).oninput = drawGreeks);
    ['lb5b','lb5s'].forEach(id => document.getElementById(id).oninput = drawIVSurface);
    document.getElementById('lb6s').oninput = drawLabGex;
    document.getElementById('lb9p').oninput = drawTPO;
    document.getElementById('lb11r').oninput = drawFP;
    document.getElementById('lb12q').oninput = drawDOM;
    ['lb13a','lb13u'].forEach(id => document.getElementById(id).oninput = drawBreadth);
    ['lb14w','lb14aw','lb14al','lb14n'].forEach(id => document.getElementById(id).oninput = drawMC);
    document.getElementById('lb14run').onclick = () => { mcSeed = Math.floor(Math.random() * 100000) + 1; drawMC(); };

    host.addEventListener('click', e => {
      const b = e.target.closest('.p3-tab'); if (!b) return;
      if (b.dataset.yc) { ycMode = b.dataset.yc; b.parentElement.querySelectorAll('.p3-tab').forEach(x => x.setAttribute('aria-pressed', x === b)); drawYC(); }
      if (b.dataset.sk) { skMode = b.dataset.sk; b.parentElement.querySelectorAll('.p3-tab').forEach(x => x.setAttribute('aria-pressed', x === b)); drawSmile(); }
      if (b.dataset.vp) { vpMode = b.dataset.vp; b.parentElement.querySelectorAll('.p3-tab').forEach(x => x.setAttribute('aria-pressed', x === b)); drawVP(); }
      if (b.dataset.cvd) { cvdMode = b.dataset.cvd; b.parentElement.querySelectorAll('.p3-tab').forEach(x => x.setAttribute('aria-pressed', x === b)); drawCVD(); }
    });

    window.addEventListener('resize', redrawLab);
    document.addEventListener('nq:page', e => { if (e.detail === 'visuallab') setTimeout(redrawLab, 30); });
    document.querySelectorAll('[data-set-theme]').forEach(btn => btn.addEventListener('click', () => setTimeout(redrawLab, 50)));
    redrawLab();
  }

  buildLab();
})();
