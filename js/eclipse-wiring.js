/* The graph follows the module's signal rules. Each path is a separate
 * connection, including the two taps from the shared temperature sensor.
 * The colours show settled levels, not a running reactor clock. */
function renderEclipseWiring(host, en) {
  const t = (zh, english) => en ? english : zh;
  const title = t("月蚀反应堆", "Eclipse Reactor");
  const wiring = t("自动化控制布线图", "Automation wiring diagram");
  const reference = "./assets/eclipse/wiring" + (en ? "-en" : "") + ".png";
  const icon = name => "./assets/icons/kei_" + name + ".png";
  const item = (id, text) => '<a href="./items.html?id=kei_' + id + '">' + text + '</a>';
  const devices = [
    ["sensor_temperature_item", t("温度传感器", "Temperature Sensor"), 5],
    ["sensor_season", t("季节传感器", "Season Sensor"), 1],
    ["sensor_cycle_item", t("周期传感器", "Cycle Sensor"), 1],
    ["sensor_weather", t("天气传感器", "Weather Sensor"), 1],
    ["logic_not_item", t("非门", "NOT Gate"), 6],
    ["logic_filter_item", t("过滤门", "FILTER Gate"), 2],
    ["logic_buffer_item", t("缓冲门", "BUFFER Gate"), 2],
    ["logic_wires_item", t("信号线", "Automation Wire"), 22],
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
    const filter = seconds !== 1.5;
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
  const weather = (kind, y, label) => box(8, y, 122, 46,
    thumb(icon("sensor_" + kind), 4, -17, 34) + text(79, 5, label, 15));
  const tag = (x, y, mild) => box(x, y, 86, 36,
    text(43, 5, mild ? t("温和", "Mild") : t("偏冷", "Cold"), 15, mild ? "#ffe8a2" : "#99e4ff"),
    mild ? "ec-mild" : "ec-cold");
  const panel = (id, name, description, graphic, caption) => `
    <section class="ec-circuit">
      <h4><b>${id}</b>${name}</h4>
      <svg viewBox="0 0 460 182" role="img" aria-label="${description}">${graphic}</svg>
      <p>${caption}</p>
    </section>`;
  const phase = panel("A", t("主料 · 判断月相和影相", "Main feeds · Detect the phase"),
    t("50°C 探头分两路，经非门和 3 秒过滤门接 01 柱，另一路经过 6 秒过滤门接 04 柱。",
      "Split the 50°C sensor. Wire NOT then a 3 s filter to 01, and a 6 s filter directly to 04."),
    path("t50", "M98 91 H114 V46 H139") + path("t50", "M98 91 H114 V136 H223") +
    path("moon", "M191 46 H223") + path("p1", "M299 46 H327") + path("p4", "M299 136 H327") +
    split("t50", 114, 91) + probe(50, 91) + inv(139, 46) + delay(223, 46, 3) + delay(223, 136, 6) +
    pillar(1, 46) + pillar(4, 136),
    t("换相时炉温重置为 40°C 或 60°C。月相第 2–4 秒投辉煌，影相第 5–7 秒投恐惧。每相只投一次。",
      "A switch resets the core to 40°C or 60°C. Feed Brilliance 2–4 s into lunar or Horror 5–7 s into shadow, once per phase."));
  const climate = panel("B", t("环境 · 选择补料阈值", "Weather · Select thresholds"),
    t("冬季、夜晚和雨雪三个输出并接同一信号线节点。原信号为偏冷，经过非门为温和。",
      "Merge winter, night and precipitation at a wire junction. Send its output to Cold and its inverse to Mild."),
    path("winter", "M130 30 H149 V74 H176") + path("night", "M130 91 H176") +
    path("wet", "M130 152 H149 V108 H176") + path("cold", "M273 91 H286 V46 H300") +
    path("mild", "M352 46 H366") + path("cold", "M273 91 H286 V136 H366") +
    split("cold", 286, 91) + weather("season", 30, t("仅冬季", "Winter")) + weather("cycle", 91, t("仅夜晚", "Night")) +
    weather("weather", 152, t("雨或雪", "Rain/snow")) +
    box(176, 91, 97, 78, thumb(icon("logic_wires"), 35, -36, 27) +
      text(48.5, 7, t("信号线节点", "Junction"), 15) + text(48.5, 26, t("任一绿", "Any green"), 13, "#afd2e8")) +
    inv(300, 46) + tag(366, 46, true) + tag(366, 136, false),
    t("季节只选冬季，周期只选夜晚，天气探测雨雪。任一发绿即为偏冷。温和接 C，偏冷接 D，两处同名标记代表同一条线。",
      "Set Season to winter only and Cycle to night only. Weather detects rain or snow. Any green means Cold. Route Mild to C and Cold to D using the matching labels."));
  const heat = panel("C", t("升温 · 噩梦燃料", "Heating · Nightmare Fuel"),
    t("36°C 探头接非门。37°C 探头和温和信号并接第二个非门。两个非门都接入 1.5 秒缓冲门，再接 03 柱。",
      "Invert the 36°C probe. Wire the 37°C probe and Mild into another NOT. Merge both outputs in the 1.5 s buffer feeding 03."),
    path("t36", "M98 38 H143") + path("t37", "M98 105 H123 V113 H143") +
    path("mild", "M94 158 H123 V137 H143") + path("alwaysHeat", "M195 38 H209 V78 H223") +
    path("earlyHeat", "M195 125 H209 V103 H223") + path("p3", "M299 91 H327") +
    probe(36, 38) + probe(37, 105) + tag(8, 158, true) + inv(143, 38) + inv(143, 125) +
    delay(223, 91, 1.5) + pillar(3, 91),
    t("温和时 ≤36°C，偏冷时 ≤37°C。两路并接同一个缓冲门。投料 2 秒后开始升温，持续 4 秒。",
      "At or below 36°C in mild conditions or 37°C in cold ones, either branch turns on the buffer. Heat starts after 2 s and lasts 4 s."));
  const cool = panel("D", t("降温 · 月亮碎片", "Cooling · Moon Shard"),
    t("64°C 探头直达缓冲门。63°C 探头接非门，再和偏冷信号并接第二个非门。两路汇入 1.5 秒缓冲门，接 02 柱。",
      "Wire the 64°C probe directly to the buffer. Invert the 63°C probe, then join it with Cold at another NOT. Merge both at the 1.5 s buffer feeding 02."),
    path("t64", "M98 38 H198 V58 H223") + path("t63", "M98 102 H111") +
    path("low63", "M163 102 H170 V119 H184") + path("cold", "M94 158 H155 V145 H184") +
    path("earlyCool", "M236 132 H261 V88") + path("p2", "M299 58 H327") +
    probe(64, 38) + probe(63, 102) + tag(8, 158, false) + inv(111, 102) + inv(184, 132) +
    delay(223, 58, 1.5) + pillar(2, 58),
    t("温和时 &gt;63°C，偏冷时 &gt;64°C。64°C 探头直连缓冲门。投料 2 秒后开始降温，持续 4 秒。",
      "Above 63°C in mild conditions or 64°C in cold ones. Wire the 64°C probe directly to the buffer. Cooling starts after 2 s and lasts 4 s."));

  const option = (key, name, checked = false) =>
    `<label><input type="checkbox" name="${key}" ${checked ? "checked" : ""}>${name}</label>`;
  host.innerHTML = `
    <div class="ec-heading">
      <h3 class="subsection-heading">${wiring}</h3>
      <div class="ec-refs">
        <a href="${reference}" target="_blank" rel="noopener">${t("高清接线图", "Full-size diagram")} ↗</a>
        <a href="./assets/eclipse/layout.webp" target="_blank" rel="noopener">${t("实机摆位原图", "In-game layout")} ↗</a>
      </div>
    </div>
    <p class="ec-intro">${t(
      "用信号线按箭头先点发送端，再点接收端。每根柱子独立存料，只有红转绿时才消耗 1 份。下面用一套示例接法演示，柱号以游戏内悬停提示为准。",
      "With Automation Wire, click the sender first, then the receiver. Each pillar stores its own material and consumes one unit on a red-to-green change. This is one possible layout. Check pillar numbers by hovering in game.")}</p>
    <div class="ec-controls">
      <label class="ec-temperature">
        ${t("试调炉温", "Test temperature")}
        <input id="ec-temp" name="core" type="range" min="25" max="75" step="0.5" value="36.5">
        <output for="ec-temp"></output>
      </label>
      <div class="ec-weather">
        ${option("winter", t("冬季", "Winter"), true)}
        ${option("night", t("夜晚", "Night"))}
        ${option("wet", t("雨雪", "Rain/snow"))}
      </div>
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
      <div class="ec-panels">${phase}${climate}${heat}${cool}</div>
      <figcaption>
        ${t("温度传感器高于阈值才发绿。非门在所有输入都红时发绿。过滤门等到连续绿满设定时间才转绿，缓冲门立即转绿、延迟回红。图中线色为延时结束后的状态，注能柱只在红转绿时投一份。",
          "Sensors turn green only above their setpoint. NOT turns green only if all inputs are red. FILTER waits for continuous green. BUFFER turns green immediately and delays the return to red. Lines show settled signals. Only a red-to-green change triggers a dose.")}
      </figcaption>
    </figure>
    <details class="ec-parts">
      <summary>${t("接线材料清单与启动顺序", "Parts list and start-up order")}</summary>
      <div class="ec-shopping">${devices.map(([id, label, count]) => item(id, label + (count ? " ×" + count : ""))).join("")}</div>
      <p>${t("信号线用于 21 段连接和 1 个信号线节点。每次制作 4 根，做 6 次会剩 2 根。月影电缆按供电距离和节点数另备。", "Use 21 wires for the connections and one for the junction. Six batches of four leave two spares. Bring Moonshadow Cable separately for the grid.")}</p>
      <ol>
        <li>${t("先给主机接电，确认热场开启。五支温度传感器都放在温区内，分别设为 36、37、50、63、64°C。图 B 的三种传感器只接逻辑门，改变的是投料时机。",
          "Connect the core first and check the heat field. Put all five temperature sensors inside it and set them to 36, 37, 50, 63 and 64°C. The environmental sensors in B change feed timing via the logic gates.")}</li>
        <li>${t("在图 B 用一个信号线节点汇合三路。节点直连图 D 的第二个非门，再从同一节点分一路经非门接图 C 的下方非门。所有门设置好再接注能柱。",
          "Merge the three outputs at a single wire junction in B. Wire it directly to D’s second NOT. Take another wire through B’s NOT to the lower NOT in C. Configure the gates before connecting the pillars.")}</li>
        <li>${t("接线时先不放主料。确认 50°C 探头在月相为红、影相为绿，再按图装料。并网前已经亮绿的线路不会补投，等下次红转绿即可。无需功率传感器。",
          "Leave the main fuel slots empty while wiring. Verify that the 50°C sensor is red in lunar and green in shadow, then load the four materials. A wire already green when the grid connects must return to red before it can trigger. No power sensor is needed.")}</li>
      </ol>
    </details>`;
  function update() {
    const core = Number(host.querySelector('[name="core"]').value);
    const state = {};
    for (const key of ["winter", "night", "wet"]) {
      state[key] = host.querySelector('[name="' + key + '"]').checked;
    }
    for (const temp of [36, 37, 50, 63, 64]) state["t" + temp] = core > temp;
    state.cold = state.winter || state.night || state.wet;
    state.mild = !state.cold;
    state.moon = !state.t50;
    state.p1 = state.moon;
    state.p4 = state.t50;
    state.alwaysHeat = !state.t36;
    state.earlyHeat = !(state.t37 || state.mild);
    state.p3 = state.alwaysHeat || state.earlyHeat;
    state.low63 = !state.t63;
    state.earlyCool = !(state.low63 || state.cold);
    state.p2 = state.t64 || state.earlyCool;

    host.querySelectorAll("[data-level]").forEach(el => {
      const green = state[el.dataset.level];
      el.classList.toggle("ec-green", green);
      if (el.matches("path")) {
        el.setAttribute("marker-end", green ? "url(#ec-high)" : "url(#ec-low)");
      }
    });
    const value = core.toFixed(1) + "°C";
    const mode = state.cold ? t("偏冷", "Cold") : t("温和", "Mild");
    host.querySelector("output").textContent = value;
    host.querySelector(".ec-state").textContent = value + " · " + mode;
    const greenPillars = [1, 4, 3, 2].filter(n => state["p" + n])
      .map(n => "0" + n + " " + fuels[n][1]);
    const band = state.cold ? "≤37°C / >64°C" : "≤36°C / >63°C";
    host.querySelector(".ec-result").textContent = t("绿灯柱位　", "Green outputs  ") +
      greenPillars.join(t("、", ", ")) + t("　·　升温 / 降温阈值　", "  ·  Heat / cool  ") + band;
  }

  // Keep the markers inside the first visible SVG, also when opened from disk.
  host.querySelector("svg").insertAdjacentHTML("afterbegin", `<defs>
    <marker id="ec-high" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="8" markerHeight="8" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0 L8 4 L0 8Z" fill="#5ce5b3"/></marker>
    <marker id="ec-low" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="8" markerHeight="8" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0 L8 4 L0 8Z" fill="#ff8895"/></marker>
  </defs>`);
  host.addEventListener("input", update);
  update();
}
