# Windows & Doors English Academy
## 门窗行业英语学习平台

一个完全独立、无需后端、无需注册的个人门窗行业英语学习平台。数据全部保存在本机浏览器，可导出备份；静态构建可直接部署到 GitHub Pages。

---

## 一、已实现内容

| 模块 | 内容 |
| --- | --- |
| 首页 Dashboard | 每日目标进度（20 词）、连续学习天数、累计/掌握/待复习统计、今日推荐词、最近学习与收藏、8 个专项入口、11 类掌握率、长期成长路径、最近阅读 |
| 专业词典 | **514 条**行业词条，11 个分类；英汉搜索、分类/难度/状态筛选、三种排序、随机抽词、收藏、掌握状态、英美音标、单词与例句发音、详情与相关词跳转 |
| 学习中心 | 单词卡片（翻面/键盘操作）、英汉测试、汉英测试、拼写测试、听力辨词、随机抽词、专项学习、混合测试（多分类自选）、待复习模式；全部模式真实判题并记录错题与正确率 |
| 专业知识 | **15 篇**专题、**60 个**章节，含中文讲解、英文术语、专业语境、13 种技术图解 SVG、关联词汇与专题跳转 |
| 专业阅读 | **12 篇**行业英文材料（目录/技术说明/安装手册/数据表/报价单/检测报告等），中英对照、蓝色术语点击释义、重点句型解析、朗读、**36 道**理解题、完成记录 |
| 商务实战 | **15 个**场景、**121 句**对话、重点表达、可复制英文模板、场景词汇、商务表达收藏夹、学习记录 |
| 学习档案 | 30 天学习曲线、分类掌握率、测试正确率、阅读/商务完成度、错题本、间隔重复说明、收藏管理、导入导出、重置（二次确认）、发音设置 |
| 发音 | 浏览器 SpeechSynthesis API，英式/美式口音、可选系统语音、例句朗读、重复播放、不可用时有明确提示且不报错 |
| 数据 | LocalStorage 自动保存；词库与用户数据分离；JSON 导出/校验导入（合并或覆盖）；重置需二次确认 |
| 移动端 | 底部导航 +「更多」抽屉，iPhone Safari 适配，安全区适配，无横向溢出 |

技术栈：React 18 + TypeScript + Vite 5 + Tailwind CSS 3 + Lucide React + React Router 6（HashRouter）。视觉系统为建筑工业风格：暖白/石墨黑/建筑蓝/金属银，全部插图为内置技术线稿 SVG，不依赖外部图片或付费 API。

---

## 二、项目目录结构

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
│   └── e2e-check.mjs                # Chrome CDP 端到端检查
└── src/
    ├── main.tsx / App.tsx / index.css
    ├── types.ts                     # 全部领域类型定义
    ├── data/
    │   ├── categories.ts            # 11 个分类元数据
    │   ├── index.ts                 # 词库合并、去重、查询辅助
    │   ├── vocab-1.ts               # 产品结构 / 型材材料 / 密封材料（147 条）
    │   ├── vocab-2.ts               # 五金 / 玻璃 / 性能（148 条）
    │   ├── vocab-3.ts               # 生产加工 / 安装施工 / 参数检测（133 条）
    │   ├── vocab-4.ts               # 外贸商务 / 日常沟通（86 条）
    │   ├── knowledge.ts             # 15 篇专业知识文章
    │   ├── readings.ts              # 12 篇行业阅读材料
    │   └── businessScenarios.ts     # 15 个商务场景
    ├── hooks/useSpeech.ts           # 语音合成封装与兼容处理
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

## 三、本地运行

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

## 四、上传到 GitHub

```bash
git init
git add .
git commit -m "Initial commit: Windows & Doors English Academy"
git branch -M main
git remote add origin https://github.com/<你的用户名>/windows-doors-english-academy.git
git push -u origin main
```

在 GitHub 网页端创建仓库时建议：**不要**勾选 README / .gitignore / License 初始化，避免首次推送冲突。仓库名若不是 `windows-doors-english-academy`，无需改代码——Actions 会自动按仓库名注入 base 路径；本地构建可设置 `VITE_BASE_PATH=/你的仓库名/`。

---

## 五、GitHub Pages 部署

**推荐：GitHub Actions（仓库已包含配置文件）**

1. 仓库页面 → Settings → Pages → Build and deployment → Source 选择 **GitHub Actions**。
2. 推送 `main` 分支（或在 Actions 页手动运行 `Deploy to GitHub Pages`）。
3. 构建脚本会执行 `npm ci && npm run build`，并注入 `VITE_BASE_PATH=/<仓库名>/`。
4. 完成后访问 `https://<用户名>.github.io/<仓库名>/`。

**手动方式（不依赖 Actions）**

```bash
VITE_BASE_PATH=/windows-doors-english-academy/ npm run build
# 将 dist/ 内容推送到 gh-pages 分支，并在 Settings → Pages → Source 选择该分支
```

**为什么刷新不会 404**：应用使用 HashRouter，所有页面路由都在 `#` 之后，浏览器刷新时始终请求站点根路径，不会向 GitHub Pages 请求不存在的子路径。CSS/JS 资源使用 Vite base 生成的绝对子路径，已实测可正常加载。

---

## 六、后续添加词汇 / 内容

**添加词条**：编辑 `src/data/vocab-1.ts` ～ `vocab-4.ts` 中对应分类的数组，复制任意一条对象的结构，填写全部字段：

```ts
{
  en: 'Weep Hole',                 // 唯一英文词头（大小写不敏感，不可重复）
  ipaUk: '/ˈwiːp həʊl/',           // 英式音标；短语可写 ''
  ipaUs: '/ˈwiːp hoʊl/',           // 美式音标；取不到写 ''
  pos: 'n.',                       // n. / v. / adj. / phrase / abbr.
  cn: '排水孔',                     // 中文释义
  enDef: 'A small opening that lets water drain out.',  // 简单英文解释
  context: '设在窗框底部...',         // 中文专业语境
  example: 'Weep holes must remain clear.',             // 行业英文例句
  exampleCn: '排水孔必须保持畅通。',                      // 例句中文翻译
  category: 'installation',        // 11 个分类 key 之一
  difficulty: 'intermediate',      // beginner / intermediate / advanced
  related: ['Drainage', 'Frame Fixing'],  // 已存在的英文词头，2-5 个
},
```

**添加知识文章**：编辑 `src/data/knowledge.ts`，沿用现有对象结构，`id` 必须唯一，`diagram` 从 13 种内置图解中选择，`relatedWords` 必须是词库中存在的词头。

**添加阅读材料 / 商务场景**：分别编辑 `src/data/readings.ts` 与 `src/data/businessScenarios.ts`。阅读材料的 `highlights` 中的术语必须真实出现在英文原文中；`quiz.answer` 是选项下标（从 0 开始）。

**更新后校验**：

```bash
npx esbuild scripts/validate-data.ts --bundle --platform=node --format=esm --outfile=/tmp/wdea-validate.mjs
node /tmp/wdea-validate.mjs
npm run build
```

词库是静态文件；用户学习记录保存在浏览器 LocalStorage 的 `wdea.userdata.v1` 键中。更新词库、重新部署都不会清空学习记录。

---

## 七、测试结果（本次实际执行）

| 检查项 | 结果 |
| --- | --- |
| `npm run build`（tsc + Vite 生产构建） | 通过，无错误；JS 631.95 kB（gzip 235.84 kB），CSS 32.49 kB（gzip 7.11 kB） |
| 数据一致性脚本 | 514 词、15 文章、12 材料、15 场景；重复词头 0、缺失字段 0、无效关联词 0 |
| 生产预览资源 | 子路径下 HTML/CSS/JS 均返回 200；HashRouter 路由刷新正常 |
| 无头浏览器逐页渲染 | 11 条主要路由均正确渲染出对应标题 |
| 端到端交互（Chrome CDP） | **33 项全部通过**：搜索过滤、词条详情、卡片翻面/收藏、五种测试模式判题、答题持久化与刷新保留、阅读答题完成记录、商务句型收藏、11 个移动端页面零横向溢出 |
| 标准/参数核查 | 未使用虚构标准号、限值或未经核实的检测数值；示例参数均在语境中说明为待确认/示例 |

端到端测试命令（需先启动 preview）：`node scripts/e2e-check.mjs`。脚本会在临时目录启动独立 Chrome，不影响日常浏览器数据。

---

## 八、功能验收清单

**已完成**

- [x] 独立项目、独立目录，未依赖任何既有学习网站
- [x] 首页全部统计、进度、推荐、最近记录、专项入口、成长路径
- [x] 514 条专业词汇，11 个分类，含音标、发音、例句、语境、关联词
- [x] 词典搜索、筛选、排序、随机抽词、收藏、掌握状态、详情跳转
- [x] 卡片 + 英汉 + 汉英 + 拼写 + 听力 + 随机 + 专项 + 混合 + 复习模式，真实判题
- [x] 15 篇知识专题 + 技术图解；12 篇阅读材料 + 术语释义 + 理解题；15 个商务场景 + 模板 + 收藏夹
- [x] 发音（英式/美式/语音选择/例句朗读/兼容提示）
- [x] 错题本、间隔重复、手动掌握状态、学习档案与 30 天曲线
- [x] LocalStorage 自动保存、JSON 导出/校验导入、合并/覆盖、二次确认重置
- [x] 桌面导航 + 移动底部导航，iPhone 无横向溢出
- [x] Vite base 路径、HashRouter、GitHub Actions 自动部署配置
- [x] 生产构建、数据校验、端到端测试全部通过

**需要注意 / 后续可选**

- 发音依赖设备/浏览器已安装的英语语音包；部分 Linux 或无语音包环境可能无英语语音，界面会给出提示。
- 学习数据只在当前浏览器本地；清除浏览器数据或更换设备前请先导出备份。
- 词库中的例句与知识文章用于语言学习；具体项目参数、性能等级和认证信息请以供应商正式技术文件为准。
- 若需跨设备同步，可后续接入用户账户与云端存储（当前版本按需求保持无注册、无后端）。
