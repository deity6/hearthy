# 灯守 · Lanternfall

**一个 1.7 MB 的单文件 HD-2D 沙盒生存游戏。双击即玩，零网络、零依赖、零构建。**

[中文](#中文) · [English](#english)

**在线试玩 / Play online：[lanternfall.dohub.tech](https://lanternfall.dohub.tech/) · [hearthy.pages.dev](https://hearthy.pages.dev/)**

**下载单文件 / Download：[index.html](https://github.com/deity6/hearthy/releases/latest/download/index.html)** · 1.7 MB · 双击即玩 / double-click to play

![Lanternfall](assets/title.jpg)

![黄昏](assets/hero-dusk.jpg)

## 关于名字 / About the name

**Lanternfall** —— 直译"灯火将坠"。它是**程序化**得来的名字：把玩法里最核心的两个东西拼在一起——**灯**（天黑前必须点起的火，是你的安全半径）和**坠落**（暮影、失温、天亮前的最后一刻）。名字指向内容，冷、有张力，适合讲"活下去"这件事。

**灯守** 是它里面那个角色：守着一盏灯的人。中文名落在角色身上，比落在事件上更亲。

**Hearthy** —— 这个名字是为了补上 `Lanternfall` 缺的另一半。`lanternfall` 讲的是**危险**，而这个游戏真正的日常其实是**火光、屋檐、睡觉、第二天早上还会亮**。`hearthy` 是一个不太常见的英文词，形容"像家一样温暖、舒适、有生活气息"的感觉。在小说《The Yellow Birds》里，"hearthy smells" 被译作"**家的气息**"——指从咖啡馆里飘出来的、让人想起家中炉火和热饭的那种味道。这正是游戏想要的那种强氛围感：**你所有的建造，最终是为了有一个"家"的暖度**。

所以两个名字分工：**Lanternfall / 灯守** 是对外的作品名，**Hearthy** 是这个仓库与站点名——一个说"这里会发生什么"，一个说"这里是什么感觉"。

> **Lanternfall** — literally "the falling of the lantern light." A *procedural* name, built from the two things the game is actually about: the **lantern** (the fire you must light before dark — it defines your safe radius) and the **fall** (the Duskborn, hypothermia, the last hour before dawn). It points at the content: cold, tense, about survival.
>
> **灯守** is the character inside it — *the one who keeps the lantern*. The Chinese name rests on a person rather than an event, and that's warmer.
>
> **Hearthy** — the other half that `Lanternfall` was missing. `Lanternfall` speaks of danger; the game's real daily life is campfires, roofs, sleep, and a morning that still comes. *Hearthy* is an uncommon English word for the feeling of being **warm, cosy, full of the life of a home**. In the novel *The Yellow Birds*, "hearthy smells" is rendered as "**家的气息**" — the smell drifting out of a café that reminds you of a hearth and a hot meal. That is exactly the atmosphere this game is after: **everything you build is ultimately for the warmth of a home.**
>
> So the two names divide the work: **Lanternfall / 灯守** is the title, **Hearthy** is the repository and the site — one says *what happens here*, the other says *how it feels here*.

---

# 中文

## 这是什么

`site/index.html` 是一个可以直接双击打开的网页游戏。没有安装包、没有构建步骤、没有网络请求——所有代码、美术、字体、音频都在那一个文件里。

**类型**：沙盒生存。采集 → 制作 → 建造 → 昼夜 → 夜袭。
**画风**：HD-2D——3D 场景 + 像素精灵 + 电影级景深与体积光。

![湖岸](assets/lake-dusk.jpg)

## 怎么玩

| 键 | 作用 |
|---|---|
| `WASD` / 方向键 | 移动 |
| `Shift` | 跑 |
| `Space` | 跳 |
| `F` | 采集 / 交互（按住）；水边是喝水 |
| `J` / 鼠标左键 | 攻击 |
| `C` | 制作 |
| `B` | 建造 |
| `Tab` | 背包 |
| `M` | 地图（Shift 静音） |
| `1`–`8` / 滚轮 | 快捷栏 |
| `[` `]` | 时间流速 0× → 8× |
| `Esc` | 暂停 / 设置 |

**一晚的流程**：割纤维 → 空手砍树 → 采三块石头 → 做出篝火放下 → 天黑点着火把 → 被暮影追 → 躲进木屋或绕火走 → 天亮继续建。

## 特色

- **HD-2D 的画面**：倾斜移轴景深、圆形 bokeh、体积光柱与地面云影同源、冷暖分离的 3D LUT、可数的 3×3 像素块
- **没有一张贴图**：树、草、角色、史莱姆、UI 图标全部是启动时用代码画出来的
- **没有一个音频文件**：鸟鸣、虫鸣、风、水、火、脚步（6 种材质）、战斗、四和弦昼夜双轨音乐，全部 WebAudio 现场合成
- **昼夜不是两套天空**：太阳/月亮轨迹驱动光照、雾色、LUT 与音乐增益，全部连续过渡
- **暮影会怕光**：只在你光照半径外生成，靠近篝火会被推开并灼伤，天亮消散
- **地图可以画**：18 m 探索揭示、图钉、1/2/4 px 手绘笔刷、6 种颜色、20 步撤销，全部进存档
- **能触屏**：虚拟摇杆 + 动作按钮组，界面倍率自动按设备选整档

![夜景](assets/night.jpg)

## 技术要点

| 项 | 数值 |
|---|---|
| 体积 | 1.7 MB（字体 1.25 MB + 代码 450 KB） |
| 渲染 | 自写 WebGL2，无引擎 |
| 1080p 帧耗时 | 4.2 ms 平均 / 5.0 ms p95 |
| 首屏到可操作 | 0.65–0.72 s |
| 网络请求 | 0 |
| 单帧绘制 | 地形分块 + 精灵批次 + 粒子，全部实例化 |

管线：`阴影 → 场景 HDR → 精灵层（3×3 纹素块）→ 体积光 → CoC/DoF → Bloom → 3D LUT → 暗角/颗粒/色差`。

![冷暖对比](assets/cool-warm.jpg)

## 工程方案与制作流程

这个 demo 不是"先写代码再补文档"做出来的，而是**先有执行方案，再按阶段施工**。

- **[`PROMPT.md`](PROMPT.md)** —— 一份标准的长程任务计划书：目标与交付物 → 边界与硬约束 → 画面/玩法/音频规格 → 七个里程碑与阶段验收 → 41 条已踩过的坑 → 11 项量化验收表 → 工作方式与典型失败模式。它是这个项目真正的施工图，写到"能量化就不靠眼睛"的程度。
- **[`refer/`](refer/)** —— 八篇技术笔记：相机与构图、分辨率分层、光照与冷暖、后处理链、精灵与植被的风、像素 UI、程序化音频、手感。每篇格式统一为「现象 → 原因 → 做法 → 验收」，数值全部取自这份实现。
- **[`docs/emberwick-analysis.md`](docs/emberwick-analysis.md)** —— 对参考作品的工程分析。

这套流程（任务书定死边界 → 里程碑逐个交付 → 每步留可量化验收 → 最后全量回归）适用于任何规模的 AI 辅助项目：**它的价值不在某一帧画面，而在于"怎么把一个大目标拆成可验收的台阶"**。仓库里的 `index.html` 就是这套流程跑出来的结果。

本仓库的 `site/index.html` 就是这份任务书的参考答案。

## 参考与致谢

- **《Emberwick》** —— https://github.com/xikhar/emberwick-demo 。这个 11 MB 的单文件游戏证明了"单文件塞下整套自研渲染管线"可行，它的工程结构（定步长循环、脚本化调试接口、质量调度器）是本项目的起点。逆向笔记见 [`docs/emberwick-analysis.md`](docs/emberwick-analysis.md)。
- **Zpix 最像素字体** —— https://github.com/SolidZORO/zpix-pixel-font （SIL OFL 1.1），已内嵌在 `site/index.html` 中。

## 许可

代码与美术（均为程序化生成）以 **MIT** 发布，见 [`LICENSE`](LICENSE)。内嵌字体遵循 SIL OFL 1.1，其许可全文随字体分发。

---

# English

## What this is

`site/index.html` is a playable web game you can open by double-clicking. No installer, no build step, no network requests — all code, art, fonts and audio live inside that single file.

**Genre**: sandbox survival — gather, craft, build, survive the night.
**Look**: HD-2D — a 3D world with pixel-art sprites, tilt-shift depth of field and volumetric light.

![Lake at dusk](assets/lake-dusk.jpg)

## Controls

`WASD` move · `Shift` run · `Space` jump · `F` gather/interact (hold; drink at water) · `J`/LMB attack · `C` craft · `B` build · `Tab` inventory · `M` map (`Shift` mute) · `1`–`8`/wheel hotbar · `[` `]` time scale 0×–8× · `Esc` pause/settings.

**One night**: cut fibre → punch trees → mine three stone → craft and place a campfire → light a torch at dusk → outrun the Duskborn → shelter behind walls or circle the fire → rebuild at dawn.

## Highlights

- **HD-2D rendering**: tilt-shift DoF with round bokeh, god rays that share their source with ground cloud-shadows, cool shadows against warm light, countable 3×3 sprite texels
- **Zero texture files**: trees, grass, characters, slimes and icons are all drawn by code at boot
- **Zero audio files**: birds, insects, wind, water, fire, six footstep materials, combat, and a four-chord day/night dual-track score — all synthesised with WebAudio
- **Day/night is continuous**: one sun path drives light, fog, LUT and music gain
- **Light is a weapon**: the Duskborn only spawn outside your light, get pushed back and burned by campfires, and dissolve at dawn
- **You can draw on the map**: 18 m fog reveal, pins, 1/2/4 px brush, six colours, 20-step undo, all saved
- **Touch support**: virtual stick and action pad, with an integer UI scale chosen from the device

![Night](assets/night.jpg)

## Tech

| | |
|---|---|
| Size | 1.7 MB (1.25 MB font + 450 KB code) |
| Renderer | hand-written WebGL2, no engine |
| Frame time @1080p | 4.2 ms avg / 5.0 ms p95 |
| Time to interactive | 0.65–0.72 s |
| Network requests | 0 |

Pipeline: `shadows → HDR scene → sprite layer (3×3 texel blocks) → volumetric → CoC/DoF → bloom → 3D LUT → vignette/grain/CA`.

## How it was built

This demo wasn't "code first, docs later" — it started as **a plan, then got built in stages**.

- **[`PROMPT.md`](PROMPT.md)** — a long-horizon task plan: goals and deliverables → boundaries and hard constraints → art/gameplay/audio specs → seven milestones with stage acceptance → 41 documented pitfalls → 11 quantitative acceptance checks → working method and typical failure modes. It is the real blueprint for this project, written down to the level of *"if it can be measured, don't judge it by eye."*
- **[`refer/`](refer/)** — eight technical notes: camera and framing, resolution layering, lighting and colour, the post-processing chain, sprites and wind, pixel UI, procedural audio, game feel. Each follows the same shape — *symptom → cause → fix → acceptance* — and every number is taken from this implementation.
- **[`docs/emberwick-analysis.md`](docs/emberwick-analysis.md)** — an engineering analysis of the reference project.

The method itself — *fix the boundaries in a brief, deliver milestone by milestone, leave a measurable acceptance check at every step, run a full regression at the end* — carries over to AI-assisted projects of any size. **Its value isn't any single frame; it's how a large goal gets cut into steps you can actually accept or reject.** The `index.html` in this repo is what that process produced.

## Credits

- **Emberwick** — https://github.com/xikhar/emberwick-demo . An 11 MB single-file game proving the whole approach; its engineering skeleton (fixed-step loop, scriptable debug API, quality governor) is where this project started. Reverse-engineering notes: [`docs/emberwick-analysis.md`](docs/emberwick-analysis.md).
- **Zpix pixel font** — https://github.com/SolidZORO/zpix-pixel-font (SIL OFL 1.1), embedded in `site/index.html`.

## License

Code and procedurally generated art under **MIT** — see [`LICENSE`](LICENSE). The embedded font is distributed under SIL OFL 1.1.
