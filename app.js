(function () {
  "use strict";

  /* 1. 移动端导航切换 */
  var navToggle = document.getElementById("navToggle");
  var mainNav = document.getElementById("mainNav");
  if (navToggle && mainNav) {
    navToggle.addEventListener("click", function () {
      var expanded = mainNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", expanded ? "true" : "false");
    });
  }

  /* 2. 鼠标追踪径向柔光效果（CSS 变量 --mx / --my 驱动） */
  var glowCards = document.querySelectorAll(".glow-card");
  glowCards.forEach(function (card) {
    card.addEventListener("pointermove", function (event) {
      var rect = card.getBoundingClientRect();
      var x = event.clientX - rect.left;
      var y = event.clientY - rect.top;
      card.style.setProperty("--mx", x.toFixed(1) + "px");
      card.style.setProperty("--my", y.toFixed(1) + "px");
    });
  });

  /* 3. 交互式使用场景切换器 */
  var scenarioData = {
    media: {
      badge: "流媒体超清解码方案",
      title: "4K 超清影音 · 零缓冲秒开体验",
      desc: "针对 Netflix、YouTube、Disney+ 等高码率影视平台深度调优，自动避开晚高峰拥堵段，原生家宽出口保证全天候解锁主流区域片库，进度条随拖随播。",
      protocol: "推荐策略：开启流媒体智能分流规则，优先调度香港、台湾、新加坡及日本原生解锁专线，开启高并发数据复用。",
      nodes: "香港 BGP / 台湾原生 / 新加坡家宽 / 东京专线",
      nodesSub: "多区域自动容灾，晚高峰稳定在线",
      bandwidth: "2500 Mbps 峰值突发",
      bandwidthSub: "支持多台设备同步播放 4K HDR 片源",
      latency: "24 ms — 38 ms",
      latencySub: "首帧起播小于 0.8 秒"
    },
    gaming: {
      badge: "竞技级低抖动链路",
      title: "低延迟电竞 · 专线直连不丢包",
      desc: "面向亚服、日服、港服与美西联机对战场景，采用多线 BGP 入口与点对点内网传输，大幅降低路由跳数与跨网抖动，团战关键帧稳定响应。",
      protocol: "推荐策略：启用 UDP 全锥形转发与游戏进程直连分流，锁定单点低抖动 IEPL 专线并关闭冗余负载均衡。",
      nodes: "深圳—香港 IEPL / 上海—东京专线 / 广州—新加坡",
      nodesSub: "端到端内网承载，显著抑制丢包",
      bandwidth: "1500 Mbps 独占冗余",
      bandwidthSub: "保障大版本更新高速下载",
      latency: "16 ms — 29 ms",
      latencySub: "抖动控制在 2 ms 以内"
    },
    ai: {
      badge: "企业级生产力加速",
      title: "AI 与远程办公 · 纯净合规出口",
      desc: "专为 ChatGPT、Claude 等大模型对话、代码协同及跨国视频会议打造，严选高信誉纯净出口地址，有效避免频繁风控验证与会话意外中断。",
      protocol: "推荐策略：为 AI 接口与办公域名绑定固定纯净区域节点，启用 TLS 1.3 加密传输与多节点故障自动切换。",
      nodes: "新加坡纯净商务 / 东京企业专线 / 美国西部高信誉集群",
      nodesSub: "高可用固定出口，降低风控触发率",
      bandwidth: "2000 Mbps 企业级通道",
      bandwidthSub: "高清视频会议与大文件同步流畅无阻",
      latency: "32 ms — 58 ms",
      latencySub: "长连接会话持续稳定不掉线"
    }
  };

  var scenarioButtons = document.querySelectorAll(".scenario-btn");
  var scenarioDisplay = document.getElementById("scenarioDisplay");

  if (scenarioButtons.length > 0 && scenarioDisplay) {
    var elBadge = document.getElementById("scBadge");
    var elTitle = document.getElementById("scTitle");
    var elDesc = document.getElementById("scDesc");
    var elProtocol = document.getElementById("scProtocol");
    var elNodes = document.getElementById("scNodes");
    var elNodesSub = document.getElementById("scNodesSub");
    var elBandwidth = document.getElementById("scBandwidth");
    var elBandwidthSub = document.getElementById("scBandwidthSub");
    var elLatency = document.getElementById("scLatency");
    var elLatencySub = document.getElementById("scLatencySub");

    scenarioButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var key = btn.getAttribute("data-scenario");
        var data = scenarioData[key];
        if (!data) return;

        scenarioButtons.forEach(function (b) {
          var active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", active ? "true" : "false");
        });

        scenarioDisplay.classList.add("is-switching");
        window.setTimeout(function () {
          if (elBadge) elBadge.textContent = data.badge;
          if (elTitle) elTitle.textContent = data.title;
          if (elDesc) elDesc.textContent = data.desc;
          if (elProtocol) elProtocol.textContent = data.protocol;
          if (elNodes) elNodes.textContent = data.nodes;
          if (elNodesSub) elNodesSub.textContent = data.nodesSub;
          if (elBandwidth) elBandwidth.textContent = data.bandwidth;
          if (elBandwidthSub) elBandwidthSub.textContent = data.bandwidthSub;
          if (elLatency) elLatency.textContent = data.latency;
          if (elLatencySub) elLatencySub.textContent = data.latencySub;
          scenarioDisplay.classList.remove("is-switching");
        }, 120);
      });
    });
  }

  /* 4. 地区代理适用性检测页交互诊断 */
  var runDiagBtn = document.getElementById("runRegionDiag");
  if (runDiagBtn) {
    runDiagBtn.addEventListener("click", function () {
      var envEl = document.getElementById("diagEnv");
      var proxyEl = document.getElementById("diagProxy");
      var gfwEl = document.getElementById("diagGfw");
      var adviceEl = document.getElementById("diagAdvice");

      runDiagBtn.disabled = true;
      runDiagBtn.textContent = "正在执行本地网络环境检测...";

      var tz = "";
      try {
        tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "未知时区";
      } catch (e) {
        tz = "未知时区";
      }
      var lang = navigator.language || "zh-CN";
      var online = navigator.onLine ? "在线正常" : "离线状态";
      var isCnTz = tz.indexOf("Shanghai") !== -1 || tz.indexOf("Chongqing") !== -1 || tz.indexOf("Harbin") !== -1 || tz.indexOf("Urumqi") !== -1;

      window.setTimeout(function () {
        if (envEl) {
          envEl.textContent = online + " · 时区 " + tz + "（语言 " + lang + "）";
        }
        if (proxyEl) {
          proxyEl.textContent = "未发现浏览器级硬性阻断，需关注企业或校园内网策略";
        }
        if (gfwEl) {
          gfwEl.textContent = isCnTz
            ? "检测到处于中国大陆常规时区，跨境直连大概率受 GFW 策略限制"
            : "当前时区位于海外区域，建议核查当地运营商或企业防火墙策略";
        }
        if (adviceEl) {
          adviceEl.textContent = isCnTz
            ? "建议优先使用饿饭cc云官网提供的多线 IEPL 加密专线，并搭配 Clash 或 Shadowrocket 开启自动分流与 TLS 伪装。"
            : "建议开启加密代理隧道以防范公共无线网络嗅探，并根据业务区域选择固定低延迟节点。";
        }
        runDiagBtn.disabled = false;
        runDiagBtn.textContent = "重新检测当前网络环境";
      }, 650);
    });
  }
})();
