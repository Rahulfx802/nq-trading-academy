(function () {
  'use strict';
  const M = ReplayMath;
  const prefKey = 'skew.replay.settings.v2';
  const pref = {
    zone: 'America/New_York',
    theme: 'Midnight',
    bg: '#0b1220',
    grid: true,
    vol: true,
    vwap: true,
    ema: false,
    fast: false,
    sma: false,
    bb: false,
    or: false,
    period: 21,
    style: 'Candles',
    profile: 'off',
    row: 0,
    bracket: 30,
    shade: true,
    range: 'cash',
    speed: 1,
    interval: 5,
  };
  try {
    Object.assign(pref, JSON.parse(localStorage.getItem(prefKey) || '{}'));
  } catch {}
  let preferredInterval = false;
  const save = () => {
    try {
      localStorage.setItem(prefKey, JSON.stringify(pref));
    } catch {}
  };
  const text = (v) => String(v).replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
  const options = (items, value) =>
    items.map((i) => `<option ${String(i) === String(value) ? 'selected' : ''}>${text(i)}</option>`).join('');
  const themes = {
    Midnight: '#0b1220',
    Graphite: '#17191e',
    Black: '#000000',
    Paper: '#f7f9fc',
    Sand: '#f6efdf',
  };
  const button = (k, v, hint = k) =>
    `<button type="button" data-act="${k}" title="${hint}" aria-label="${hint}">${v}</button>`;
  const label = (id, title, html) => `<label>${title}${html}</label>`;
  const select = (id, arr, val, name) =>
    `<select id="nq-${id}" aria-label="${name || id}">${options(arr, val)}</select>`;
  const price = (p) => p.toFixed(2);
  const fmtTime = (m) => (m % 60 ? m + 'm' : m / 60 + 'h');
  const check = (k, title) =>
    `<label><input type="checkbox" data-ind="${k}" ${pref[k] ? 'checked' : ''}>${title}</label>`;
  const icon = (path) =>
    `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${path}"/></svg>`;
  const arrows = icon('M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5');
  const zones = [
    ...new Set([
      'America/New_York',
      'UTC',
      'Asia/Kolkata',
      'Asia/Dubai',
      'Europe/London',
      'America/Chicago',
      'Asia/Tokyo',
      Intl.DateTimeFormat().resolvedOptions().timeZone,
      ...(Intl.supportedValuesOf?.('timeZone') || []),
    ]),
  ];
  const rangeOptions = () =>
    Object.entries(M.ranges)
      .map(([v, r]) => `<option value="${v}" ${pref.range === v ? 'selected' : ''}>${r[2]}</option>`)
      .join('');
  function html(a) {
    const dates = a.dates,
      day = a.day;
    const months = [...new Set(dates.map((d) => d.slice(0, 7)))].reverse();
    const last = dates.at(-1);
    const stale = Date.now() - Date.parse(last) > 5 * 86400000;
    const state =
      a.minutes?.state === 'access'
        ? 'Check Massive access · archive through'
        : a.minutes?.dates?.[last] && !stale
          ? 'Archive through'
          : a.recent?.ok === false
            ? 'Refresh failed · saved sessions available'
            : !a.recent
              ? 'Recent archive unavailable'
              : stale
                ? 'Source delayed'
                : 'Archive through';
    return `<section class="nqr" id="nq-desk">
   <div class="nqr-head"><div><strong>NQ</strong><span>E-mini Nasdaq-100</span><small id="nq-native">${a.ticker ? text(a.ticker) + ' · Massive 1m' : a.base + 'm source'}</small></div>
   <span class="nqr-fresh">${state} ${last}</span>
   ${button('settings', icon('M4 7h5m5 0h6M4 17h9m5 0h2M9 5h5v4H9zM13 15h5v4h-5z'), 'Chart appearance')}
   ${button('full', arrows, 'Toggle fullscreen')}</div>
   <div class="nqr-controls nqr-date">${select('month', months, day.slice(0, 7), 'Trading month')}${select(
     'day',
     dates.filter((d) => d.startsWith(day.slice(0, 7))),
     day,
     'New York trading date',
   )}
   ${button('latest', 'Latest', 'Load latest complete trading day')}${a.base === 5 ? button('minute', '1m archive', 'Open the latest one-minute session') : ''}${button('random', 'Shuffle', 'Random trading day')}
   <select aria-label="Trading hours" id="nq-range">${rangeOptions()}</select>
   ${select('zone', zones, pref.zone, 'Display time zone')}
   <input id="nq-time" aria-label="Jump to local time" type="time" step="60">${button('jump', 'Go', 'Jump to selected time')}</div>
   <div class="nqr-controls nqr-tools"><span id="nq-quick"></span><select id="nq-interval" aria-label="Candle interval"></select>
   ${select('style', ['Candles', 'Bars', 'Line'], pref.style, 'Chart type')}
   ${button('indicators', 'ƒx &nbsp; Indicators', 'Toggle indicators')}
   ${button('volume', 'Volume profile', 'Estimated volume profile')}
   ${button('tpo', 'TPO', 'Market profile')}
   ${button('draw', icon('M4 20l4-1L20 7l-3-3L5 16zM15 6l3 3') + ' Draw', 'Drawing tools')}
   ${button('coach', 'Guide me', 'Read a candle step by step')}</div>
   <div class="nqr-panel" id="nq-draw" hidden>
   ${button('level', 'Horizontal level', 'Draw horizontal level')}${button('trend', 'Trend line', 'Draw trend line')}${button('measure', 'Measure', 'Measure points, ticks and time')}${button('undo', 'Undo', 'Remove last drawing')}${button('clear', 'Clear', 'Clear drawings')}
   <span>Drawings stay in this replay.</span></div>
   <div class="nqr-panel" id="nq-settings" hidden>
   ${Object.keys(themes)
     .map(
       (k) => `<button type="button" data-theme="${k}"><i style="background:${themes[k]}"></i>${k}</button>`,
     )
     .join('')}
   <label>Background <input id="nq-color" type="color" value="${text(pref.bg)}"></label>${check('grid', 'Grid')}${check('shade', 'Session shading')}
   </div>
   <div class="nqr-panel" id="nq-indicators" hidden>
   ${check('vol', 'Volume')}${check('vwap', 'Session VWAP')}${check('fast', 'EMA 9')}${check('ema', 'EMA')}${check('sma', 'SMA')}${check('bb', 'Bollinger ±2σ')}${check('or', 'Opening 30m high / low')}
   <label>MA / bands length<input id="nq-period" type="number" min="2" max="500" value="${pref.period}"></label>
   ${label('row', 'Profile points', select('row', ['Auto', 0.25, 0.5, 1, 2, 4, 5, 10, 20], pref.row || 'Auto'))}
   ${label('bracket', 'TPO minutes', select('bracket', [5, 10, 15, 30, 60], pref.bracket))}
   </div>
   <div id="nq-custom" class="nqr-panel" hidden><label>Minutes<input type="number" id="nq-minutes" min="${a.base}" max="1380" step="${a.base}" value="${a.base * 2}"></label>${button('apply', 'Apply', 'Apply custom timeframe')}</div>
   <div id="nq-feedback" role="status"></div>
   <div id="nq-quotes"></div>
   <div id="nq-plot" tabindex="0" aria-label="NQ chart. Drag to pan, scroll or pinch to zoom. Left and right inspect bars. Space toggles replay."><div id="nq-canvas"></div><div id="nq-zoom">${button('minus', '−', 'Zoom out')}${button('plus', '+', 'Zoom in')}${button('fit', 'Fit', 'Fit revealed bars')}${button('follow', icon('M4 12h14m-6-6 6 6-6 6m8-13v14'), 'Return to current bar')}</div></div>
   <div id="nq-lines"></div>
   <div class="nqr-controls nqr-play">
   ${button('reset', icon('M4 11a8 8 0 1 1 2 6M4 4v7h7'), 'Restart at first bar')}${button('back', icon('M19 5L7 12l12 7zM5 5v14'), 'Previous bar')}
   ${button('play', icon('M6 4l13 8-13 8z'), 'Play or pause')}${button('next', icon('M5 5l12 7-12 7zM19 5v14'), 'Next bar')}${button('skip', '+5', 'Skip five bars')}
   ${select('speed', ['0.5×', '1×', '2×', '4×', '8×'], pref.speed + '×', 'Playback speed')}
   <input type="range" id="nq-scrub" min="1" aria-label="Replay position"><output id="nq-position"></output></div>
   <div id="nq-coach" hidden><div class="nqr-controls">${button('candle', '1 · Candle')}${button('activity', '2 · Volume')}${button('check', '3 · Check')}${button('last', 'Latest bar')}</div><p></p></div>
   </section>`;
  }
  function build(a, rows, at) {
    if (!M.ranges[pref.range] || (!rows.some((b) => b.m < 0) && M.ranges[pref.range][0] < 0))
      pref.range = 'cash';
    const [start, end] = M.ranges[pref.range];
    const source = rows.filter((b) => b.m >= start && b.m < end);
    if (!source.length) {
      pref.range = 'cash';
      return build(a, rows, at);
    }
    const interval =
      a.ticker && !preferredInterval
        ? 1
        : pref.interval % a.base || pref.interval < a.base
          ? a.base
          : Math.min(pref.interval, end - start);
    const bars = M.aggregate(source, start, interval);
    const pos = at ?? (start < 0 && end > 0 ? 90 : Math.min(start + 180, end - a.base));
    let cursor = bars.findLastIndex((b) => b.end <= pos) + 1;
    cursor = Math.max(1, cursor);
    a.interval = interval;
    return { bars, cursor, source, start, end, rows, kind: `Historical NQ · ${interval}m`, historical: true };
  }
  function mount(a, clip, api) {
    const $ = (id) => document.getElementById('nq-' + id);
    const desk = $('desk'),
      canvas = $('canvas'),
      plot = $('plot'),
      L = LightweightCharts;
    let chart,
      main,
      vol,
      lines = {},
      levels = [],
      frame,
      timer,
      shown = [],
      used = [],
      studies,
      profile,
      selected = -1,
      pinned = false,
      coach = 'candle',
      cursor = api.cursor,
      clock = M.clock(pref.zone);
    const action = (k) => desk.querySelector(`[data-act="${k}"]`);
    const feedback = (s) => ($('feedback').textContent = s);
    const isLight = () => {
      const rgb = pref.bg
        .slice(1)
        .match(/../g)
        .map((s) => parseInt(s, 16));
      return rgb[0] * 0.299 + rgb[1] * 0.587 + rgb[2] * 0.114 > 158;
    };
    const up = () => (isLight() ? '#008475' : '#23c5ab'),
      down = () => (isLight() ? '#cf3954' : '#fb637b');
    function palette() {
      const light = isLight();
      desk.classList.toggle('light', light);
      desk.style.setProperty('--chart', pref.bg);
      return {
        layout: {
          background: { color: pref.bg },
          textColor: light ? '#3a495c' : '#9daec5',
          fontFamily: 'system-ui',
          fontSize: 11,
          attributionLogo: true,
        },
        grid: {
          vertLines: { visible: pref.grid, color: light ? '#17243911' : '#97b8e315' },
          horzLines: { visible: pref.grid, color: light ? '#17243911' : '#97b8e315' },
        },
      };
    }
    function create() {
      chart?.remove();
      canvas.replaceChildren();
      chart = L.createChart(canvas, {
        autoSize: true,
        ...palette(),
        crosshair: { mode: L.CrosshairMode.Normal },
        rightPriceScale: {
          borderVisible: false,
          minimumWidth: 74,
          scaleMargins: { top: 0.09, bottom: pref.vol ? 0.25 : 0.09 },
        },
        timeScale: {
          borderVisible: false,
          timeVisible: true,
          secondsVisible: false,
          rightOffset: 4,
          minBarSpacing: 0.6,
          barSpacing: 10,
          tickMarkFormatter: (t) => clock(t),
        },
        localization: {
          timeFormatter: (t) =>
            new Intl.DateTimeFormat('en-GB', {
              timeZone: pref.zone,
              day: 'numeric',
              month: 'short',
              hour: '2-digit',
              minute: '2-digit',
            }).format(t * 1000),
        },
      });
      main = chart.addSeries(
        { Line: L.LineSeries, Bars: L.BarSeries, Candles: L.CandlestickSeries }[pref.style],
        {
          priceFormat: { type: 'price', precision: 2, minMove: 0.25 },
          upColor: up(),
          downColor: down(),
          wickUpColor: up(),
          wickDownColor: down(),
          borderVisible: false,
          color: '#439ffd',
          lineWidth: 2,
        },
      );
      vol = chart.addSeries(L.HistogramSeries, {
        priceScaleId: 'volume',
        priceFormat: { type: 'volume' },
        lastValueVisible: false,
        priceLineVisible: false,
      });
      vol.priceScale().applyOptions({ scaleMargins: { top: 0.82, bottom: 0.02 } });
      levels = [];
      lines = {};
      for (const [k, color] of Object.entries({
        vwap: '#eb9d36',
        fast: '#299fff',
        ema: '#b289fa',
        sma: '#e667b3',
        upper: '#758ed3',
        lower: '#758ed3',
      })) {
        lines[k] = chart.addSeries(L.LineSeries, {
          color,
          lineWidth: k === 'vwap' ? 2 : 1,
          priceLineVisible: false,
          lastValueVisible: false,
          crosshairMarkerVisible: false,
        });
      }
      const draw = (bottom) => ({
        zOrder: () => (bottom ? 'bottom' : 'top'),
        renderer: () => ({
          draw: (target) =>
            target.useMediaCoordinateSpace(({ context: c, mediaSize: size }) => paint(c, size, bottom)),
        }),
      });
      const views = [draw(true), draw(false)];
      main.attachPrimitive({
        attached(p) {
          updateOverlay = p.requestUpdate;
        },
        paneViews: () => views,
      });
      chart.subscribeCrosshairMove((e) => {
        if (!pinned && $('coach').hidden) inspect(e.time);
      });
      chart.subscribeClick((e) => {
        if (tool !== 'inspect') return;
        if (e.time) {
          pinned = !pinned || shown[selected]?.t !== e.time;
          inspect(e.time);
        }
      });
      render(true);
    }

    let tool = 'inspect',
      firstMark = null,
      updateOverlay = () => {};
    const drawings = (clip.drawings ||= []);
    const drawTools = ['level', 'trend', 'measure'];
    function setTool(mode) {
      tool = mode;
      firstMark = null;
      for (const k of drawTools) action(k).setAttribute('aria-pressed', String(tool === k));
      feedback(
        mode === 'inspect'
          ? ''
          : mode === 'level'
            ? 'Click a price to mark a horizontal level.'
            : 'Click two points on revealed bars.',
      );
      updateOverlay();
    }
    // The chart interprets two fast clicks as a scale reset. Consume the
    // two anchors ourselves when a drawing tool is selected.
    canvas.addEventListener(
      'pointerdown',
      (e) => {
        if (tool === 'inspect' || e.button !== 0) return;
        const rect = canvas.getBoundingClientRect();
        const x = e.clientX - rect.left,
          y = e.clientY - rect.top;
        if (x > chart.timeScale().width() || y > rect.height - chart.timeScale().height()) return;
        e.stopPropagation();
        e.preventDefault();
        mark({ point: { x, y }, time: chart.timeScale().coordinateToTime(x) });
      },
      true,
    );
    function mark(e) {
      if (!e.point || !e.time) return feedback('Choose a point over a revealed bar.');
      const p = main.coordinateToPrice(e.point.y);
      if (p == null) return;
      const point = { t: e.time, p: Math.round(p * 4) / 4 };
      if (tool !== 'level' && !firstMark) {
        firstMark = point;
        feedback('Choose the second point.');
        updateOverlay();
        return;
      }
      drawings.push({ mode: tool, from: firstMark || point, to: point, at: cursor });
      if (drawings.length > 80) drawings.shift();
      setTool('inspect');
    }
    function overlay(c, size) {
      const ts = chart.timeScale();
      const coord = (p) => [ts.timeToCoordinate(p.t), main.priceToCoordinate(p.p)];
      c.save();
      c.font = 'bold 11px system-ui';
      c.textBaseline = 'middle';
      const dot = (x, y) => {
        c.beginPath();
        c.arc(x, y, 3, 0, Math.PI * 2);
        c.fillStyle = '#439cff';
        c.fill();
      };
      for (const item of drawings) {
        if (item.at > cursor) continue;
        let [x, y] = coord(item.from),
          [x2, y2] = coord(item.to);
        if ([x, y, x2, y2].includes(null)) continue;
        c.strokeStyle = '#339cf4';
        c.lineWidth = 1.6;
        let tag = '';
        if (item.mode === 'level') {
          x = 0;
          x2 = size.width;
          tag = price(item.from.p);
          c.setLineDash([5, 3]);
        }
        if (item.mode === 'measure') {
          c.fillStyle = '#4d9cff25';
          c.fillRect(x, y, x2 - x, y2 - y);
          const n = item.to.p - item.from.p;
          tag = `${n > 0 ? '+' : ''}${price(n)} pts · ${Math.round(n * 4)} ticks · ${Math.abs(item.to.t - item.from.t) / 60}m`;
        }
        c.beginPath();
        c.moveTo(x, y);
        c.lineTo(x2, y2);
        c.stroke();
        c.setLineDash([]);
        if (item.mode !== 'level') {
          dot(x, y);
          dot(x2, y2);
        }
        if (tag) {
          const w = c.measureText(tag).width + 12,
            xx = Math.max(2, Math.min(x + 5, size.width - w - 2)),
            yy = Math.max(11, Math.min(size.height - 11, y - 12));
          c.fillStyle = '#1469bc';
          c.fillRect(xx, yy - 10, w, 20);
          c.fillStyle = '#fff';
          c.fillText(tag, xx + 6, yy);
        }
      }
      if (firstMark) dot(...coord(firstMark));
      c.restore();
    }

    function paint(c, size, bottom) {
      const scale = chart.timeScale();
      if (bottom) {
        if (!pref.shade) return;
        const w = scale.options().barSpacing;
        for (const b of shown) {
          const x = scale.timeToCoordinate(b.t);
          if (x == null || x + w < 0 || x - w > size.width) continue;
          c.fillStyle =
            b.m < -390
              ? '#a771f51a'
              : b.m < 0
                ? '#388afa1f'
                : b.m < 30
                  ? '#eaa34715'
                  : b.m >= 330
                    ? '#14c6aa14'
                    : 'transparent';
          c.fillRect(x - w / 2, 0, w, size.height);
        }
        return;
      }
      if (!profile || !profile.peak) {
        overlay(c, size);
        return;
      }
      const { rows, width, poc, h, l, peak } = profile;
      const space = Math.min(size.width * 0.29, 195);
      c.save();
      c.font = '10px ui-monospace,monospace';
      c.textAlign = 'right';
      c.textBaseline = 'middle';
      rows.forEach((r, i) => {
        const y = main.priceToCoordinate(r.price - 0.125),
          top = main.priceToCoordinate(r.price + width - 0.125);
        if (y == null || top == null || y < 0 || top > size.height) return;
        const w = (space * r.count) / peak;
        c.fillStyle = i === poc ? '#ee993bd9' : i >= l && i <= h ? '#378be49e' : '#8594ab69';
        c.fillRect(size.width - w, top, w, Math.max(1, y - top - 1));
        if (pref.profile === 'tpo' && y - top >= 10) {
          const letters = [...r.letters]
            .map((j) => 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz'[j % 52])
            .join('');
          const max = Math.max(2, Math.floor(space / 6.1));
          c.fillStyle = isLight() ? '#101c32' : '#f1f7ff';
          c.fillText(
            letters.length > max ? '…' + letters.slice(1 - max) : letters,
            size.width - 2,
            (y + top) / 2,
          );
        }
      });
      c.restore();
      overlay(c, size);
    }
    function inspect(t) {
      const i = t ? shown.findIndex((b) => b.t === t) : -1;
      selected = i < 0 ? shown.length - 1 : i;
      const b = shown[selected];
      if (!b) return;
      const when = new Intl.DateTimeFormat('en-GB', {
        timeZone: pref.zone,
        month: 'short',
        day: 'numeric',
      }).format(b.t * 1000);
      $('quotes').innerHTML =
        `<b>${when} · ${clock(b.t)}</b>` +
        ['o', 'h', 'l', 'c', 'v']
          .map(
            (k) =>
              `<span>${k.toUpperCase()} <b>${k === 'v' ? b.v.toLocaleString('en-US') : price(b[k])}</b></span>`,
          )
          .join('') +
        `<strong style="color:${b.c >= b.o ? up() : down()}">${b.c >= b.o ? '+' : ''}${price(b.c - b.o)}</strong>`;
      if (!$('coach').hidden) {
        const prev = shown.slice(Math.max(0, selected - 5), selected);
        const avg = prev.reduce((s, r) => s + r.v, 0) / prev.length;
        $('coach').querySelector('p').textContent =
          coach === 'candle'
            ? `At ${clock(b.t)} the bar moved ${Math.round((b.c - b.o) * 4)} ticks from open to close across a ${Math.round((b.h - b.l) * 4)}-tick range. ${b.h > b.l ? 'It closed ' + Math.round((100 * (b.c - b.l)) / (b.h - b.l)) + '% of the way from low to high.' : 'All prices were identical.'}`
            : coach === 'activity'
              ? `${b.v.toLocaleString()} contracts traded. ${avg ? 'That’s ' + (b.v / avg).toFixed(2) + '× the mean of the previous ' + prev.length + ' bars.' : 'Wait for a second bar to compare activity.'} Volume alone cannot identify the aggressor.`
              : `Mark ${price(b.h)} and ${price(b.l)}. What would acceptance outside that range look like? Write your forecast before revealing the next bar.`;
      }
    }

    function fit(all = false) {
      const width = canvas.clientWidth || 900,
        spare = pref.profile === 'off' ? 0.06 : 0.32;
      const n = all ? shown.length : Math.min(shown.length, Math.max(16, Math.floor(width / 12)));
      const count = Math.max(14, n) / (1 - spare);
      chart.timeScale().setVisibleLogicalRange({
        from: shown.length - count * (1 - spare) - 0.6,
        to: shown.length + count * spare - 0.6,
      });
      chart.priceScale('right').applyOptions({ autoScale: true });
    }
    function render(reset = false) {
      const lastRange = chart.timeScale().getVisibleLogicalRange();
      const prior = shown.length;
      shown = clip.bars.slice(0, cursor);
      const end = shown.at(-1).end;
      used = clip.source.filter((b) => b.m < end);
      studies = M.indicators(shown, used, pref.period);
      profile =
        pref.profile === 'off' ? null : M.profile(used, clip.start, pref.profile, pref.row, pref.bracket);
      main.setData(
        shown.map((b) =>
          pref.style === 'Line'
            ? { time: b.t, value: b.c }
            : { time: b.t, open: b.o, high: b.h, low: b.l, close: b.c },
        ),
      );
      vol.setData(
        pref.vol
          ? shown.map((b) => ({ time: b.t, value: b.v, color: (b.c >= b.o ? up() : down()) + '80' }))
          : [],
      );
      chart.priceScale('right').applyOptions({ scaleMargins: { top: 0.09, bottom: pref.vol ? 0.25 : 0.09 } });
      for (const [key, line] of Object.entries(lines))
        line.setData((['upper', 'lower'].includes(key) ? pref.bb : pref[key]) ? studies[key] : []);
      levels.forEach((p) => main.removePriceLine(p));
      levels = [];
      const level = (p, title, color) =>
        levels.push(
          main.createPriceLine({
            price: p,
            color,
            lineWidth: 1,
            lineStyle: 2,
            title,
            axisLabelVisible: false,
          }),
        );
      const legend = [];
      if (pref.vwap && studies.vwap.length)
        legend.push(`<span style="color:#df9938">VWAP ${price(studies.vwap.at(-1).value)}</span>`);
      if (pref.fast) legend.push('EMA 9');
      if (pref.ema) legend.push('EMA ' + pref.period);
      if (pref.sma) legend.push('SMA ' + pref.period);
      if (pref.bb) legend.push('BB ' + pref.period + ' ±2σ');
      if (pref.or) {
        const opening = used.filter((b) => b.m < clip.start + 30);
        if (opening.length) {
          level(Math.max(...opening.map((b) => b.h)), 'ORH', '#30ae91');
          level(Math.min(...opening.map((b) => b.l)), 'ORL', '#d45c8a');
          legend.push('First 30m');
        }
      }
      if (profile) {
        level(profile.control, 'POC', '#e6a148');
        level(profile.vah, 'VAH', '#5195e4');
        level(profile.val, 'VAL', '#5195e4');
        legend.push(
          (pref.profile === 'volume' ? 'Est. volume' : `TPO ${pref.bracket}m`) +
            ' · ' +
            profile.width +
            ' pt rows',
          `POC ${price(profile.control)}`,
          `VAH ${price(profile.vah)}`,
          `VAL ${price(profile.val)}`,
        );
      }
      if (pref.shade) legend.push(clip.start < 0 ? 'Asia · London · US open / close' : 'US open / close');
      const missing = (end - used[0].m) / a.base - used.length;
      if (missing > 0) legend.push(missing + ' missing source bars');
      $('lines').innerHTML = legend.map((s) => `<span>${s}</span>`).join('');
      $('scrub').value = cursor;
      $('position').textContent =
        clock(shown.at(-1).t + (end - shown.at(-1).m) * 60) + ' · ' + cursor + '/' + clip.bars.length;
      if (document.activeElement !== $('time')) $('time').value = clock(M.epoch(a.day) + end * 60);
      for (const k of ['volume', 'tpo']) action(k).setAttribute('aria-pressed', String(pref.profile === k));
      $('quick')
        .querySelectorAll('button')
        .forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.step === a.interval)));
      action('back').disabled = cursor === 1;
      action('next').disabled = action('skip').disabled = cursor === clip.bars.length;
      if (reset || !lastRange) fit();
      else {
        const delta = cursor - prior;
        chart.timeScale().setVisibleLogicalRange({ from: lastRange.from + delta, to: lastRange.to + delta });
      }
      inspect();
      api.update(cursor);
    }
    function pause() {
      clearInterval(timer);
      timer = null;
      action('play').innerHTML = icon('M6 4l13 8-13 8z');
    }
    function seek(n) {
      if (tool !== 'inspect') setTool('inspect');
      feedback('');
      pinned = false;
      cursor = Math.min(clip.bars.length, Math.max(1, n));
      if (cursor === clip.bars.length) pause();
      render();
      if (cursor === clip.bars.length) feedback('Session complete');
    }
    function play() {
      if (timer) return pause();
      if (cursor === clip.bars.length) seek(1);
      action('play').innerHTML = icon('M8 5v14m8-14v14');
      timer = setInterval(() => seek(cursor + 1), 1000 / pref.speed);
    }
    function jump() {
      pause();
      const value = $('time').value.slice(0, 5);
      const origin = M.epoch(a.day);
      let position = null;
      for (let n = clip.start; n <= clip.end; n++) {
        if (clock(origin + n * 60) === value) {
          position = n;
          break;
        }
      }
      if (position == null)
        return feedback(
          `Outside selected hours. Choose ${clock(origin + clip.start * 60)}–${clock(origin + clip.end * 60)} or change trading hours.`,
        );
      const j = clip.bars.findLastIndex((b) => b.end <= position);
      if (j < 0)
        return feedback('No candle has closed by that time. Choose a later time or a smaller candle.');
      seek(j + 1);
      fit();
      if (clip.bars[j].end !== position) feedback('Showing the last complete candle before ' + value + '.');
    }
    function step(minutes, reveal = false) {
      if (
        !Number.isInteger(minutes) ||
        minutes < a.base ||
        minutes % a.base ||
        minutes > clip.end - clip.start
      )
        return feedback(`Choose a multiple of ${a.base} minutes up to ${clip.end - clip.start}.`);
      const firstEnd = Math.min(clip.start + minutes, clip.end);
      if (!reveal && firstEnd > shown.at(-1).end) {
        pause();
        $('interval').value = a.interval;
        feedback('No completed ' + fmtTime(minutes) + ' candle yet. ');
        const forward = document.createElement('button');
        forward.type = 'button';
        forward.textContent = 'Reveal first close at ' + clock(M.epoch(a.day) + firstEnd * 60);
        forward.onclick = () => step(minutes, true);
        $('feedback').append(forward);
        return;
      }
      pause();
      preferredInterval = true;
      pref.interval = minutes;
      save();
      api.rebuild(shown.at(-1).end);
    }
    const panel = (id) => {
      const el = $(id);
      el.hidden = !el.hidden;
      return !el.hidden;
    };
    const fullscreen = async () => {
      const el = document.getElementById('study-work');
      if (document.fullscreenElement) {
        await document.exitFullscreen();
        return;
      }
      if (el.classList.contains('nqr-wide')) {
        el.classList.remove('nqr-wide');
        return;
      }
      try {
        await el.requestFullscreen();
      } catch {
        el.classList.add('nqr-wide');
      }
    };
    function zoom(mult) {
      const ts = chart.timeScale();
      ts.applyOptions({ barSpacing: Math.min(100, Math.max(0.6, ts.options().barSpacing * mult)) });
    }
    const actions = {
      full: fullscreen,
      minute: () => {
        pref.interval = 1;
        save();
        api.load(a.dates.findLast((d) => a.minutes?.dates?.[d] || d <= '2026-09-01'));
      },
      latest: () => api.load('latest'),
      random: () => api.load('random'),
      draw() {
        if (!panel('draw')) setTool('inspect');
      },
      undo() {
        drawings.pop();
        setTool('inspect');
      },
      clear() {
        drawings.length = 0;
        setTool('inspect');
      },
      settings: () => panel('settings'),
      indicators: () => panel('indicators'),
      coach() {
        panel('coach');
        pinned = false;
        inspect();
        action('coach').setAttribute('aria-pressed', String(!$('coach').hidden));
      },
      jump,
      apply: () => step(+$('minutes').value),
      reset() {
        pause();
        seek(1);
        fit();
      },
      back() {
        pause();
        seek(cursor - 1);
      },
      next() {
        pause();
        seek(cursor + 1);
      },
      skip() {
        pause();
        seek(cursor + 5);
      },
      play,
      minus: () => zoom(0.8),
      plus: () => zoom(1.25),
      fit: () => fit(true),
      follow: () => fit(),
      last() {
        pinned = false;
        inspect();
        fit();
      },
    };
    desk.onclick = (e) => {
      const b = e.target.closest('button');
      if (!b) return;
      const { act, theme, step: interval } = b.dataset;
      if (interval) return step(+interval);
      if (drawTools.includes(act)) {
        pause();
        return setTool(tool === act ? 'inspect' : act);
      }
      if (theme) {
        pref.bg = themes[theme];
        $('color').value = pref.bg;
        save();
        create();
        return;
      }
      if (['volume', 'tpo'].includes(act)) {
        pref.profile = pref.profile === act ? 'off' : act;
        save();
        render(true);
        return;
      }
      if (['candle', 'activity', 'check'].includes(act)) {
        coach = act;
        inspect(shown[selected]?.t);
        return;
      }
      actions[act]?.();
    };
    $('month').onchange = (e) => api.load(a.dates.find((d) => d.startsWith(e.target.value)));
    $('day').onchange = (e) => api.load(e.target.value);
    $('range').onchange = (e) => {
      pref.range = e.target.value;
      save();
      api.rebuild();
    };
    $('zone').onchange = (e) => {
      pref.zone = e.target.value;
      save();
      clock = M.clock(pref.zone);
      create();
    };
    $('style').onchange = (e) => {
      pref.style = e.target.value;
      save();
      create();
    };
    $('color').onchange = (e) => {
      pref.bg = e.target.value;
      save();
      create();
    };
    $('time').onkeydown = (e) => {
      if (e.key === 'Enter') jump();
    };
    $('speed').onchange = (e) => {
      pref.speed = parseFloat(e.target.value);
      save();
      if (timer) {
        pause();
        play();
      }
    };
    $('scrub').max = clip.bars.length;
    $('scrub').oninput = (e) => {
      pause();
      cancelAnimationFrame(frame);
      const n = +e.target.value;
      frame = requestAnimationFrame(() => seek(n));
    };
    for (const el of desk.querySelectorAll('[data-ind]'))
      el.onchange = () => {
        pref[el.dataset.ind] = el.checked;
        save();
        render();
      };
    for (const key of ['row', 'period', 'bracket'])
      $(key).onchange = (e) => {
        if (key === 'period' && !e.target.checkValidity()) {
          e.target.value = pref.period;
          return;
        }
        pref[key] = +e.target.value || (key === 'period' ? 21 : 0);
        save();
        render();
      };
    const choices = [
      1,
      2,
      3,
      4,
      5,
      6,
      10,
      12,
      15,
      20,
      25,
      30,
      45,
      60,
      75,
      90,
      120,
      180,
      240,
      300,
      360,
      480,
      720,
      clip.end - clip.start,
      a.interval,
    ];
    const frames = [...new Set(choices)]
      .filter((n) => n % a.base === 0 && n <= clip.end - clip.start)
      .sort((x, y) => x - y);
    $('quick').innerHTML = frames
      .filter((n) => [1, 5, 15, 30, 60].includes(n))
      .map((n) => `<button type="button" data-step="${n}">${fmtTime(n)}</button>`)
      .join('');
    $('interval').innerHTML =
      frames
        .map(
          (n) =>
            `<option value="${n}" ${n === a.interval ? 'selected' : ''}>${n === clip.end - clip.start ? 'Session' : fmtTime(n)}</option>`,
        )
        .join('') + '<option value="custom">Custom…</option>';
    $('interval').onchange = (e) => {
      if (e.target.value !== 'custom') return step(+e.target.value);
      $('custom').hidden = false;
      $('minutes').focus();
      e.target.value = a.interval;
    };
    const extended = clip.rows.some((b) => b.m < 0);
    for (const option of $('range').options)
      if (!extended && M.ranges[option.value][0] < 0) option.disabled = true;
    if (!extended) feedback('Only cash-session data is available for this date.');
    const keydown = (e) => {
      if (e.key === 'Escape') {
        setTool('inspect');
      }
      if (e.key === 'Escape') document.getElementById('study-work').classList.remove('nqr-wide');
      if (!plot.contains(e.target)) return;
      if (e.key === ' ') {
        e.preventDefault();
        play();
      }
      if (['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) {
        e.preventDefault();
        const n =
          e.key === 'Home'
            ? 0
            : e.key === 'End'
              ? shown.length - 1
              : selected + (e.key === 'ArrowLeft' ? -1 : 1);
        const b = shown[Math.max(0, Math.min(n, shown.length - 1))];
        pinned = true;
        chart.setCrosshairPosition(b.c, b.t, main);
        inspect(b.t);
      }
    };
    document.addEventListener('keydown', keydown);
    document.addEventListener('visibilitychange', pause);
    create();
    return {
      pause,
      destroy() {
        pause();
        cancelAnimationFrame(frame);
        document.removeEventListener('keydown', keydown);
        document.removeEventListener('visibilitychange', pause);
        chart.remove();
      },
    };
  }
  globalThis.NQReplay = { html, build, mount, pref, save };
})();
