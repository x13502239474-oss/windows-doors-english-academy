# Windows & Doors English Academy
## 门窗行业英语学习平台

一个完全独立、无需后端、无需注册的个人门窗行业英语学习平台。全站固定使用**美式英语**发音与音标；学习数据保存在本机浏览器，可导出备份；静态构建直接部署在 GitHub Pages。

- 线上地址：https://x13502239474-oss.github.io/windows-doors-english-academy/
- 仓库：https://github.com/x13502239474-oss/windows-doors-english-academy

---

## 一、已实现内容

| 模块 | 内容 |
| --- | --- |
| 首页 Dashboard | 每日目标进度（20 词）、连续学习天数、累计/掌握/待复习统计、今日推荐词、最近学习与收藏、8 个专项入口、11 类掌握率、长期成长路径、最近阅读 |
| 专业词典 | **514 条**行业词条，11 个分类；英汉搜索、分类/难度/状态筛选、三种排序、随机抽词、收藏、掌握状态、美式音标、单词与例句发音、详情与相关词跳转 |
| 学习中心 | 单词卡片（A—Z 顺序 / 随机 / 全词库搜索跳转 / 翻面）、英汉测试、汉英测试、拼写测试、听力辨词、随机抽词、专项学习、混合测试（多分类自选）、待复习模式；全部模式真实判题并记录错题与正确率 |
| 专业知识 | **15 篇**专题、**60 个**章节，含中文讲解、英文术语、专业语境、13 种技术图解 SVG、关联词汇与专题跳转 |
| 专业阅读 | **12 篇**行业英文材料（目录/技术说明/安装手册/数据表/报价单/检测报告等），中英对照、术语点击释义、重点句型解析、朗读、**36 道**理解题、完成记录 |
| 商务实战 | **15 个**场景、**121 句**对话、重点表达、可复制英文模板、场景词汇、商务表达收藏夹、学习记录 |
| 学习档案 | 30 天学习曲线、分类掌握率、测试正确率、阅读/商务完成度、错题本、间隔重复、收藏管理、导入导出、重置（二次确认）、美式语音设置 |
| 发音 | 仅 SpeechSynthesis 的 **en-US** 语音；无可用美式语音时明确提示并给出安装指引，绝不静默改用其他口音 |
| 数据 | LocalStorage 自动保存；词库与用户数据分离；JSON 导出/校验导入（合并或覆盖）；重置需二次确认 |
| 移动端 | 底部导航 +「更多」抽屉，iPhone Safari 适配，安全区适配，6 种尺寸实测零横向溢出 |

技术栈：React 18 + TypeScript + Vite 5 + Tailwind CSS 3 + Lucide React + React Router 6（HashRouter）。视觉系统为建筑工业风格：暖白/石墨黑/建筑蓝/暖铜，全部插图为内置技术线稿 SVG，不依赖外部图片或付费 API。

---

## 二、第二轮优化（本轮）

1. **全站统一美式英语**
   - 删除全部英式音标字段与英式发音按钮；`src/data/usIpa.ts` 由 CMU 发音词典生成 514 条 General American 音标（含主重音 `ˈ` 与次重音 `ˌ`）。
   - 历史数据里残留的英式记号（`ɜː ɒ əʊ iː uː ɑː (r)` 等）在生成阶段统一归一化为美式写法（`ɝ ɑ oʊ i u ɑ r`），实测文件内英式符号为 0。
   - `useSpeech` 只挑选 `en-US` 语音：优先 Google US English / Microsoft Aria、Jenny 等，其次系统本地语音；一条都没有时返回明确错误，不降级到其他口音。

2. **单词卡片成为核心学习入口**
   - 默认按英文词头 A—Z 排序（不区分大小写；专业短语按完整英文名排序；数字开头的词条排在字母之后，保证第一张是 A 开头的词）。
   - 模式切换：A—Z 顺序 / 随机（每轮重新打乱，避免连续重复），页面显示 `A—Z · 001/514`、掌握数、待复习数与进度条。
   - 卡片上方常驻全词库搜索：英文、中文、解释与例句均可匹配，按「完全命中 → 前缀 → 包含 → 中文 → 释义/例句」排序，点击结果直接跳到对应卡片；跨分类时自动切换到全词库范围；无结果有明确提示。

3. **修复卡片翻面遮挡按钮（根因 + 修法）**
   - 根因：旧实现用 3D 翻转，正反面 `position:absolute; inset:0`，容器高度只由正面撑开；背面内容更高时溢出到容器之外，覆盖了下方操作区，且 `overflow:hidden` 把溢出部分裁掉，按钮既被覆盖又无法点击。
   - 修法：改为**单面渲染 + 自然高度**。同一时刻只挂载正面或背面，容器高度随内容自适应；操作区是卡片之后独立的布局块（`gap` 实测 ≥ 0px），不再有绝对定位、`perspective`、`backface-visibility` 与固定高度。翻面只做 340ms 的轻微 `rotateX` 入场动画，不改变父容器高度约束，因此不会出现按钮被遮挡或点击失效。

4. **英文例句统一为可读的正文字体**
   - 新增 `.example-en` / `.example-cn` / `.font-example`：`Inter, "Helvetica Neue", Arial, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif`。
   - 例句 15–16px、行高 1.85、字重 400、`overflow-wrap: anywhere`；中文翻译 13–13.5px、行高 1.8、灰色。中文释义改为无衬线，单词主体与页面标题保留衬线以维持编辑设计感。
   - 全站不再有手写体、花体、装饰衬线用于英文例句。

5. **界面重做**：深色编辑式首页（蓝图线稿 + 今日词条）、卡片式学习台、词典筛选面板、知识/阅读/商务的统一排版语言、移动端信息层级重排（桌面导航在 ≥1024px 生效，1024px 以下使用底部导航，避免 768px 处导航挤压溢出）。

6. **移动端修复（实测发现）**
   - 768×1024 时桌面导航溢出 40px → 导航断点由 `md` 调整为 `lg`，`px-6/xl:px-10` 自适应。
   - 手机端「上一个」按钮只有图标、无可见文字与可访问名称 → 补 `上一张` 文案与 `aria-label`。
   - 词典搜索框放大镜与占位文字重叠（`.field` 的 padding 覆盖了工具类）→ 改为 `!pl-11 !pr-10`。
   - 筛选条、模式条、档案标签条在窄屏被裁切 → 保留横向滚动并加右侧渐隐提示，桌面端改为换行。
   - 路由切换不回到顶部 → 增加 `ScrollToTop`。
   - 学习页/档案页头部的「今日学习量」在手机上堆叠出大片留白 → 小屏隐藏，仅在 ≥640px 显示。
   - 卡片操作区在 iPhone SE（375×667）与横屏（844×390）下的可见性由自动化脚本逐按钮核验。

---

## 三、项目目录结构

```
windows-doors-english-academy/
├── .github/workflows/deploy.yml     # GitHub Pages 自动部署
├── .env.example                     # 可选 base 路径配置
├── index.html
├── package.json
├── vite.config.ts                   # 生产 base 路径、HashRouter 配套配置
├── tailwind.config.js / postcss.config.js / tsconfig*.json
├── public/favicon.svg
├── scripts/
│   ├── validate-data.ts             # 词库/内容一致性检查
│   ├── generate-us-ipa.ts           # 由 CMU 词典生成美式音标（写入 src/data/usIpa.ts）
│   ├── e2e-check.mjs                # Chrome CDP 端到端 + 响应式 + 按钮遮挡检查
│   └── capture.mjs                  # 多尺寸截图（人工目视检查用）
└── src/
    ├── main.tsx / App.tsx / index.css
    ├── types.ts                     # 全部领域类型定义
    ├── data/
    │   ├── categories.ts            # 11 个分类元数据
    │   ├── index.ts                 # 词库合并、去重、A—Z 排序、查询辅助
    │   ├── usIpa.ts                 # 514 条美式音标（自动生成，勿手改）
    │   ├── vocab-1.ts               # 产品结构 / 型材材料 / 密封材料（147 条）
    │   ├── vocab-2.ts               # 五金 / 玻璃 / 性能（148 条）
    │   ├── vocab-3.ts               # 生产加工 / 安装施工 / 参数检测（133 条）
    │   ├── vocab-4.ts               # 外贸商务 / 日常沟通（86 条）
    │   ├── knowledge.ts             # 15 篇专业知识文章
    │   ├── readings.ts              # 12 篇行业阅读材料
    │   └── businessScenarios.ts     # 15 个商务场景
    ├── hooks/useSpeech.ts           # en-US 语音选择与兼容处理
    ├── store/UserStore.tsx          # LocalStorage、间隔重复、导入导出
    ├── components/
    │   ├── Layout.tsx               # 桌面主导航 / 移动底部导航 / 页脚
    │   ├── Blueprint.tsx            # 13 种技术图解 SVG + 首页蓝图
    │   └── ui.tsx                   # 通用 UI 组件
    └── pages/
        ├── Dashboard.tsx / Dictionary.tsx / WordDetail.tsx
        ├── Learning.tsx / Knowledge.tsx / Reading.tsx
        ├── Business.tsx / Progress.tsx
```

数据规模：**514 个词头**（去重后），难度分布 Beginner 154 / Intermediate 234 / Advanced 126；11 个分类均覆盖。

---

## 四、本地运行

需要 Node.js 18+（推荐 20/22）。

```bash
cd windows-doors-english-academy
npm install
npm run dev          # 开发服务器，默认 http://localhost:5173
npm run build        # 类型检查 + 生产构建，输出到 dist/
npm run preview      # 预览生产构建
```

本地预览若使用生产 base 路径，访问地址为 `http://localhost:4173/windows-doors-english-academy/`。

---

## 五、GitHub Pages 部署

仓库已配置 Actions 自动部署，推送到 `main` 即触发：

1. 仓库 Settings → Pages → Source 选择 **GitHub Actions**。
2. `git push origin main`，工作流执行 `npm ci && npm run build` 并注入 `VITE_BASE_PATH=/<仓库名>/`。
3. 访问 `https://<用户名>.github.io/<仓库名>/`。

**为什么刷新不会 404**：应用使用 HashRouter，路由都在 `#` 之后，刷新时始终请求站点根路径；CSS/JS 使用 Vite base 生成的子路径绝对地址，已实测 200。

**手动发布**：`VITE_BASE_PATH=/windows-doors-english-academy/ npm run build`，把 `dist/` 推到 `gh-pages` 分支并在 Pages 中选择该分支。

---

## 六、后续添加词汇 / 内容

**添加词条**：编辑 `src/data/vocab-1.ts` ～ `vocab-4.ts` 中对应分类的数组，复制任意一条对象的结构：

```ts
{
  en: 'Weep Hole',                 // 唯一英文词头（大小写不敏感，不可重复）
  pos: 'n.',                       // n. / v. / adj. / phrase / abbr.
  cn: '排水孔',                     // 中文释义
  enDef: 'A small opening that lets water drain out.',  // 简单英文解释
  context: '设在窗框底部，用于排出进入框腔的雨水。',        // 中文专业语境
  example: 'Weep holes must remain clear.',             // 行业英文例句
  exampleCn: '排水孔必须保持畅通。',                      // 例句中文翻译
  category: 'installation',        // 11 个分类 key 之一
  difficulty: 'intermediate',      // beginner / intermediate / advanced
  related: ['Drainage', 'Frame Fixing'],  // 已存在的英文词头，2-5 个
},
```

音标不再手写：新词保存后执行下面的命令，脚本会从 CMU 词典生成美式音标并写入 `src/data/usIpa.ts`；短语按单词拼接，句子的卡片会显示「整句表达 · 美式朗读」。

```bash
npx esbuild scripts/generate-us-ipa.ts --bundle --platform=node --format=esm --outfile=/tmp/gen-ipa.mjs
node /tmp/gen-ipa.mjs
```

**添加知识文章**：编辑 `src/data/knowledge.ts`，`id` 唯一，`diagram` 从 13 种内置图解中选择，`relatedWords` 必须是词库中存在的词头。

**添加阅读材料 / 商务场景**：分别编辑 `src/data/readings.ts` 与 `src/data/businessScenarios.ts`。`highlights` 中的术语必须真实出现在英文原文中；`quiz.answer` 是选项下标（从 0 开始）。

**更新后校验**：

```bash
npx esbuild scripts/validate-data.ts --bundle --platform=node --format=esm --outfile=/tmp/wdea-validate.mjs
node /tmp/wdea-validate.mjs
npm run build
```

词库是静态文件；用户学习记录保存在 LocalStorage 的 `wdea.userdata.v1` 键中。**本轮没有改动用户数据结构**，旧记录可直接沿用；更新词库、重新部署都不会清空学习记录。

---

## 七、测试结果（本轮实际执行）

| 检查项 | 结果 |
| --- | --- |
| `npm run build`（tsc + Vite 生产构建） | 通过，无错误；JS 658.94 kB（gzip 245.36 kB），CSS 42.93 kB（gzip 9.08 kB） |
| 数据一致性脚本 | 514 词、15 文章、12 材料、15 场景；重复词头 0、缺失字段 0、无效关联词 0；A—Z 排序校验通过 |
| 音标检查 | 514 条均有美式音标（4 条整句按设计显示朗读提示）；英式符号残留 0 |
| 端到端交互（Chrome CDP） | **42 项全部通过**（见下） |
| 响应式 | 360×800、375×667、390×844、430×932、768×1024、844×390、1366×768 × 15 个页面 = 105 次检测，横向溢出 0 |
| 按钮遮挡 | 360/390/844×390/1366 四种尺寸下逐个滚动到视野中央，用 `elementFromPoint` 命中检测；遮挡、超出视口、低于 40×40 的按钮均为 0 |
| 控制台 | 无错误 |

端到端覆盖项（`node scripts/e2e-check.mjs`，需先 `npm run preview -- --host 127.0.0.1 --port 4173`）：
首页渲染与今日入口、详情页无英式音标、发音按钮全为美式、音标为美式体系、例句字体与行高、顺序模式从 A 开始、卡片序号、A—Z 递增、上一个、随机切换、随机无连续重复、切回顺序、英文搜索跳转、中文搜索跳转、无结果提示、正面按钮无遮挡、翻面、翻面后按钮无遮挡、操作区不重叠、翻面后收藏/掌握/待复习、背面切下一张、切词回正面、连续快速翻转后仍可点、多尺寸零溢出、四种尺寸背面按钮全部可点、底部导航固定与安全区、测试判题与记录、刷新后数据保留、旧数据结构兼容、阅读完成记录、商务句型收藏、全站无英式残留、无控制台错误。

---

## 八、功能验收清单

**本轮完成**

- [x] 全站只保留美式英语发音，英式音标/按钮/切换全部移除
- [x] 无可用美式语音时明确提示，不静默降级
- [x] 卡片默认 A—Z 排序，第一张为 A 开头词条
- [x] 顺序 / 随机两种模式，进度数字与词库一致，可随时切换
- [x] 卡片内搜索英文/中文/短语，点击跳转，跨分类自动定位，无结果有提示
- [x] 翻面后所有按钮可见可点（含 iPhone SE 与横屏），操作区独立于卡片
- [x] 收藏 / 掌握 / 待复习 / 跳过 / 完整释义 / 发音 全部有真实功能并持久化
- [x] 英文例句统一无衬线正文字体，中英层次清晰，长句正常换行
- [x] 首页、卡片、词典、知识、阅读、商务、档案设计语言统一
- [x] 7 种尺寸 × 15 个页面零横向溢出，触控目标 ≥ 40×40
- [x] 现有 514 词、例句、收藏、掌握、待复习、阅读与商务记录全部保留
- [x] 导入导出、重置、GitHub Pages 配置保持可用
- [x] 生产构建与 42 项端到端检查通过

**需要注意**

- 发音依赖设备已安装的 en-US 语音包；Chrome/Edge 通常自带，iOS 需在「设置 → 辅助功能 → 朗读内容 → 声音」中下载美式英语。没有语音时界面会提示，不会改用其他口音。
- 学习数据只在当前浏览器本地；换设备前请在「学习档案 → 数据备份」导出。
- 知识文章中的示例参数均标注为示例/待确认，不作为产品事实；具体项目参数与认证请以供应商正式技术文件为准。
