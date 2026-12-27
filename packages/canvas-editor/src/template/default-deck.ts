/**
 * Built-in starter deck for standalone/static deployments (GitHub Pages, Vercel, local `npm run dev`).
 * Pure static HTML: no scripts, no external images or fonts, so it works offline and survives
 * `validateSource` / `buildPreview` untouched. Every headline, body line and card is an independently
 * selectable, editable block.
 */

export const DEFAULT_PROJECT_ID = 'default-ai-playbook';
export const DEFAULT_DECK_NAME = 'AI 实战干货卡';

export const DEFAULT_DECK_HTML = `<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8">
  <title>AI 实战干货卡</title>
  <style>
    .slide { position: relative; overflow: hidden; background: #ffffff; }
    .slide * { box-sizing: border-box; }
    h1, h2, h3, p { margin: 0; }
  </style>
</head>
<body style="margin:0">
  <section class="slide" data-popost-page="p-ai0000000001" data-popost-name="封面 · AI 实战干货卡" data-popost-width="1080" data-popost-height="1350" style="width:1080px; height:1350px; background:linear-gradient(155deg,#F6F0FF 0%,#FFFFFF 48%,#EFE7FF 100%)">
    <div data-layer-id="glow-left" style="position:absolute; left:-180px; top:-160px; width:520px; height:520px; border-radius:50%; background:radial-gradient(circle at 40% 40%,rgba(123,79,224,0.20),rgba(123,79,224,0) 70%)"></div>
    <div data-layer-id="glow-right" style="position:absolute; left:760px; top:980px; width:460px; height:460px; border-radius:50%; background:radial-gradient(circle at 50% 50%,rgba(167,128,255,0.22),rgba(167,128,255,0) 70%)"></div>
    <div data-layer-id="top-stripe" style="position:absolute; left:0; top:0; width:1080px; height:12px; background:linear-gradient(90deg,#5B32C6,#7B4FE0 45%,#B99BFF)"></div>

    <div data-layer-id="badge-bg" style="position:absolute; left:72px; top:96px; width:346px; height:54px; border-radius:27px; background:linear-gradient(90deg,#7B4FE0,#9A76F0); box-shadow:0 10px 26px rgba(123,79,224,0.24)">
      <p data-layer-id="badge-text" style="position:absolute; left:0; top:13px; width:346px; height:30px; text-align:center; color:#FFFFFF; font:700 22px/30px 'PingFang SC','Microsoft YaHei',sans-serif; letter-spacing:1px">AI 实战干货卡 · VOL.01</p>
    </div>
    <p data-layer-id="kicker" style="position:absolute; left:72px; top:186px; width:600px; height:36px; color:#7B4FE0; font:700 24px/36px 'PingFang SC','Microsoft YaHei',sans-serif; letter-spacing:3px">零基础也能直接上手</p>

    <h1 data-layer-id="hero-title" style="position:absolute; left:72px; top:248px; width:936px; height:250px; color:#21143E; font:800 84px/1.22 'PingFang SC','Microsoft YaHei',sans-serif; letter-spacing:-1px">用 AI 把 1 篇干货<br>拆成 10 条爆款</h1>
    <div data-layer-id="accent-bar" style="position:absolute; left:72px; top:520px; width:156px; height:10px; border-radius:6px; background:linear-gradient(90deg,#7B4FE0,#C1A6FF)"></div>
    <p data-layer-id="hero-subtitle" style="position:absolute; left:72px; top:560px; width:900px; height:90px; color:#5D5080; font:500 30px/1.45 'PingFang SC','Microsoft YaHei',sans-serif">从选题、生成到排版，一套可直接复用的实战流程</p>

    <div data-layer-id="feature-card" style="position:absolute; left:72px; top:700px; width:936px; height:432px; border-radius:30px; border:1px solid #E4D9FF; background:linear-gradient(180deg,#FFFFFF 0%,#FAF7FF 100%); box-shadow:0 22px 54px rgba(72,42,150,0.10)">
      <p data-layer-id="feature-title" style="position:absolute; left:44px; top:40px; width:848px; height:50px; color:#2B1A54; font:700 36px/50px 'PingFang SC','Microsoft YaHei',sans-serif">这套卡片，改字就能发</p>
      <p data-layer-id="feature-desc" style="position:absolute; left:44px; top:100px; width:848px; height:36px; color:#8A7DA8; font:400 22px/36px 'PingFang SC','Microsoft YaHei',sans-serif">双击任意文字直接改，右侧面板可调颜色、字号与样式</p>

      <div data-layer-id="step1-bg" style="position:absolute; left:44px; top:178px; width:264px; height:196px; border-radius:20px; background:linear-gradient(160deg,#F3ECFF,#FFFFFF); border:1px solid #E6DBFF">
        <div data-layer-id="step1-num-bg" style="position:absolute; left:24px; top:22px; width:54px; height:54px; border-radius:16px; background:linear-gradient(135deg,#7B4FE0,#A583F5)">
          <p data-layer-id="step1-num" style="position:absolute; left:0; top:10px; width:54px; height:34px; text-align:center; color:#FFFFFF; font:800 24px/34px 'PingFang SC','Microsoft YaHei',sans-serif">01</p>
        </div>
        <h3 data-layer-id="step1-title" style="position:absolute; left:24px; top:96px; width:216px; height:40px; color:#2B1A54; font:700 28px/40px 'PingFang SC','Microsoft YaHei',sans-serif">定选题</h3>
        <p data-layer-id="step1-body" style="position:absolute; left:24px; top:140px; width:216px; height:42px; color:#776A97; font:400 20px/1.4 'PingFang SC','Microsoft YaHei',sans-serif">先锁定人群与痛点</p>
      </div>

      <div data-layer-id="step2-bg" style="position:absolute; left:336px; top:178px; width:264px; height:196px; border-radius:20px; background:linear-gradient(160deg,#F3ECFF,#FFFFFF); border:1px solid #E6DBFF">
        <div data-layer-id="step2-num-bg" style="position:absolute; left:24px; top:22px; width:54px; height:54px; border-radius:16px; background:linear-gradient(135deg,#7B4FE0,#A583F5)">
          <p data-layer-id="step2-num" style="position:absolute; left:0; top:10px; width:54px; height:34px; text-align:center; color:#FFFFFF; font:800 24px/34px 'PingFang SC','Microsoft YaHei',sans-serif">02</p>
        </div>
        <h3 data-layer-id="step2-title" style="position:absolute; left:24px; top:96px; width:216px; height:40px; color:#2B1A54; font:700 28px/40px 'PingFang SC','Microsoft YaHei',sans-serif">出文案</h3>
        <p data-layer-id="step2-body" style="position:absolute; left:24px; top:140px; width:216px; height:42px; color:#776A97; font:400 20px/1.4 'PingFang SC','Microsoft YaHei',sans-serif">让 AI 按结构填内容</p>
      </div>

      <div data-layer-id="step3-bg" style="position:absolute; left:628px; top:178px; width:264px; height:196px; border-radius:20px; background:linear-gradient(160deg,#F3ECFF,#FFFFFF); border:1px solid #E6DBFF">
        <div data-layer-id="step3-num-bg" style="position:absolute; left:24px; top:22px; width:54px; height:54px; border-radius:16px; background:linear-gradient(135deg,#7B4FE0,#A583F5)">
          <p data-layer-id="step3-num" style="position:absolute; left:0; top:10px; width:54px; height:34px; text-align:center; color:#FFFFFF; font:800 24px/34px 'PingFang SC','Microsoft YaHei',sans-serif">03</p>
        </div>
        <h3 data-layer-id="step3-title" style="position:absolute; left:24px; top:96px; width:216px; height:40px; color:#2B1A54; font:700 28px/40px 'PingFang SC','Microsoft YaHei',sans-serif">排好版</h3>
        <p data-layer-id="step3-body" style="position:absolute; left:24px; top:140px; width:216px; height:42px; color:#776A97; font:400 20px/1.4 'PingFang SC','Microsoft YaHei',sans-serif">导出高清图直接发布</p>
      </div>
    </div>

    <p data-layer-id="footer" style="position:absolute; left:72px; top:1190px; width:936px; height:40px; color:#8B7FA8; font:500 22px/40px 'PingFang SC','Microsoft YaHei',sans-serif">爆款图文工坊 · 专属 AI 排版台&emsp;｜&emsp;点击画布元素即可编辑</p>
  </section>

  <section class="slide" data-popost-page="p-ai0000000002" data-popost-name="内页 · 3 步实战流程" data-popost-width="1080" data-popost-height="1350" style="width:1080px; height:1350px; background:linear-gradient(180deg,#FFFFFF 0%,#F5EFFF 100%)">
    <div data-layer-id="p2-top-stripe" style="position:absolute; left:0; top:0; width:1080px; height:12px; background:linear-gradient(90deg,#5B32C6,#7B4FE0 45%,#B99BFF)"></div>
    <div data-layer-id="p2-orb" style="position:absolute; left:720px; top:-160px; width:480px; height:480px; border-radius:50%; background:radial-gradient(circle at 50% 50%,rgba(123,79,224,0.16),rgba(123,79,224,0) 70%)"></div>

    <p data-layer-id="p2-kicker" style="position:absolute; left:72px; top:96px; width:600px; height:36px; color:#7B4FE0; font:700 24px/36px 'PingFang SC','Microsoft YaHei',sans-serif; letter-spacing:3px">AI 实战流程 / 02</p>
    <h2 data-layer-id="p2-title" style="position:absolute; left:72px; top:150px; width:936px; height:90px; color:#21143E; font:800 62px/1.25 'PingFang SC','Microsoft YaHei',sans-serif">3 步跑通 AI 图文流水线</h2>
    <p data-layer-id="p2-subtitle" style="position:absolute; left:72px; top:252px; width:936px; height:44px; color:#6B5D8C; font:400 26px/44px 'PingFang SC','Microsoft YaHei',sans-serif">先搭骨架再填内容，效率与质感同时在线</p>

    <div data-layer-id="p2-card1" style="position:absolute; left:72px; top:342px; width:936px; height:244px; border-radius:26px; border:1px solid #E4D9FF; background:linear-gradient(100deg,#FFFFFF,#F8F3FF); box-shadow:0 14px 36px rgba(72,42,150,0.08)">
      <div data-layer-id="p2-num1-bg" style="position:absolute; left:36px; top:56px; width:92px; height:92px; border-radius:26px; background:linear-gradient(135deg,#7B4FE0,#AD8BF8)">
        <p data-layer-id="p2-num1" style="position:absolute; left:0; top:23px; width:92px; height:46px; text-align:center; color:#FFFFFF; font:800 40px/46px 'PingFang SC','Microsoft YaHei',sans-serif">1</p>
      </div>
      <h3 data-layer-id="p2-h1" style="position:absolute; left:164px; top:44px; width:720px; height:48px; color:#2B1A54; font:700 36px/48px 'PingFang SC','Microsoft YaHei',sans-serif">定主题：把大话题切成小场景</h3>
      <p data-layer-id="p2-p1" style="position:absolute; left:164px; top:104px; width:720px; height:104px; color:#665984; font:400 26px/1.6 'PingFang SC','Microsoft YaHei',sans-serif">不要写「AI 教程」，改写「上班族用 AI 十分钟做出周报封面」，越具体越容易引发收藏。</p>
    </div>

    <div data-layer-id="p2-card2" style="position:absolute; left:72px; top:618px; width:936px; height:244px; border-radius:26px; border:1px solid #E4D9FF; background:linear-gradient(100deg,#FFFFFF,#F8F3FF); box-shadow:0 14px 36px rgba(72,42,150,0.08)">
      <div data-layer-id="p2-num2-bg" style="position:absolute; left:36px; top:56px; width:92px; height:92px; border-radius:26px; background:linear-gradient(135deg,#7B4FE0,#AD8BF8)">
        <p data-layer-id="p2-num2" style="position:absolute; left:0; top:23px; width:92px; height:46px; text-align:center; color:#FFFFFF; font:800 40px/46px 'PingFang SC','Microsoft YaHei',sans-serif">2</p>
      </div>
      <h3 data-layer-id="p2-h2" style="position:absolute; left:164px; top:44px; width:720px; height:48px; color:#2B1A54; font:700 36px/48px 'PingFang SC','Microsoft YaHei',sans-serif">出结构：一屏只讲一个结论</h3>
      <p data-layer-id="p2-p2" style="position:absolute; left:164px; top:104px; width:720px; height:104px; color:#665984; font:400 26px/1.6 'PingFang SC','Microsoft YaHei',sans-serif">先写标题与分点，再让 AI 扩写细节；每屏控制在一句话结论加一句解释，阅读负担最低。</p>
    </div>

    <div data-layer-id="p2-card3" style="position:absolute; left:72px; top:894px; width:936px; height:244px; border-radius:26px; border:1px solid #E4D9FF; background:linear-gradient(100deg,#FFFFFF,#F8F3FF); box-shadow:0 14px 36px rgba(72,42,150,0.08)">
      <div data-layer-id="p2-num3-bg" style="position:absolute; left:36px; top:56px; width:92px; height:92px; border-radius:26px; background:linear-gradient(135deg,#7B4FE0,#AD8BF8)">
        <p data-layer-id="p2-num3" style="position:absolute; left:0; top:23px; width:92px; height:46px; text-align:center; color:#FFFFFF; font:800 40px/46px 'PingFang SC','Microsoft YaHei',sans-serif">3</p>
      </div>
      <h3 data-layer-id="p2-h3" style="position:absolute; left:164px; top:44px; width:720px; height:48px; color:#2B1A54; font:700 36px/48px 'PingFang SC','Microsoft YaHei',sans-serif">做视觉：统一配色与字号层级</h3>
      <p data-layer-id="p2-p3" style="position:absolute; left:164px; top:104px; width:720px; height:104px; color:#665984; font:400 26px/1.6 'PingFang SC','Microsoft YaHei',sans-serif">主色只用一种，标题与正文拉开字号差距；在这个画布里点中任意元素就能直接换色换字号。</p>
    </div>

    <p data-layer-id="p2-footer" style="position:absolute; left:72px; top:1190px; width:936px; height:40px; color:#8B7FA8; font:500 22px/40px 'PingFang SC','Microsoft YaHei',sans-serif">爆款图文工坊 · 专属 AI 排版台&emsp;｜&emsp;第 2 / 3 页</p>
  </section>

  <section class="slide" data-popost-page="p-ai0000000003" data-popost-name="内页 · 可复制提示词" data-popost-width="1080" data-popost-height="1350" style="width:1080px; height:1350px; background:linear-gradient(150deg,#F2EAFF 0%,#FFFFFF 56%,#F7F2FF 100%)">
    <div data-layer-id="p3-top-stripe" style="position:absolute; left:0; top:0; width:1080px; height:12px; background:linear-gradient(90deg,#5B32C6,#7B4FE0 45%,#B99BFF)"></div>
    <div data-layer-id="p3-orb" style="position:absolute; left:-160px; top:880px; width:480px; height:480px; border-radius:50%; background:radial-gradient(circle at 50% 50%,rgba(123,79,224,0.14),rgba(123,79,224,0) 70%)"></div>

    <p data-layer-id="p3-kicker" style="position:absolute; left:72px; top:96px; width:600px; height:36px; color:#7B4FE0; font:700 24px/36px 'PingFang SC','Microsoft YaHei',sans-serif; letter-spacing:3px">可复制模板 / 03</p>
    <h2 data-layer-id="p3-title" style="position:absolute; left:72px; top:150px; width:936px; height:90px; color:#21143E; font:800 62px/1.25 'PingFang SC','Microsoft YaHei',sans-serif">一张卡，直接拿去用</h2>
    <p data-layer-id="p3-subtitle" style="position:absolute; left:72px; top:252px; width:936px; height:44px; color:#6B5D8C; font:400 26px/44px 'PingFang SC','Microsoft YaHei',sans-serif">把下面这段提示词换成你的主题，即可批量产出干货卡</p>

    <div data-layer-id="p3-prompt-card" style="position:absolute; left:72px; top:340px; width:936px; height:470px; border-radius:30px; background:linear-gradient(155deg,#291B4D 0%,#4A2E96 100%); box-shadow:0 24px 52px rgba(45,25,100,0.22)">
      <p data-layer-id="p3-prompt-label" style="position:absolute; left:48px; top:40px; width:840px; height:36px; color:#CBB6FF; font:700 22px/36px 'PingFang SC','Microsoft YaHei',sans-serif; letter-spacing:2px">PROMPT · 直接复制</p>
      <p data-layer-id="p3-prompt-body" style="position:absolute; left:48px; top:100px; width:840px; height:310px; color:#FFFFFF; font:500 32px/1.65 'PingFang SC','Microsoft YaHei',sans-serif">你是小红书爆款图文编辑。请把「{主题}」拆成 5 个高价值要点，每点不超过 20 字，语气口语化、有反差感，并给出 3 个封面标题和 1 句收藏引导。</p>
    </div>

    <div data-layer-id="p3-check-card" style="position:absolute; left:72px; top:850px; width:936px; height:276px; border-radius:26px; border:1px solid #E4D9FF; background:linear-gradient(180deg,#FFFFFF,#FAF7FF); box-shadow:0 14px 36px rgba(72,42,150,0.08)">
      <h3 data-layer-id="p3-check-title" style="position:absolute; left:44px; top:34px; width:848px; height:50px; color:#2B1A54; font:700 36px/50px 'PingFang SC','Microsoft YaHei',sans-serif">发布前 3 秒自检</h3>
      <p data-layer-id="p3-check-1" style="position:absolute; left:44px; top:104px; width:848px; height:42px; color:#5D5080; font:400 28px/42px 'PingFang SC','Microsoft YaHei',sans-serif">① 封面一句话说清收益</p>
      <p data-layer-id="p3-check-2" style="position:absolute; left:44px; top:152px; width:848px; height:42px; color:#5D5080; font:400 28px/42px 'PingFang SC','Microsoft YaHei',sans-serif">② 每屏只讲一个点</p>
      <p data-layer-id="p3-check-3" style="position:absolute; left:44px; top:200px; width:848px; height:42px; color:#5D5080; font:400 28px/42px 'PingFang SC','Microsoft YaHei',sans-serif">③ 结尾给一个收藏理由</p>
    </div>

    <p data-layer-id="p3-footer" style="position:absolute; left:72px; top:1190px; width:936px; height:40px; color:#8B7FA8; font:500 22px/40px 'PingFang SC','Microsoft YaHei',sans-serif">爆款图文工坊 · 专属 AI 排版台&emsp;｜&emsp;第 3 / 3 页</p>
  </section>
</body>
</html>
`;
