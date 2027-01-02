/* The graph follows the module's signal rules. Each path is a separate
 * connection, including the two taps from the shared temperature sensor.
 * Main filters show steady levels. Auxiliary pulses use the selected time. */
function renderEclipseWiring(host, en) {
  const t = (zh, english) => en ? english : zh;
  const title = t("月蚀反应堆", "Eclipse Reactor");
  const wiring = t("自动化控制布线图", "Automation wiring diagram");
  const reference = "./assets/eclipse/wiring" + (en ? "-en" : "") + ".png?v=climate";
  const icon = name => "./assets/icons/kei_" + name + ".png";
  const item = (id, text) => '<a href="./items.html?id=kei_' + id + '">' + text + '</a>';
  const devices = [
    ["sensor_temperature_item", t("温度传感器", "Temperature Sensor"), 5],
    ["sensor_season", t("季节传感器", "Season Sensor"), 2],
    ["sensor_cycle_item", t("周期传感器", "Cycle Sensor"), 2],
    ["sensor_weather", t("天气传感器", "Weather Sensor"), 1],
    ["logic_not_item", t("非门", "NOT Gate"), 14],
    ["logic_filter_item", t("过滤门", "FILTER Gate"), 6],
    ["logic_buffer_item", t("缓冲门", "BUFFER Gate"), 2],
    ["logic_wires_item", t("信号线", "Automation Wire"), 44],
    ["utilities_electric_moonshadow_item", t("月影电缆", "Moonshadow Cable")],
  ];

  // Local coordinates keep the same four circuits legible in one or two columns.
  const path = (signal, d) => '<path class="ec-wire" data-level="' + signal + '" d="' + d + '"/>';
  const split = (signal, x, y) =>
    '<circle data-level="' + signal + '" cx="' + x + '" cy="' + y + '" r="3.5"/>';
  const thumb = (src, x, y, w, h = w) =>
    '<image href="' + src + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"/>';
  const text = (x, y, str, size = 15, fill = "#edf7ff", align = "middle") =>
    '<text x="' + x + '" y="' + y + '" font-size="' + size + '" fill="' + fill + '" text-anchor="' + align + '">' + str + '</text>';
  const box = (x, y, w, h, body, css = "") =>
    '<g transform="translate(' + x + ' ' + y + ')" class="ec-part ' + css + '"><rect width="' + w +
    '" height="' + h + '" y="' + (-h / 2) + '" rx="8"/>' + body + '</g>';
  const probe = (temp, y) => box(8, y, 90, 44,
    thumb(icon("sensor_temperature"), 3, -16, 31) + text(60, 5, "&gt;" + temp + "°C", 15));
  const inv = (x, y) => box(x, y, 52, 58,
    thumb(icon("logic_not"), 13, -26, 26) + text(26, 19, t("非门", "NOT"), 14));
  const delay = (x, y, seconds) => {
    const filter = seconds !== 1.6;
    return box(x, y, 76, 60,
      thumb(icon("logic_" + (filter ? "filter" : "buffer")), 4, -26, 24) +
      text(49, -9, seconds + " s", 14, "#a8e6ff") +
      text(38, 17, filter ? t("过滤门", "FILTER") : t("缓冲门", "BUFFER"), 15));
  };
  const fuels = {
    1: ["brilliance", t("纯粹辉煌", "Pure Brilliance"), "#ffe8a2"],
    2: ["glass", t("月亮碎片", "Moon Shard"), "#9cefff"],
    3: ["nightmare", t("噩梦燃料", "Nightmare Fuel"), "#dfc1ff"],
    4: ["horror", t("纯粹恐惧", "Pure Horror"), "#ffa5a7"],
  };
  function pillar(num, y) {
    const [key, name, tint] = fuels[num];
    return box(327, y, 125, 70,
      '<circle cx="15" cy="-13" r="5" data-level="p' + num + '"/>' +
      text(28, -7, "0" + num, 17, tint, "start") +
      text(en ? 57 : 43, 19, name, en ? 13.8 : 16, tint) +
      thumb("./assets/eclipse/" + key + ".png", en ? 84 : 79, en ? -34 : -32, en ? 36 : 45, en ? 42 : 63), "ec-end");
  }
  const weather = (kind, y, label) => box(8, y, 120, 41,
    thumb(icon("sensor_" + kind), 4, -16, 32) + text(77, 5, label, 15));
  // Each H / C label is the same junction again, with a separate outgoing wire.
  const bus = (x, y, hot, source = false) => {
    const key = hot ? "H" : "C";
    const label = hot ? t("热路", "Warm") : t("冷路", "Cool");
    const lamp = '<circle data-level="' + key + '" cx="14" cy="' + (source ? -16 : 0) + '" r="5"/>';
    const main = text(55, source ? -10 : 5, key + " " + label, 15, hot ? "#ffe8a2" : "#99e4ff");
    const sub = source ? thumb(icon("logic_wires"), 7, 0, 26) + text(62, 18, t("节点", "Join"), 14) : "";
    return box(x, y, 94, source ? 67 : 36, lamp + main + sub, hot ? "ec-hot" : "ec-cold");
  };
  const panel = (id, name, description, graphic, caption) => `
    <section class="ec-circuit">
      <h4><b>${id}</b>${name}</h4>
      <svg viewBox="0 0 460 ${id === "A" ? 182 : id === "B" ? 250 : 232}" role="img" aria-label="${description}">${graphic}</svg>
      <p>${caption}</p>
    </section>`;
  const phase = panel("A", t("主料 · 判断月相和影相", "Main feeds · Detect the phase"),
    t("50°C 探头分两路，经非门和 3.4 秒过滤门接 01 柱，另一路经过 5.6 秒过滤门接 04 柱。",
      "Split the 50°C sensor. Wire NOT then a 3.4 s filter to 01, and a 5.6 s filter directly to 04."),
    path("t50", "M98 91 H114 V46 H139") + path("t50", "M98 91 H114 V136 H223") +
    path("moon", "M191 46 H223") + path("p1", "M299 46 H327") + path("p4", "M299 136 H327") +
    split("t50", 114, 91) + probe(50, 91) + inv(139, 46) + delay(223, 46, 3.4) + delay(223, 136, 5.6) +
    pillar(1, 46) + pillar(4, 136),
    t("换相时炉温重置为 40°C 或 60°C。月相第 2–4 秒投辉煌，影相第 5–7 秒投恐惧。每相只投一次。",
      "A switch resets the core to 40°C or 60°C. Feed Brilliance 2–4 s into lunar or Horror 5–7 s into shadow, once per phase."));
  const climate = panel("B", t("环境 · 分开接热路 H 和冷路 C", "Climate · Wire H and C separately"),
    t("夏季直连 H。雨雪和夜晚并入非门，输出也接 H。冬季直连 C。雨雪反相后与白天并入另一个非门，输出也接 C。",
      "Summer goes to H. Combine precipitation and night at a NOT and wire it to H too. Winter goes to C. Invert precipitation, then combine it with day at another NOT and wire it to C."),
    path("summer", "M128 25 H326 V39 H358") +
    path("night", "M128 75 H222 V59 H246") +
    path("wet", "M128 125 H145 V86 H246") + path("warmdry", "M298 72 H358") +
    path("wet", "M128 125 H145 V134 H166") + path("dry", "M218 134 H229 V167 H246") +
    path("day", "M128 175 H147 V194 H246") + path("coolwet", "M298 181 H358") +
    path("winter", "M128 225 H326 V213 H358") + split("wet", 145, 125) +
    weather("season", 25, t("仅夏季", "Summer")) + weather("cycle", 75, t("仅夜晚", "Night")) +
    weather("weather", 125, t("雨或雪", "Rain/snow")) + weather("cycle", 175, t("仅白天", "Day")) +
    weather("season", 225, t("仅冬季", "Winter")) + inv(166, 134) + inv(246, 72) + inv(246, 181) +
    bus(358, 55, true, true) + bus(358, 197, false, true),
    t("H 在夏季、晴天白天或晴天黄昏时亮绿。C 在冬季、雨雪黄昏或雨雪夜晚时亮绿。仅 H 绿为偏热，仅 C 绿为偏冷。同色时按常规投料。",
      "H is green in summer or on dry days and dusks. C is green in winter or on wet dusks and nights. H alone means hot, C alone means cold. Matching colours mean balanced."));

  const heat = panel("C", t("升温 · 噩梦燃料", "Heating · Nightmare Fuel"),
    t("36°C 探头接非门。37°C 探头、H、取反的 C 共接一个非门。两路非门输出并入缓冲门，接图 E。",
      "Invert the 36°C probe. Connect the 37°C probe, H and inverted C to one NOT. Merge both paths at the buffer in E."),
    path("t36", "M98 35 H143") + path("nowHeat", "M195 35 H271 V76 H316") +
    path("t37", "M98 108 H172 V136 H184") + path("H", "M102 155 H146 V151 H184") +
    path("C", "M102 201 H115") + path("noCold", "M167 201 H176 V167 H184") +
    path("earlyHeat", "M236 151 H284 V103 H316") +
    probe(36, 35) + probe(37, 108) + bus(8, 155, true) + bus(8, 201, false) +
    inv(143, 35) + inv(115, 201) + inv(184, 151) + delay(316, 90, 1.6) + text(354, 147, t("接图 E", "To E"), 16, "#94e2ff"),
    t("常规与偏热时，炉温 ≤36°C 才补。偏冷时提前到 ≤37°C。37°C 探头、H 和取反的 C 接到同一个非门。",
      "Heat at ≤36°C in balanced or hot conditions. In cold conditions start at ≤37°C. Wire the 37°C probe, H and inverted C into the same NOT."));

  const cool = panel("D", t("降温 · 月亮碎片", "Cooling · Moon Shard"),
    t("64°C 探头直连缓冲门。63°C 探头取反、C、取反的 H 共接一个非门。输出并入缓冲门，接图 F。",
      "Wire the 64°C probe to the buffer. Combine the inverted 63°C probe, C and inverted H at one NOT. Feed its output to the same buffer in F."),
    path("t64", "M98 35 H271 V76 H316") +
    path("t63", "M98 96 H115") + path("low63", "M167 96 H176 V136 H184") +
    path("C", "M102 155 H146 V151 H184") + path("H", "M102 201 H115") +
    path("noHot", "M167 201 H176 V167 H184") +
    path("earlyCool", "M236 151 H284 V103 H316") +
    probe(64, 35) + probe(63, 96) + bus(8, 155, false) + bus(8, 201, true) +
    inv(115, 96) + inv(115, 201) + inv(184, 151) + delay(316, 90, 1.6) + text(354, 147, t("接图 F", "To F"), 16, "#94e2ff"),
    t("常规与偏冷时，炉温 &gt;64°C 才补。偏热时提前到 &gt;63°C。63°C 探头和 H 各自取反，再与 C 共接一个非门。",
      "Cool above 64°C in balanced or cold conditions. When hot, start above 63°C. Invert the 63°C probe and H separately, then combine them with C at a NOT."));

  // The buffer at the left is the same one drawn at the end of C or D.
  function pulsePanel(id, source, n) {
    const name = fuels[n][1];
    return panel(id, t("脉冲与补投 · ", "Pulse and retry · ") + name,
      t("图 " + source + " 的缓冲门输出分三路。非门和 1 秒过滤门并入第二个非门。它与 5.8 秒过滤门分别接注能柱。",
        "Split the buffer from " + source + " three ways. Feed a NOT and a 1 s filter into a second NOT. Connect this NOT and a 5.8 s filter to the same pillar."),
      path("f" + n, "M84 114 H102 V36 H134") + path("f" + n, "M84 114 H122") +
      path("f" + n, "M84 114 H102 V192 H122") + split("f" + n, 102, 114) +
      path("neg" + n, "M186 36 H217 V60 H238") + path("end" + n, "M198 114 H217 V88 H238") +
      path("pulse" + n, "M290 74 H308 V102 H327") + path("again" + n, "M198 192 H308 V132 H327") +
      delay(8, 114, 1.6) + text(46, 65, t("接图 ", "From ") + source, 15, "#94e2ff") +
      inv(134, 36) + delay(122, 114, 1) + delay(122, 192, 5.8) + inv(238, 74) + pillar(n, 117),
      n === 3 ? t("缓冲门转绿，两个非门配合 1 秒过滤门，让柱子立即投一份，1 秒后回红。缓冲门持续绿满 5.8 秒才补投。",
        "Green on the buffer gives one immediate dose. The 1 s filter then ends that pulse. A second dose requires 5.8 s of uninterrupted green at the buffer.")
        : t("02 柱单独接同样的支路。上下两条输出都要接柱子。持续绿最多投两份，缓冲门回红后重新计时。",
          "Use a separate circuit for 02. Connect both outputs to the pillar. Each continuous request gives at most two doses. Red at the buffer resets the cycle."));
  }
  const heatingPulse = pulsePanel("E", "C", 3);
  const coolingPulse = pulsePanel("F", "D", 2);
  // These are rate adjustments in percentage points, in the same order as
  // the reactor readout. Output thresholds below are a wiring choice.
  const seasons = {spring: [t("春季","Spring"),0], summer: [t("夏季","Summer"),13],
    autumn: [t("秋季","Autumn"),0], winter: [t("冬季","Winter"),-13]};
  const skies = {clear: [t("晴天","Dry"),8], wet: [t("雨雪","Rain/snow"),-8]};
  const times = {day: [t("白天","Day"),4], dusk: [t("黄昏","Dusk"),0], night: [t("夜晚","Night"),-4]};
  const percent = x => (x > 0 ? "+" : "") + x + "%";
  const bias = (s, w, d) => seasons[s][1] + skies[w][1] + times[d][1];
  const mode = (hot, cold) => hot ? t("偏热","Hot") : cold ? t("偏冷","Cold") : t("平衡","Balanced");
  const pick = (key, title, values, selected) => `
    <label>${title}
      <select name="${key}">${Object.entries(values).map(([id, [name, val]]) =>
        `<option value="${id}" ${id === selected ? "selected" : ""}>${name}　${percent(val)}</option>`).join("")}</select>
    </label>`;
  const climateTable = Object.keys(seasons).map(s => `
    <table>
      <thead><tr><th scope="col">${seasons[s][0]}</th>${Object.values(times).map(([name]) => `<th scope="col">${name}</th>`).join("")}</tr></thead>
      <tbody>${Object.keys(skies).map(w => `<tr><th scope="row">${skies[w][0]}</th>${Object.keys(times).map(d => {
        const offset = bias(s, w, d);
        const tip = [seasons[s][0], skies[w][0], times[d][0], percent(offset), mode(offset >= 8, offset <= -8)].join(" · ");
        return `<td><button type="button" data-case="${s} ${w} ${d}" data-tone="${offset >= 8 ? 'hot' : offset <= -8 ? 'cold' : 'neutral'}" aria-label="${tip}" title="${tip}">${percent(offset)}</button></td>`;
      }).join("")}</tr>`).join("")}</tbody>
    </table>`).join("");
  host.innerHTML = `
    <div class="ec-heading">
      <h3 class="subsection-heading">${wiring}</h3>
      <div class="ec-refs">
        <a href="${reference}" target="_blank" rel="noopener">${t("高清接线图", "Full-size diagram")} ↗</a>
        <a href="./assets/eclipse/layout.webp?v=climate" target="_blank" rel="noopener">${t("实机摆位", "In-game layout")} ↗</a>
        <a href="./assets/eclipse/readout${en ? "-en" : ""}.webp" target="_blank" rel="noopener">${t("炉况面板", "Reactor readout")} ↗</a>
      </div>
    </div>
    <p class="ec-intro">${t(
      "用信号线按箭头先点发送端，再点接收端。每根柱子独立存料，只有红转绿时才消耗 1 份。柱号以悬停提示为准。每个环境因素只改变反应速度，下面的冷热分档由这套示例接线实现。",
      "With Automation Wire, click the sender first, then the receiver. Each pillar stores its own material and consumes one unit on a red-to-green change. Check pillar numbers by hovering. Climate affects reaction rates. This circuit selects the feeding thresholds.")}</p>
    <div class="ec-controls">
      <div class="ec-weather">
        ${pick("season", t("季节", "Season"), seasons, "summer")}
        ${pick("weather", t("天气", "Weather"), skies, "clear")}
        ${pick("time", t("昼夜", "Time"), times, "night")}
      </div>
      <label class="ec-temperature">
        ${t("试调炉温", "Core")}
        <input id="ec-temp" name="core" type="range" min="25" max="75" step="0.5" value="63.5">
        <output for="ec-temp"></output>
      </label>
    </div>
    <div class="ec-score">
      <strong></strong><span></span>
    </div>
    <details class="ec-rates">
      <summary>${t("对照全部 24 种组合", "Compare all 24 combinations")}</summary>
      <p>${t("表内是三项合计的升温修正，降温修正取相反数。点选数值可切换图中情景。颜色表示这套接法选用的阈值。", "Each cell shows the heating adjustment. Cooling takes the opposite sign. Select a value to test that scenario. Colours indicate the thresholds chosen by this wiring.")}</p>
      <div class="ec-matrix">${climateTable}</div>
      <p>${t("季节、天气和昼夜的影响相加。世界气温和炉外气温另计，炉内探头只读炉温。三项合计 ≥ +8% 提前降温，≤ −8% 提前升温，其他情况用常规阈值。雨雪共用一个天气档，冬季下雪也只计一次天气修正。","Add season, weather and time of day. World and nearby air temperatures contribute separately. Probes in the reactor field read the core. Start cooling early at +8% or above and heating early at −8% or below. Rain and snow count as a single weather condition, even during a transition.")}</p>
    </details>
    <div class="ec-stage">
      <label>${t("辅料请求持续时间", "Auxiliary request held for")}
        <select name="duration">
          <option value="0.5">${t("0.5 秒 · 首投", "0.5 s · First dose")}</option>
          <option value="2">${t("2 秒 · 等待", "2 s · Wait")}</option>
          <option value="5.8" selected>${t("5.8 秒 · 补投", "5.8 s · Retry")}</option>
        </select>
      </label>
      <span>${t("仅演示持续请求下的辅料信号。主料显示过滤结束后的状态。", "Auxiliary lines assume continuous demand. Main fuel lines show settled signals.")}</span>
    </div>
    <p class="ec-result" role="status"></p>
    <figure class="ec-sheet">
      <header>
        <div class="ec-banner">
          <img src="${icon("generator_eclipse")}" alt="" width="48" height="48">
          <div><strong>${title} · ${t("四柱接线", "Four-pillar wiring")}</strong>
          <span>${t("月影电缆接主机，信号线接四柱", "Moonshadow Cable to the core, signal wires to pillars")}</span></div>
        </div>
        <div class="ec-legend">
          <span><i></i>${t("绿信号", "Green")}</span>
          <span><i></i>${t("红信号", "Red")}</span>
          <strong class="ec-state"></strong>
        </div>
      </header>
      <div class="ec-scenario"></div>
      <div class="ec-panels">${phase}${climate}${heat}${cool}${heatingPulse}${coolingPulse}</div>
      <figcaption>
        ${t("图 B 的 H、C 各分两路，连接图 C、D 中的同名端。图 E、F 左侧分别沿用图 C、D 的缓冲门。每个非门只有在全部输入为红时才转绿。温度传感器严格高于阈值才转绿。",
          "Branch each junction in B to its H or C labels in both C and D. E and F reuse the buffers shown above. A NOT is green only if every input is red. Sensors turn green only above their thresholds.")}
      </figcaption>
    </figure>
    <details class="ec-parts">
      <summary>${t("接线材料清单与启动顺序", "Parts list and start-up order")}</summary>
      <div class="ec-shopping">${devices.map(([id, label, count]) => item(id, label + (count ? " ×" + count : ""))).join("")}</div>
      <p>${t("42 段连接和 2 个节点共用 44 根信号线，制作 11 次。月影电缆按并网距离另备。", "42 connections and two junctions use 44 wires, or 11 batches. Bring Moonshadow Cable separately for the grid.")}</p>
      <ol>
        <li>${t("主机接月影电缆，确认热场开启。五支探头都放在四块地皮的外接圆内，分别设为 36、37、50、63、64°C。后续接线时先把四柱留空。",
          "Wire the core to the grid and check the heat field. Put all five probes inside the circle through the four outer corners, set to 36, 37, 50, 63 and 64°C. Leave the pillars empty while wiring.")}</li>
        <li>${t("季节传感器一只仅选夏季，另一只仅选冬季。两个周期传感器分别只选白天和夜晚。天气传感器只需一个，直接读雨雪，取反读晴天。热路 H 和冷路 C 不相连。每个节点都要分两条线，一条到图 C，另一条到图 D。",
          "Use separate season sensors for summer only and winter only. Set one cycle sensor for day only and one for night only. The weather sensor detects rain or snow. Invert it for dry weather. Keep H and C separate. Connect each to both panels C and D.")}</li>
        <li>${t("两条辅料线路各用一个缓冲门。输出分三路，一路进非门，另两路分别进 1 秒和 5.8 秒过滤门。把非门和 1 秒过滤门的输出同时接到第二个非门。第二个非门与 5.8 秒过滤门各拉一根线到同一根辅料柱。",
          "Each auxiliary buffer feeds three devices in parallel, a NOT, a 1 s filter and a 5.8 s filter. Feed the first NOT and the 1 s filter into a second NOT. Connect that NOT and the 5.8 s filter to the same pillar with separate wires.")}</li>
        <li>${t("最后接注能柱，再按柱号装料。已亮绿的柱子要等下一次红转绿才投料。1.6 秒缓冲门延迟回红，减少天气突变时的连续误投。无需功率传感器。",
          "Connect and load the pillars last. If already green, wait for the next red-to-green edge. The 1.6 s buffer delays the return to red to reduce double dosing when the weather changes. No power sensor is needed.")}</li>
      </ol>
    </details>`;
  const read = key => host.querySelector('[name="' + key + '"]').value;
  function update() {
    const core = Number(read("core"));
    const s = read("season"), w = read("weather"), d = read("time");
    const span = Number(read("duration"));
    const change = bias(s, w, d);
    const state = {
      summer: s === "summer", winter: s === "winter", wet: w === "wet",
      day: d === "day", night: d === "night"
    };
    for (const temp of [36, 37, 50, 63, 64]) state["t" + temp] = core > temp;
    state.dry = !state.wet;
    state.warmdry = !(state.wet || state.night);
    state.coolwet = !(state.dry || state.day);
    state.H = state.summer || state.warmdry;
    state.C = state.winter || state.coolwet;
    const hot = state.H && !state.C, cold = state.C && !state.H;
    state.moon = !state.t50;
    state.p1 = state.moon;
    state.p4 = state.t50;
    state.nowHeat = !state.t36;
    state.noCold = !state.C;
    state.earlyHeat = !(state.t37 || state.H || state.noCold);
    state.f3 = state.nowHeat || state.earlyHeat;
    state.low63 = !state.t63;
    state.noHot = !state.H;
    state.earlyCool = !(state.low63 || state.C || state.noHot);
    state.f2 = state.t64 || state.earlyCool;
    for (const n of [2, 3]) {
      const request = state["f" + n];
      state["neg" + n] = !request;
      state["end" + n] = request && span >= 1;
      state["pulse" + n] = !(state["neg" + n] || state["end" + n]);
      state["again" + n] = request && span >= 5.8;
      state["p" + n] = state["pulse" + n] || state["again" + n];
    }

    host.querySelectorAll("[data-level]").forEach(el => {
      const green = state[el.dataset.level];
      el.classList.toggle("ec-green", green);
      if (el.matches("path")) el.setAttribute("marker-end", green ? "url(#ec-high)" : "url(#ec-low)");
    });
    host.querySelectorAll("[data-case]").forEach(el => {
      el.setAttribute("aria-pressed", String(el.dataset.case === [s, w, d].join(" ")));
    });
    const value = core.toFixed(1) + "°C";
    const label = mode(hot, cold);
    const increase = percent(change), decrease = percent(-change);
    host.querySelector("output").textContent = value;
    host.querySelector(".ec-score").dataset.tone = hot ? "hot" : cold ? "cold" : "neutral";
    host.querySelector(".ec-score strong").textContent = label + t("　升温 ", " · Heating ") + increase + t("　降温 ", " · Cooling ") + decrease;
    host.querySelector(".ec-score span").textContent =
      t("三项合计，世界和炉外气温另计。", "World and local air temperatures apply separately.");
    host.querySelector(".ec-state").textContent = value + " · " + label + " · " + span + " s";
    host.querySelector(".ec-scenario").textContent = [seasons[s], skies[w], times[d]]
      .map(([name, val]) => name + " " + percent(val)).join("  ·  ") + t("　升温 ", "  ·  Heating ") + increase + t("　降温 ", "  ·  Cooling ") + decrease;
    const green = [1, 4, 3, 2].filter(n => state["p" + n]).map(n => "0" + n + " " + fuels[n][1]);
    const band = (cold ? "≤37°C" : "≤36°C") + " / " + (hot ? ">63°C" : ">64°C");
    host.querySelector(".ec-result").textContent = t("升温 / 降温阈值　", "Heat / cool  ") + band +
      t("　·　绿灯柱位　", "  ·  Green outputs  ") + green.join(t("、", ", "));
  }

  host.addEventListener("click", event => {
    const button = event.target.closest("button[data-case]");
    if (!button) return;
    const selected = button.dataset.case.split(" ");
    ["season", "weather", "time"].forEach((name, i) => {
      host.querySelector('[name="' + name + '"]').value = selected[i];
    });
    update();
  });
  // Keep the markers inside the first visible SVG, also when opened from disk.
  host.querySelector("svg").insertAdjacentHTML("afterbegin", `<defs>
    <marker id="ec-high" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="8" markerHeight="8" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0 L8 4 L0 8Z" fill="#5ce5b3"/></marker>
    <marker id="ec-low" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="8" markerHeight="8" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0 L8 4 L0 8Z" fill="#ff8895"/></marker>
  </defs>`);
  host.addEventListener("input", update);
  update();
}
