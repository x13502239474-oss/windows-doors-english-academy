import type { KnowledgeArticle } from '../types';

export const knowledgeArticles: KnowledgeArticle[] = [
  // 1. 门窗的基本结构
  {
    id: 'structure-basics',
    title: '门窗的基本结构',
    titleEn: 'Basic Structure of Windows and Doors',
    category: 'products',
    summary: '从固定框、活动扇、玻璃到五金，认识一扇门窗由哪些部分组成，以及它们各自承担什么作用。',
    readMinutes: 5,
    sections: [
      {
        heading: '把一扇窗想成一个三明治',
        headingEn: 'Think of a Window as a Sandwich',
        body: '第一次接触门窗时，最容易的办法是把它想成生活中熟悉的东西。就像相框由外框、玻璃和内衬组成，一扇窗也可以拆成几个清楚的部分：最外面固定在墙上的框，中间可以打开或关闭的扇，嵌在扇里的玻璃，以及让人能开关的五金件。\n\n这种拆法不是为了背术语，而是为了理解分工。框负责「站住」，扇负责「活动」，玻璃负责「透光和挡风雨」，五金负责「连接和锁住」。任何一扇门窗，无论看起来多复杂，基本都可以放回这四类角色里。\n\n行业里把固定在洞口的部分叫 Window Frame（窗框），把可以活动的部分叫 Window Sash（窗扇）。先记住这两个词，后面几乎所有章节都会用到。',
        terms: [
          { en: 'Window Frame', cn: '窗框', note: '固定在墙体洞口、不随窗扇活动的部分，承担支撑和传力。' },
          { en: 'Window Sash', cn: '窗扇', note: '安装在框内可开启或关闭的部分，用来承载玻璃和五金。' },
          { en: 'Glazing Bead', cn: '玻璃压条', note: '压住玻璃边缘、把玻璃固定在扇上的小条状件。' },
          { en: 'Insulated Glass', cn: '中空玻璃', note: '两片或多片玻璃中间夹气体层组成的玻璃单元。' },
        ],
      },
      {
        heading: '框与扇：谁固定，谁活动',
        headingEn: 'Frame and Sash: Fixed and Moving Parts',
        body: '可以把框想象成门框或窗台的「地基」。它通过固定件与墙体连接，把整扇窗的重量和受到的风力传到建筑结构上。框如果装歪或固定不牢，后面再好的玻璃和五金也会出问题。\n\n扇则是真正被我们操作的部分。根据扇的运动方式，常见窗型有不同的名字：像门一样向内或向外转开的叫 Casement Window（平开窗），沿导轨左右滑动的叫 Sliding Window（推拉窗），既能内倒又能内开的叫 Tilt and Turn Window（内开内倒窗）。不同运动方式决定了铰链、滑轮等五金的选择。\n\n还有一类窗扇完全不动，玻璃直接装在框上，称为固定窗。它在采光和立面上很常见，也提醒我们：并不是每一块玻璃都属于某个可开启的扇。',
        diagram: 'window',
        terms: [
          { en: 'Casement Window', cn: '平开窗', note: '窗扇绕侧边铰链旋转开启的窗型，密封表现通常较好。' },
          { en: 'Sliding Window', cn: '推拉窗', note: '窗扇沿水平轨道滑动开启的窗型，开启时不占室内外空间。' },
          { en: 'Hinge', cn: '铰链', note: '连接框与扇、让扇绕轴转动的五金件。' },
          { en: 'Roller', cn: '滑轮', note: '装在推拉扇底部、沿轨道滚动的部件。' },
        ],
      },
      {
        heading: '玻璃与五金：两条并行的功能线',
        headingEn: 'Glass and Hardware: Two Functional Lines',
        body: '如果说框和扇是骨架，玻璃就是填充在骨架里的「功能面」。它既要透光，又要挡风、挡雨、隔音、保温。现代门窗多用中空玻璃，也就是两片玻璃中间留一层气体，而不是单片玻璃。\n\n五金则是让门窗「听话」的部分。把手、传动器、锁点、铰链、滑轮这些小零件，看起来不起眼，却决定了开启是否顺滑、关闭是否严密。可以说玻璃决定静态性能，五金决定动态体验。\n\n两类部件之间有连接点：玻璃通过密封胶条和压条固定在扇上，五金通过螺钉和连接件装在框扇型材上。这些连接点恰恰是装配中最需要仔细的地方。',
        terms: [
          { en: 'Tempered Glass', cn: '钢化玻璃', note: '经过热处理提高强度、破碎后呈小颗粒的玻璃，常用于安全要求高的部位。' },
          { en: 'Handle', cn: '执手', note: '人直接操作、带动锁点与传动器的把手。' },
          { en: 'Multipoint Lock', cn: '多点锁', note: '沿窗扇高度分布多个锁点、提升密封与防盗能力的锁闭系统。' },
          { en: 'Gasket', cn: '密封胶条', note: '装在框扇之间、通过压缩实现密封的弹性条。' },
        ],
      },
      {
        heading: '把各部分组合起来',
        headingEn: 'Putting All Parts Together',
        body: '真正的一扇门窗，是上述部件在尺寸和公差约束下的组合。型材按尺寸切割、组角成框扇，玻璃按扇的槽口尺寸配置，五金按扇的槽口和安装位置布置，密封材料填满所有可能的缝隙。\n\n理解结构的关键，是从「整体」走到「部件」，再走回「整体」。先能指出框、扇、玻璃、五金各在哪里，再理解它们如何互相配合，最后才能明白为什么某一处出问题会影响整窗的气密、水密或隔音。\n\n后面几篇会沿着这条线索展开：先看铝合金门窗的组成，再看断桥、密封、玻璃和五金 각각的细节。',
      },
    ],
    relatedWords: ['Window Frame', 'Window Sash', 'Casement Window', 'Sliding Window', 'Insulated Glass', 'Glazing Bead', 'Hinge'],
    relatedArticles: ['aluminum-window', 'hardware-system', 'insulated-glass'],
  },

  // 2. 铝合金门窗的组成
  {
    id: 'aluminum-window',
    title: '铝合金门窗的组成',
    titleEn: 'Components of Aluminum Windows and Doors',
    category: 'profiles',
    summary: '认识铝合金门窗以型材为骨架的完整构成，了解型材、隔热条、角部连接与表面处理各自扮演的角色。',
    readMinutes: 5,
    sections: [
      {
        heading: '为什么常用铝合金',
        headingEn: 'Why Aluminum Is Commonly Used',
        body: '可以先把铝合金型材想象成自行车车架：它本身是一根根中空的长条，但组合起来既轻又结实，不容易变形，也不像木材那样吸水膨胀。这就是铝合金门窗被大量使用的原因。\n\n型材是空心的，内部有加强筋和腔室，外部有安装五金和密封胶条的槽口。设计师预先把这些槽口做进截面，工厂才能用统一的零件快速装配。可以说，截面设计决定了后面所有工序的做法。\n\n不过金属有个物理特性：导热快。为了兼顾强度与保温，行业里发展出带隔热条的断桥型材，这也是铝合金门窗中最重要的一个概念。',
        terms: [
          { en: 'Aluminum Profile', cn: '铝型材', note: '经挤压成型、具有一定截面形状的铝合金长条，是门窗的骨架材料。' },
          { en: 'Surface Finish', cn: '表面处理', note: '在型材表面形成氧化膜或涂层，以改善耐蚀性与外观的工序。' },
          { en: 'PVC Profile', cn: 'PVC 型材', note: '另一种常见门窗骨架材料，本身导热较低，与铝型材形成对比。' },
        ],
      },
      {
        heading: '型材：门窗的骨架',
        headingEn: 'Profiles: The Skeleton',
        body: '一扇铝窗能看到的主要有三个层级的型材：外框、扇料和中梃。外框固定在洞口，扇料组成可活动的窗扇，中梃则把大面积窗分隔成若干小格，同时增加整体刚度。\n\n这些型材在角部通过角码或组角工艺连接，形成一个稳固的矩形框架。组角是否平整、牢固，直接决定窗扇能否端正地装入、密封胶条能否均匀压紧。\n\n型材壁厚、截面尺寸和腔室结构都属于产品配置的一部分。对初学者来说，不必记住具体数值，但要明白：型材是整个门窗的「地基」，地基不准，后面的玻璃和五金都会受影响。',
        diagram: 'profile',
        terms: [
          { en: 'Aluminum Profile', cn: '铝型材', note: '门窗框扇的基本结构材料，通过挤压得到所需截面。' },
          { en: 'Thermal Break Profile', cn: '断桥型材', note: '在铝型材中间加入隔热条、把金属内外两侧断开的型材。' },
          { en: 'Corner Connector', cn: '组角件／角码', note: '插入型材角部空腔、把两根型材连接成直角的金属件。' },
        ],
      },
      {
        heading: '隔热与表面：两个隐藏的关键',
        headingEn: 'Thermal Break and Surface: Two Hidden Keys',
        body: '普通铝型材内外是一整块金属，热量很容易从室外传到室内。断桥型材在中间穿入一条隔热材料，把铝切断成内外两段，从而显著降低传热。这条隔热材料通常是聚酰胺条。\n\n表面处理则是另一门功课。铝暴露在空气中会氧化，工厂通过阳极氧化、粉末喷涂或木纹转印，在表面形成保护层，同时提供不同颜色与质感。它既是外观选择，也关系到耐久性。\n\n把这两件事放在一起看，就能理解铝合金门窗的设计思路：用金属保证强度和精度，用隔热条补上保温短板，用表面处理补上耐候和美观。',
        terms: [
          { en: 'Thermal Break Profile', cn: '断桥型材', note: '通过隔热条把内外铝断开，以降低传热系数。' },
          { en: 'Polyamide Strip', cn: '聚酰胺隔热条', note: '穿入铝型材中间、起隔热与连接作用的非金属条，常见为 PA66。' },
          { en: 'Anodized Aluminum', cn: '阳极氧化铝', note: '通过电化学氧化在铝表面生成致密氧化膜的处理方式。' },
          { en: 'Powder Coating', cn: '粉末喷涂', note: '将粉末涂料静电喷涂并固化成膜的表面处理方式。' },
        ],
      },
      {
        heading: '一扇铝窗的完整清单',
        headingEn: 'A Complete Checklist',
        body: '把前面内容串起来，一扇典型铝合金窗大致包括：铝型材框扇、隔热条、角部连接件、玻璃单元、玻璃压条、框扇密封胶条、五金件（把手、传动器、锁点、铰链或滑轮）以及安装用的固定件和填缝材料。\n\n这份清单没有涉及具体标准号和数值，因为不同项目配置差异很大。但对初学者而言，能从一扇窗上逐一指出这些部件，就已经建立了完整的结构框架。\n\n接下来的章节会分别深入断桥原理、密封系统、玻璃结构、五金系统和生产工艺，把这份清单里的每一项讲清楚。',
      },
    ],
    relatedWords: ['Aluminum Profile', 'Thermal Break Profile', 'Polyamide Strip', 'Corner Connector', 'Anodized Aluminum', 'Powder Coating', 'Window Frame'],
    relatedArticles: ['thermal-break', 'surface-finish', 'structure-basics'],
  },

  // 3. 断桥铝门窗的工作原理
  {
    id: 'thermal-break',
    title: '断桥铝门窗的工作原理',
    titleEn: 'How Thermal Break Aluminum Works',
    category: 'profiles',
    summary: '用生活化的导热例子，解释断桥结构如何在铝合金中间切断热流路径，以及隔热条为什么能改善保温性能。',
    readMinutes: 5,
    sections: [
      {
        heading: '金属勺子放进热汤会烫手',
        headingEn: 'A Metal Spoon in Hot Soup Gets Hot',
        body: '把一把金属勺子插进热汤，过一会儿手柄也会变烫。这是因为金属内部的自由电子能快速传递热量，工程师把这种现象称为热传导。铝合金同样如此：室外一侧被太阳晒热，热量会顺着整块金属传到室内一侧。\n\n对门窗来说，这种传热并不友好。冬天室内热量会沿铝型材流失到室外，夏天室外热量又会被带进室内，既增加空调和采暖能耗，也可能让窗框表面结露。\n\n理解了这个现象，就能明白工程师要解决的问题：不是让铝不导热，而是想办法打断这条连续的导热路径。',
        terms: [
          { en: 'Thermal Break', cn: '断桥', note: '在金属型材中插入隔热材料、切断连续金属热路的构造。' },
          { en: 'Thermal Bridging', cn: '热桥', note: '热量容易穿过的低阻通道，会让局部传热显著增加。' },
          { en: 'Thermal Insulation', cn: '隔热保温', note: '材料或构造阻隔热量传递的能力。' },
        ],
        diagram: 'thermal',
      },
      {
        heading: '什么叫「断桥」',
        headingEn: 'What Is a Thermal Break',
        body: '可以把铝型材截面想成一座跨在室内外之间的小桥。如果整座桥都是金属，热量就能顺畅地走过去。所谓断桥，就是在这座桥的中间挖出一道缺口，填入导热很慢的材料，把金属桥分成互不相接的两段。\n\n在真实的断桥型材里，这道「缺口」是一道精确加工的槽，槽里穿入隔热条，再通过滚压等工艺把铝与隔热条紧密结合成一个整体。型材在机械上仍然是一根完整的料，但在热流路径上已被打断。\n\n因此，断桥并不改变铝的强度优势，却明显改变了它的传热表现。这也是它成为铝合金节能门窗核心技术的原因。',
        terms: [
          { en: 'Thermal Break Profile', cn: '断桥型材', note: '带隔热条、内外铝被断开的铝型材。' },
          { en: 'Polyamide Strip', cn: '聚酰胺隔热条', note: '穿入型材槽口、承担隔热和连接双重作用的非金属条。' },
          { en: 'Thermal Bridging', cn: '热桥', note: '未被断开的金属通路，是断桥设计要消除的对象。' },
        ],
      },
      {
        heading: '为什么用聚酰胺条',
        headingEn: 'Why Polyamide Strips',
        body: '隔热条要同时满足几件事：导热要慢、强度要够、能承受加工和使用中的温度变化，还要和铝可靠结合。聚酰胺（常见为 PA66）因综合性能平衡，成为行业里广泛使用的材料。\n\n如果把隔热条换成一个很软的材料，型材会失去刚度；如果换成很脆的材料，滚压和后续加工时容易开裂。所以隔热条不是随便一条「塑料」，而是型材性能的一部分。\n\n隔热条的宽度也常被讨论。一般来说，它能影响热流路径的长度，但具体效果取决于整个门窗系统，不能只看单一条的宽度下结论。',
        terms: [
          { en: 'Polyamide Strip', cn: '聚酰胺隔热条', note: '断桥型材中常用的隔热连接件，兼顾低导热与力学性能。' },
          { en: 'Thermal Break', cn: '断桥', note: '切断金属连续传热路径的构造做法。' },
        ],
      },
      {
        heading: '断桥带来的实际好处',
        headingEn: 'Practical Benefits',
        body: '最直观的好处是保温。断桥降低了窗体整体的传热系数 U-value，使室内热量更不容易流失。对使用者来说，冬天靠近窗户时的冷辐射感会减轻，能源消耗也会更可控。\n\n另一个好处是抗结露。当室内侧型材表面温度不再过低，空气中的水汽就不容易在窗体表面凝结成水珠。\n\n需要提醒的是，断桥只是提高整窗保温性能的一个环节。玻璃配置、密封质量、安装填充同样重要，任何一处短板都会削弱最终效果。',
        terms: [
          { en: 'U-value', cn: '传热系数', note: '衡量传热强弱的指标，数值越低代表保温越好。' },
          { en: 'Thermal Insulation', cn: '隔热保温', note: '门窗阻止热量传递的综合能力。' },
        ],
      },
    ],
    relatedWords: ['Thermal Break', 'Thermal Break Profile', 'Polyamide Strip', 'Thermal Bridging', 'Thermal Insulation', 'U-value', 'Aluminum Profile'],
    relatedArticles: ['thermal-insulation', 'aluminum-window', 'energy-saving'],
  },

  // 4. 门窗密封系统
  {
    id: 'sealing-system',
    title: '门窗密封系统',
    titleEn: 'Window and Door Sealing Systems',
    category: 'sealing',
    summary: '了解胶条、毛条、泡棉、密封胶等材料如何配合，在框扇之间、玻璃周围形成完整的密封防线。',
    readMinutes: 5,
    sections: [
      {
        heading: '密封就像给门窗围围巾',
        headingEn: 'Sealing Is Like Wrapping a Scarf',
        body: '冬天出门围上围巾，是为了堵住脖子处灌进来的冷风。门窗密封做的是同一件事：用柔软有弹性的材料，把框与扇之间、玻璃与型材之间的缝隙压住，让空气和水不容易穿过去。\n\n密封材料之所以要柔软，是因为门窗是活动的。窗扇每次开关都会移动，只有能压缩又能回弹的材料，才能在关闭时贴合、在开启时不卡阻。\n\n行业里把这类弹性密封件统称为 Gasket 或 Weatherstrip。前者更常指嵌在槽口里的胶条，后者常指连续押在缝隙处的密封条，两者在概念上有交叠。',
        terms: [
          { en: 'Gasket', cn: '密封胶条', note: '嵌入型材槽口、靠压缩实现密封的弹性件。' },
          { en: 'Weatherstrip', cn: '防风密封条', note: '沿开启缝连续布置、阻挡空气与雨水渗入的条状件。' },
          { en: 'Sealing Strip', cn: '密封条', note: '对各类条状密封材料的统称。' },
        ],
      },
      {
        heading: '胶条、毛条与泡棉各自分工',
        headingEn: 'Gaskets, Brush Seals and Foam Tapes',
        body: '在推拉窗的轨道里，常能看到一排细密的毛刷，那是 Brush Seal（毛条）。它靠大量细丝填充缝隙，适合滑动部位：既能挡风沙，又不会像实心胶条那样增大滑动阻力。\n\n在平开窗的框扇接触处，通常是一道连续的弹性胶条。关闭时扇把胶条压到一定压缩量，形成一道均匀的「压缩密封」。这类密封对建筑的 Airtightness（气密性）影响很大。\n\nFoam Tape（泡棉胶带）则多用于填空或辅助密封，比如窗框与墙体之间的缝隙，或某些型材搭接处。它成本低、施工方便，但耐久性一般不如专门的密封胶条。',
        diagram: 'gasket',
        terms: [
          { en: 'EPDM Gasket', cn: '三元乙丙胶条', note: '耐候与抗老化性能较好的常用密封胶条材料。' },
          { en: 'Brush Seal', cn: '毛条', note: '由密集细丝组成、常用于推拉轨道的密封件。' },
          { en: 'Foam Tape', cn: '泡棉胶带', note: '用于填缝与辅助密封的发泡胶带。' },
          { en: 'Glazing Gasket', cn: '玻璃胶条', note: '专门压在玻璃边缘、固定并密封玻璃的胶条。' },
        ],
      },
      {
        heading: '密封胶与丁基胶：液态的密封',
        headingEn: 'Sealants and Butyl Tape',
        body: '不是所有缝隙都能用胶条解决。形状不规则、需要填充并固化的接缝，通常使用 Sealant（密封胶）。常见的 Silicone Sealant（硅酮密封胶）耐候性好，广泛用于门窗与幕墙接缝。\n\n在中空玻璃的边缘，则会用到 Butyl Tape（丁基胶）。它呈膏状或带状，具有很好的水蒸气阻隔能力，被涂在间隔条两侧，作为中空玻璃的第一道密封。\n\n两种材料不能混用替代：硅酮胶擅长暴露在外的耐候密封，丁基胶擅长被包裹在内部的隔水汽密封。理解它们的位置差异，比记住名字更重要。',
        terms: [
          { en: 'Silicone Sealant', cn: '硅酮密封胶', note: '耐候性好、常用于外露接缝的密封胶。' },
          { en: 'Butyl Tape', cn: '丁基胶带', note: '用于中空玻璃边缘第一道密封、阻隔水汽的材料。' },
          { en: 'Sealant', cn: '密封胶', note: '涂覆后固化成弹性体、用于填充接缝的材料统称。' },
        ],
      },
      {
        heading: '密封与气密、水密的关系',
        headingEn: 'Sealing, Airtightness and Watertightness',
        body: '密封系统直接服务于两项性能：气密性（Airtightness）和水密性（Watertightness）。气密性关注空气在压差下穿过缝隙的多少，水密性关注雨水在风压作用下是否渗入室内。\n\n两者有关联但不相同。一道缝隙可能不让水进来，却仍允许空气通过；反过来，密封很好的窗也必须配合合理的排水结构，否则进入腔体的水排不出去，仍会造成渗漏。\n\n所以评价密封时，不能只看有没有胶条，还要看胶条是否连续、压缩是否均匀、角部是否处理到位，以及排水通道是否畅通。',
        terms: [
          { en: 'Airtightness', cn: '气密性', note: '门窗阻止空气在压差下渗透的能力。' },
          { en: 'Watertightness', cn: '水密性', note: '门窗在风雨作用下阻止雨水渗入的能力。' },
          { en: 'Compression Seal', cn: '压缩密封', note: '靠胶条被压缩产生回弹而实现密封的方式。' },
        ],
      },
    ],
    relatedWords: ['Gasket', 'EPDM Gasket', 'Weatherstrip', 'Brush Seal', 'Silicone Sealant', 'Butyl Tape', 'Glazing Gasket', 'Foam Tape'],
    relatedArticles: ['waterproof-drainage', 'performance-testing', 'insulated-glass'],
  },

  // 5. 门窗隔音原理
  {
    id: 'sound-insulation',
    title: '门窗隔音原理',
    titleEn: 'How Window Sound Insulation Works',
    category: 'performance',
    summary: '从声音传播路径出发，解释质量、密封与中空层如何影响门窗的隔音效果，以及常见玻璃配置的差异。',
    readMinutes: 5,
    sections: [
      {
        heading: '声音是怎么钻进屋的',
        headingEn: 'How Sound Gets In',
        body: '站在嘈杂街道旁的一间屋子里，关上窗后仍可能听到车流声。这说明声音有几种进入方式：穿过玻璃和窗框的固体传声、从缝隙漏进来的空气传声，以及由整个窗体振动再向室内辐射的二次传声。\n\n可以把隔音想成堵住三条通道：让窗体本身不容易被带动振动、让缝隙尽量小、让声波在穿过不同材料时被削弱。任何一条通道没处理好，整体效果都会打折扣。\n\n所以门窗隔音不是某一项材料单独决定的，而是玻璃配置、型材结构和密封质量共同作用的结果，行业里用 Sound Insulation（隔声）来描述这方面的性能。',
        terms: [
          { en: 'Sound Insulation', cn: '隔声', note: '构件阻隔声音传递的能力，与空气声隔声性能相关。' },
          { en: 'Airtightness', cn: '气密性', note: '缝隙越小，声音越难随空气漏入室内。' },
        ],
      },
      {
        heading: '质量定律：更重更不易振动',
        headingEn: 'Mass Law: Heavier Is Harder to Vibrate',
        body: '一个生活经验是：厚重的墙比薄木板更隔音。原因是声波要推动物体振动才能传过去，物体越重，越不容易被推动。这在声学里被称为「质量定律」。\n\n对玻璃来说，单片更厚的玻璃通常比薄玻璃更难被声波带动，因此隔声表现更好。但只靠增加厚度有局限，也会带来重量和成本问题。\n\n工程上更常用的办法是「不同厚度组合」，例如两片厚度不一样的玻璃组成中空单元。厚度不同意味着共振频率错开，避免某一频段被整体放大，隔声曲线也更平滑。',
        diagram: 'acoustic',
        terms: [
          { en: 'Insulated Glass', cn: '中空玻璃', note: '两片或多片玻璃间隔一定距离组成的玻璃单元，可兼顾隔声与保温。' },
          { en: 'Laminated Glass', cn: '夹层玻璃', note: '两片玻璃中间夹韧性中间膜，受冲击后碎片仍粘在膜上。' },
        ],
      },
      {
        heading: '中空层与间隔条的作用',
        headingEn: 'The Role of the Cavity and Spacer',
        body: '中空玻璃中间的气体层，对隔音也有帮助。声波从一片玻璃传到另一片，要经过「玻璃—气体—玻璃」的多次转换，每一步都会损失一部分能量。\n\n间隔条（Spacer Bar）决定了两片玻璃之间的距离。腔室宽度会影响隔声的频率特性，并非简单地越宽越好；实际配置要结合目标噪声类型选择。\n\n夹层玻璃（Laminated Glass）中的中间膜具有阻尼作用，能抑制玻璃振动，对某些频段的噪声特别有效。它常与中空结构组合，形成既安全又安静的配置。',
        terms: [
          { en: 'Spacer Bar', cn: '间隔条', note: '置于两片玻璃之间、确定中空层宽度并支撑边缘的条状件。' },
          { en: 'Double Glazing', cn: '双层玻璃／双玻', note: '由两片玻璃构成的玻璃配置，常作为隔音与保温的基础方案。' },
          { en: 'Laminated Glass', cn: '夹层玻璃', note: '含中间膜的玻璃，兼具安全性与一定阻尼隔声作用。' },
        ],
      },
      {
        heading: '密封是隔音的短板效应',
        headingEn: 'Sealing as the Weak Link',
        body: '再好的玻璃，如果框扇之间有连续缝隙，声音也会从缝隙直接进入。这种漏声往往比透过玻璃的声音更明显，因此密封条是否连续、压缩是否均匀，对隔音至关重要。\n\n角部是容易被忽视的位置。框扇四角如果拼接不严、胶条在转角处断开，就会形成细小的漏声路径。装配时保证胶条转角连续，是提升隔音的实用做法。\n\n判断一扇窗隔音好坏，不能只听玻璃配置的说法，还要看整体密封和五金锁闭是否把扇均匀压向胶条。多点锁在这里能发挥作用，让密封面受力更均匀。',
        terms: [
          { en: 'Airtightness', cn: '气密性', note: '气密差通常意味着漏声通道存在。' },
          { en: 'Gasket', cn: '密封胶条', note: '压住框扇缝隙、同时提升气密与隔声的弹性件。' },
          { en: 'Multipoint Lock', cn: '多点锁', note: '让窗扇多点受压、改善密封均匀性的锁闭系统。' },
        ],
      },
    ],
    relatedWords: ['Sound Insulation', 'Insulated Glass', 'Laminated Glass', 'Double Glazing', 'Airtightness', 'Gasket', 'Spacer Bar'],
    relatedArticles: ['insulated-glass', 'sealing-system', 'thermal-insulation'],
  },

  // 6. 门窗隔热原理
  {
    id: 'thermal-insulation',
    title: '门窗隔热原理',
    titleEn: 'How Window Thermal Insulation Works',
    category: 'performance',
    summary: '用保温杯作类比，讲清传导、对流、辐射三种传热方式，以及 U 值与 R 值各自代表什么含义。',
    readMinutes: 6,
    sections: [
      {
        heading: '保温杯给门窗的启发',
        headingEn: 'Lessons from a Thermos',
        body: '保温杯之所以能长时间保温，是因为它同时处理了三件事：杯壁之间抽成真空减少传导和对流，内壁镀层减少辐射，杯盖封住开口。门窗隔热采用的也是同样思路。\n\n冬天站在窗边感觉冷，并不一定是漏风，也可能是玻璃和窗框表面温度太低，人体以辐射方式向它散热。理解这一点，就能明白为什么隔热性能会影响舒适度，而不只是电费。\n\n门窗隔热关心的是热量穿过整个构件的难易程度，行业里用 Thermal Insulation（隔热保温）来描述这种能力。',
        terms: [
          { en: 'Thermal Insulation', cn: '隔热保温', note: '阻止或减少热量通过门窗传递的能力。' },
          { en: 'U-value', cn: '传热系数', note: '单位面积、单位温差下的传热量，数值越低保温越好。' },
          { en: 'R-value', cn: '热阻', note: '材料抵抗热流的能力，数值越高保温越好。' },
        ],
        diagram: 'thermal',
      },
      {
        heading: '传热的三种方式',
        headingEn: 'Three Modes of Heat Transfer',
        body: '传导是热量在物体内部或相互接触的物体之间直接传递，例如热量沿实心铝型材从室外走到室内。门窗中的「热桥」就是传导特别顺畅的位置。\n\n对流是空气流动带走热量，例如两片玻璃之间如果空气可以自由循环，就会把热量从热的一侧带到冷的一侧。中空玻璃把气体封闭在狭小腔室里，正是为了抑制对流。\n\n辐射是热量以电磁波形式传递，太阳光照射玻璃和物体表面就是典型例子。Low-E 镀膜的作用，就是减少这种辐射换热。三种方式同时存在，隔热设计必须一并考虑。',
        terms: [
          { en: 'Thermal Bridging', cn: '热桥', note: '传热特别容易发生的部位，会拉低整体隔热表现。' },
          { en: 'U-value', cn: '传热系数', note: '越低越好，用来比较不同配置的传热强弱。' },
          { en: 'R-value', cn: '热阻', note: '越高越好，与传热系数互为倒数关系的概念。' },
        ],
      },
      {
        heading: 'Low-E 玻璃与惰性气体',
        headingEn: 'Low-E Glass and Argon Gas',
        body: 'Low-E 玻璃表面有一层极薄的金属或金属氧化物镀膜，它能反射一部分长波红外辐射，减少热量以辐射方式穿过玻璃。膜层所在的位置不同，对保温和遮阳的侧重点也不同。\n\n氩气（Argon Gas）比空气导热更慢，被充入中空玻璃腔室后能进一步降低传导与对流。它与 Low-E 镀膜、暖边间隔条组合，构成常见的高性能中空玻璃配置。\n\n这里要避免一个误区：隔热效果来自整个系统的配合，不是某一种材料的单独功劳。断桥型材、中空层、镀膜、密封和安装缺一不可。',
        terms: [
          { en: 'Low-E Glass', cn: '低辐射玻璃', note: '带低发射率镀膜、可减少辐射换热的玻璃。' },
          { en: 'Argon Gas', cn: '氩气', note: '常充入中空玻璃腔室、导热低于空气的惰性气体。' },
          { en: 'Spacer Bar', cn: '间隔条', note: '决定中空腔室宽度的部件，其材质也影响边缘传热。' },
        ],
      },
      {
        heading: 'U 值和 R 值怎么读',
        headingEn: 'Reading U-value and R-value',
        body: 'U-value 是传热系数，数值越低说明热量越难穿过，保温越好；R-value 是热阻，数值越高说明抵抗热流的能力越强。两者表达的是同一件事的两个方向，概念上互为倒数。\n\n看产品参数时，一定要先确认对象：是整窗的 U-value，还是玻璃中心区域的 U-value？两者的数值不可直接混用，因为窗框和玻璃边缘通常传热更强。\n\n除了 U 值，太阳得热系数 Solar Heat Gain Coefficient 描述的是太阳辐射热量透过玻璃的比例。保温和遮阳是两个不同目标，寒冷地区与炎热地区关注的重点也不同。',
        terms: [
          { en: 'U-value', cn: '传热系数', note: '越低越好，用于比较门窗或玻璃的保温能力。' },
          { en: 'R-value', cn: '热阻', note: '越高越好，表示材料阻止热流的能力。' },
          { en: 'Condensation', cn: '结露', note: '表面温度低于露点时水汽凝结成水珠的现象。' },
          { en: 'Solar Heat Gain Coefficient', cn: '太阳得热系数', note: '太阳辐射热量透过玻璃的比例，简称 SHGC。' },
        ],
      },
    ],
    relatedWords: ['Thermal Insulation', 'U-value', 'R-value', 'Low-E Glass', 'Argon Gas', 'Condensation', 'Thermal Bridging'],
    relatedArticles: ['thermal-break', 'insulated-glass', 'energy-saving'],
  },

  // 7. 中空玻璃结构
  {
    id: 'insulated-glass',
    title: '中空玻璃结构',
    titleEn: 'Structure of Insulated Glass',
    category: 'glass',
    summary: '拆解中空玻璃从原片、间隔条、干燥剂到双道密封的完整结构，理解每一层存在的理由。',
    readMinutes: 6,
    sections: [
      {
        heading: '两片玻璃夹一层空气',
        headingEn: 'Two Panes with a Cavity',
        body: '把两只碗中间垫一层纸条叠在一起，夹层空气会让手感不那么烫——中空玻璃用的是类似原理。它由两片或多片玻璃组成，玻璃之间保留一定宽度的封闭腔室，腔室里是干燥空气或惰性气体。\n\n这层封闭气体是隔热和隔音的关键：气体被限制在狭小空间里，很难形成强对流，导热又比玻璃和金属慢得多。因此中空玻璃比同等厚度的单片玻璃更能保温。\n\n行业里把这种玻璃单元称为 Insulated Glass，也常听到 Double Glazing（双玻）的说法。前者强调结构功能，后者强调玻璃片数，两者经常在同一语境中出现。',
        terms: [
          { en: 'Insulated Glass', cn: '中空玻璃', note: '两片或多片玻璃中间夹封闭气体层的玻璃单元。' },
          { en: 'Double Glazing', cn: '双层玻璃配置', note: '由两片玻璃组成的中空或双层配置。' },
          { en: 'Float Glass', cn: '浮法玻璃', note: '通过浮法工艺生产的平板玻璃，常作为深加工的原片。' },
        ],
      },
      {
        heading: '间隔条、干燥剂与气体',
        headingEn: 'Spacers, Desiccants and Gas Fill',
        body: '腔室的宽度靠 Spacer Bar（间隔条）来确定。间隔条沿玻璃四周布置，既撑开两片玻璃，又为密封胶提供涂敷位置。它的材质会影响边缘传热，因此有不同导热水平的间隔条可选。\n\n间隔条内部装有 Desiccant（干燥剂）。它的作用是吸收腔室内残余水分，防止使用后玻璃内表面出现结露或雾化。干燥剂被封在间隔条里，与外界隔离。\n\n为了进一步降低传热，很多中空玻璃会充入 Argon Gas（氩气）。氩气比空气导热慢且不易流动，能与 Low-E 镀膜配合，改善整块玻璃的保温表现。',
        diagram: 'glass',
        terms: [
          { en: 'Spacer Bar', cn: '间隔条', note: '确定中空层宽度、支撑玻璃边缘并容纳干燥剂的部件。' },
          { en: 'Desiccant', cn: '干燥剂', note: '吸收腔室内水汽、防止中空玻璃内部结露的颗粒材料。' },
          { en: 'Argon Gas', cn: '氩气', note: '填充中空腔室的惰性气体，导热低于空气。' },
        ],
      },
      {
        heading: '双道密封：丁基胶加硅酮胶',
        headingEn: 'Double Seal: Butyl and Silicone',
        body: '中空玻璃的边缘通常采用两道密封。第一道是丁基胶（Butyl Tape），紧贴在间隔条两侧，主要任务是阻止水蒸气进入腔室。它的水汽阻隔能力非常出色，但暴露在外时耐候性有限。\n\n第二道是密封胶，常用 Silicone Sealant 或聚硫类密封胶，作用是结构粘接与耐候保护，把两片玻璃牢固地连在一起并抵御日晒雨淋。\n\n两道密封分工明确：内层防水汽，外层保结构与耐候。任何一道不连续，都可能导致腔室进气、内部结露，最终使中空玻璃失去功能。',
        terms: [
          { en: 'Butyl Tape', cn: '丁基胶', note: '中空玻璃第一道密封，重点阻隔水汽。' },
          { en: 'Silicone Sealant', cn: '硅酮密封胶', note: '常用作中空玻璃第二道密封，提供粘接与耐候保护。' },
          { en: 'Sealant', cn: '密封胶', note: '泛指用于填充与粘接接缝的密封材料。' },
        ],
      },
      {
        heading: '镀膜放在哪一面',
        headingEn: 'Which Surface Carries the Coating',
        body: '中空玻璃的镀膜位于某一片玻璃的特定表面，行业习惯从室外向室内给表面编号。膜层位置不同，太阳得热与保温的表现也不同，需要根据气候目标选择。\n\n除了镀膜，玻璃还可进行钢化、夹层等深加工，组合成安全又节能的配置。装配时通过 Glazing Bead（玻璃压条）和玻璃胶条固定在扇内。\n\n对初学者而言，不必记住所有配置组合，但要知道：中空玻璃是一个「系统」，玻璃、间隔条、气体、密封和镀膜共同决定最终性能。',
        terms: [
          { en: 'Low-E Glass', cn: '低辐射玻璃', note: '带低发射率镀膜的玻璃，可减少辐射换热。' },
          { en: 'Glazing Bead', cn: '玻璃压条', note: '把玻璃固定并压在扇槽口内的小型材。' },
          { en: 'Tempered Glass', cn: '钢化玻璃', note: '经热处理提高强度的安全玻璃。' },
        ],
      },
    ],
    relatedWords: ['Insulated Glass', 'Double Glazing', 'Float Glass', 'Spacer Bar', 'Desiccant', 'Argon Gas', 'Low-E Glass'],
    relatedArticles: ['thermal-insulation', 'sound-insulation', 'sealing-system'],
  },

  // 8. 门窗五金系统
  {
    id: 'hardware-system',
    title: '门窗五金系统',
    titleEn: 'Window and Door Hardware Systems',
    category: 'hardware',
    summary: '认识执手、传动器、锁点、铰链、滑轮与组角件，理解五金如何让门窗实现开启、锁闭与密封。',
    readMinutes: 5,
    sections: [
      {
        heading: '五金是门窗的关节和肌肉',
        headingEn: 'Hardware as Joints and Muscles',
        body: '如果把框扇比作骨骼，五金就是让骨骼动起来的关节和肌肉。人能抬手、握拳，靠的是关节与肌腱；窗能打开、锁住，靠的是铰链、执手、传动器和锁点这一整套五金。\n\n五金件通常体积小、藏在槽口里，但承担了高频动作。一扇窗一天可能开关多次，每次动作都由这些小零件完成，因此它们的质量直接决定使用手感和寿命。\n\n五金还有一项隐藏任务：在关闭状态下把窗扇均匀拉向密封胶条，让密封面受压。这也是为什么五金与气密、水密、隔音等性能密切相关。',
        terms: [
          { en: 'Hinge', cn: '铰链', note: '连接框与扇、允许扇绕轴旋转的承重复合部件。' },
          { en: 'Handle', cn: '执手', note: '使用者直接操作的把手，带动内部传动机构。' },
        ],
      },
      {
        heading: '执手、传动器与多点锁',
        headingEn: 'Handle, Gearbox and Multipoint Lock',
        body: '转动执手时，动作会通过内部的传动器传递到上下两端的锁点。你看到的是把手转动，实际发生的是一排锁点同时伸出或缩回。这就是 Multipoint Lock（多点锁）的基本逻辑。\n\n相比只在中间用一个锁点，多点锁沿扇高分布多个锁闭位置，让整扇窗受力更均匀。均匀受力意味着密封胶条被一致压缩，密封效果和使用寿命都会改善。\n\n在内开内倒窗上，传动器还要切换不同的运动模式：既可以让扇内开，也可以让扇上部向内倾倒实现微通风。功能越多，五金结构越精密。',
        diagram: 'hardware',
        terms: [
          { en: 'Handle', cn: '执手', note: '驱动传动器的操作手柄，是人与五金系统的接口。' },
          { en: 'Multipoint Lock', cn: '多点锁', note: '沿窗扇多处布置锁点、提升密封与防盗能力的系统。' },
        ],
      },
      {
        heading: '铰链、滑轮与轨道',
        headingEn: 'Hinges, Rollers and Tracks',
        body: '平开窗依靠 Hinge（铰链）承托窗扇并允许旋转。铰链的位置、数量和承载能力要与扇的尺寸和重量匹配，否则窗扇容易下垂、开关费力。\n\n推拉窗则依靠 Roller（滑轮）在 Track（轨道）上滚动来移动。滑轮的顺滑程度、轨道的平整度，直接决定推拉是否轻便。轨道还承担排水任务，因此不能被填塞。\n\n在上悬窗或某些开启结构中，还会用到 Friction Stay（摩擦铰链）：它既能支撑窗扇停在某个开启角度，又能提供一定摩擦阻力，避免被风随意吹动。',
        terms: [
          { en: 'Hinge', cn: '铰链', note: '承受窗扇重量并实现旋转开启的五金件。' },
          { en: 'Roller', cn: '滑轮', note: '推拉窗底部沿轨道滚动的承重部件。' },
          { en: 'Track', cn: '轨道', note: '引导滑轮运动、同时参与排水的槽形结构。' },
          { en: 'Friction Stay', cn: '摩擦铰链', note: '可让窗扇停在任意开启角度的支撑铰链。' },
        ],
      },
      {
        heading: '组角与连接件',
        headingEn: 'Corner Assembly and Connectors',
        body: '框和扇由四根型材在角部拼接而成。拼接时插入 Corner Connector（角码或组角件），再通过组角工艺把型材固定成直角。角部是否方正、牢固，决定了窗扇能否顺利装入和密封。\n\n五金与型材的连接同样重要。螺钉要落在型材预设的槽口或加强部位，不能随意打在空腔里，否则握钉力不足，长期开关后会松动。\n\n因此，五金系统不是一个孤立的零件清单，而是要与型材槽口、组角精度、装配工艺配合的整体方案。这也是为什么专业门窗强调「系统匹配」。',
        terms: [
          { en: 'Corner Connector', cn: '组角件', note: '插入型材角部、把两根型材连成直角的连接件。' },
          { en: 'Assembly', cn: '装配', note: '把型材、玻璃、五金与密封件组合成成品的工序。' },
        ],
      },
    ],
    relatedWords: ['Hinge', 'Handle', 'Multipoint Lock', 'Roller', 'Track', 'Friction Stay', 'Corner Connector'],
    relatedArticles: ['structure-basics', 'manufacturing-flow', 'aluminum-window'],
  },

  // 9. 门窗生产加工流程
  {
    id: 'manufacturing-flow',
    title: '门窗生产加工流程',
    titleEn: 'Window Manufacturing and Fabrication Flow',
    category: 'manufacturing',
    summary: '沿着从订单、下料、切割、钻孔、组角、装配到质检包装的顺序，了解一扇门窗在工厂里如何诞生。',
    readMinutes: 6,
    sections: [
      {
        heading: '从订单到成品像做一道菜',
        headingEn: 'From Order to Finished Product',
        body: '做菜要先看菜谱、备料、切配、烹饪、装盘；门窗生产也有类似流程：先是技术拆分与下料，然后是切割、钻孔、组角、装配玻璃和五金，最后质检与包装。\n\n门窗是典型的按单生产产品。每樘窗的尺寸、开启方式、玻璃配置都可能不同，因此工厂不能像生产标准品那样一次性大批量做同一种规格，而要按项目逐樘组织。\n\n理解流程的意义在于：后面每一道工序都依赖前一道的准确性。切割尺寸错了，组角就对不齐；组角歪了，五金就会卡住。门窗生产是一条环环相扣的链。',
        terms: [
          { en: 'Production Line', cn: '生产线', note: '按工序顺序组织设备与人员、连续完成加工的布置方式。' },
          { en: 'Quality Control', cn: '质量控制', note: '在各工序检查尺寸与外观、防止缺陷流向下游的管理活动。' },
        ],
      },
      {
        heading: '切割与钻孔：把型材变成零件',
        headingEn: 'Cutting and Drilling',
        body: '第一步是按窗型把长型材切成所需长度的框料、扇料和中梃。切割通常使用双头锯或 CNC 设备，以保证长度和端面角度准确。端面角度决定角部拼接是否严密。\n\n接下来是钻孔和铣槽。五金安装孔、排水孔、螺钉孔都需要在准确位置加工出来。现代工厂多用 CNC Machining（数控加工）完成，程序由窗型参数驱动，减少人工划线误差。\n\n这个阶段产生的误差往往不可挽回：切短一根料无法接长，孔位打错也难以修补。因此下料与加工是整条流程中精度要求最高的环节之一。',
        diagram: 'process',
        terms: [
          { en: 'Cutting', cn: '切割', note: '按尺寸与角度把长型材切断成框扇用料的工序。' },
          { en: 'CNC Machining', cn: '数控加工', note: '由程序控制设备完成钻孔、铣槽等精密加工。' },
        ],
      },
      {
        heading: '组角、装配与打胶',
        headingEn: 'Corner Joining, Assembly and Glazing',
        body: '切割好的型材通过角码在角部连接，形成框和扇的矩形骨架。这一过程称为 Assembly（装配），有时也被泛称为组角或组装。角部的方正度与牢固度是这一阶段的重点。\n\n随后安装密封胶条、压入玻璃、装好五金。玻璃装入时要注意玻璃胶条是否连续、压条是否压紧；五金要按孔位固定并调试，确保启闭顺畅、锁点动作一致。\n\n对于焊接工艺（如 PVC 型材的焊接），则通过加热使型材角部熔合，再清理焊缝。不同材料的连接方式不同，但目标一致：得到一个尺寸准确、结构牢固的框扇。',
        terms: [
          { en: 'Assembly', cn: '装配／组角', note: '把加工好的型材连接成框扇并装入五金密封件的工序。' },
          { en: 'Welding', cn: '焊接', note: '通过加热或熔融使材料角部结合的连接工艺。' },
          { en: 'Corner Connector', cn: '组角件', note: '用于型材角部机械连接的金属件。' },
        ],
      },
      {
        heading: '质检与包装',
        headingEn: 'Inspection and Packing',
        body: '成品出厂前要进行 Inspection（检验）：核对尺寸、检查角部拼接、测试开启是否顺畅、确认五金锁闭是否到位，并查看玻璃和密封条有无损伤。\n\n质检不仅挑出缺陷，还能反向暴露上游问题。如果多樘窗出现同类偏差，往往说明某一台设备或某一道工序需要调整，这就是 Quality Control 的价值。\n\n合格的产品会被清洁、贴保护膜、按项目编号包装，便于运输和现场安装。编号与安装图对应，能大幅减少现场找窗、装错位置的情况。',
        terms: [
          { en: 'Inspection', cn: '检验', note: '对成品尺寸、外观与功能进行检查确认的活动。' },
          { en: 'Quality Control', cn: '质量控制', note: '贯穿全流程、预防与纠正质量问题的管理手段。' },
          { en: 'Dimension', cn: '尺寸', note: '零部件或成品的长度、宽度、厚度等几何量。' },
          { en: 'Tolerance', cn: '公差', note: '尺寸允许的变动范围，是检验的重要依据。' },
        ],
      },
    ],
    relatedWords: ['Cutting', 'CNC Machining', 'Assembly', 'Welding', 'Quality Control', 'Production Line', 'Inspection', 'Dimension'],
    relatedArticles: ['hardware-system', 'performance-testing', 'technical-parameters'],
  },

  // 10. 门窗安装流程
  {
    id: 'installation-flow',
    title: '门窗安装流程',
    titleEn: 'Window Installation Process',
    category: 'installation',
    summary: '从复尺洞口、拆旧找平到框体固定、填缝防水与调试验收，梳理现场安装的完整步骤。',
    readMinutes: 6,
    sections: [
      {
        heading: '量洞口像量体裁衣',
        headingEn: 'Measuring the Opening Like a Tailor',
        body: '裁缝做衣服前要量肩宽、胸围，门窗安装前也要复测 Window Opening（洞口）。洞口是墙体上预留给窗的位置，它的宽度、高度和对角线都要测量，确认与工厂生产的窗尺寸匹配。\n\n复尺之所以重要，是因为墙体施工往往存在偏差。洞口可能不方正、上下宽度不一致，如果直接安装，窗框会被挤变形，扇就开关不顺。\n\n测量时通常取多个点，取最小值或按规则记录偏差，再决定是否需要修洞口。这一步决定后面所有工序的基准，急不得。',
        terms: [
          { en: 'Window Opening', cn: '窗洞口', note: '墙体上预留安装门窗的开口，需复测尺寸与方正度。' },
          { en: 'Dimension', cn: '尺寸', note: '洞口或窗框的宽度、高度等几何量。' },
        ],
        diagram: 'installation',
      },
      {
        heading: '拆旧、找平与框体固定',
        headingEn: 'Removal, Leveling and Frame Fixing',
        body: '如果是改造项目，先拆除旧窗并清理洞口边缘。随后进行找平：用垫片或楔块把窗框临时定位，使框体横平竖直，并保证四周缝隙大致均匀。\n\n找平之后进行 Frame Fixing（框体固定），常用 Anchor Bolt（锚栓）或固定片把窗框与墙体连接。固定点的位置、数量与间距要合理，既要承受窗的重量，也要抵抗风荷载。\n\n固定过程中要随时检查 Alignment（对中／校正）：框体一旦被固定死就很难再调，所以必须在紧固前反复确认垂直度、水平度和对角线。',
        terms: [
          { en: 'Frame Fixing', cn: '框体固定', note: '把窗框可靠连接到墙体结构上的工序。' },
          { en: 'Anchor Bolt', cn: '锚栓', note: '用于把窗框固定件锚入墙体的连接件。' },
          { en: 'Alignment', cn: '校正／对中', note: '调整窗框位置使其横平竖直、缝隙均匀。' },
        ],
      },
      {
        heading: '填缝与防水',
        headingEn: 'Filling and Waterproofing',
        body: '窗框与墙体之间的缝隙需要填充。常用 Polyurethane Foam（聚氨酯发泡胶）填充空腔，它膨胀后能充满不规则缝隙，起到保温和缓冲作用。\n\n发泡胶并不等于防水。室外侧仍需用 Caulking（打胶）形成耐候密封，把雨水挡在外面；有些节点还会配合 Flashing（防水披水／泛水）把水引走。内外的处理方式不同，不能简单对称。\n\n这里要特别注意：填缝不能堵住窗框自身的排水孔。一旦排水通道被发泡胶或密封胶堵死，进入窗腔的水排不出去，反而会造成室内渗漏。',
        terms: [
          { en: 'Polyurethane Foam', cn: '聚氨酯发泡胶', note: '填充框墙缝隙、起保温与缓冲作用的发泡材料。' },
          { en: 'Caulking', cn: '打密封胶', note: '在接缝处施打密封胶形成连续防水层的工序。' },
          { en: 'Waterproofing', cn: '防水', note: '阻止雨水从框墙接缝渗入室内的综合措施。' },
          { en: 'Flashing', cn: '泛水／披水', note: '引导雨水排走、保护接缝的片状构造。' },
        ],
      },
      {
        heading: '调试与验收',
        headingEn: 'Commissioning and Acceptance',
        body: '安装收尾时要逐扇调试：开启是否顺畅、锁点是否同时到位、胶条是否均匀压紧、排水孔是否通畅。发现问题应在验收前调整完毕。\n\n随后清理保护膜、玻璃和框体表面的污染物，并核对项目编号是否与安装位置一致。最后通过 Inspection（验收）确认外观和功能符合要求。\n\n好的安装能让性能良好的门窗发挥出来；粗糙的安装则会让再好的产品出问题。行业常说「三分产品，七分安装」，强调的正是这个道理。',
        terms: [
          { en: 'Inspection', cn: '验收／检验', note: '对安装结果与功能进行检查确认的环节。' },
          { en: 'Airtightness', cn: '气密性', note: '安装质量会直接影响成品的实际气密表现。' },
        ],
      },
    ],
    relatedWords: ['Installation', 'Window Opening', 'Frame Fixing', 'Anchor Bolt', 'Alignment', 'Waterproofing', 'Caulking', 'Polyurethane Foam'],
    relatedArticles: ['waterproof-drainage', 'performance-testing', 'manufacturing-flow'],
  },

  // 11. 门窗性能检测
  {
    id: 'performance-testing',
    title: '门窗性能检测',
    titleEn: 'Window Performance Testing',
    category: 'specs',
    summary: '认识门窗的「体检项目」：气密性、水密性、抗风压三项基本性能，以及保温隔声等相关检测。',
    readMinutes: 5,
    sections: [
      {
        heading: '为什么门窗也要体检',
        headingEn: 'Why Windows Need a Check-up',
        body: '人体检是为了发现问题，门窗做性能检测则是为了验证它在实际使用中能否挡风、挡雨、承受风压。检测把「感觉还不错」变成可比较的结果。\n\n门窗安装在建筑外围护结构上，直接面对风、雨、温差和噪声。如果性能不足，轻则漏风漏水、能耗升高，重则存在安全隐患。因此需要一套统一的测试方法来评估。\n\n对初学者来说，最重要的是分清性能类别：气密、水密、抗风压是三种不同的能力，不能用其中一项代替另一项。',
        terms: [
          { en: 'Inspection', cn: '检验', note: '对产品状态与功能进行检查确认的活动。' },
          { en: 'Quality Control', cn: '质量控制', note: '通过检测数据判断产品是否达到设计要求。' },
        ],
        diagram: 'testing',
      },
      {
        heading: '气密、水密、抗风压三兄弟',
        headingEn: 'Airtightness, Watertightness and Wind Resistance',
        body: 'Airtightness（气密性）关注的是空气：在室内外存在压差时，有多少空气从缝隙渗透过去。它关系到能耗、隔音和灰尘。\n\nWatertightness（水密性）关注的是雨水：在风雨共同作用下，窗体是否阻止雨水渗入室内。它不只取决于密封，还取决于排水是否通畅。\n\nWind Resistance（抗风压）关注的是结构：在风压作用下，窗框和玻璃是否保持完整、变形是否在允许范围。它考验型材强度、五金强度和安装牢固度。三者互相独立，又共同构成门窗的基本性能。',
        terms: [
          { en: 'Airtightness', cn: '气密性', note: '阻止空气在压差下渗透的能力。' },
          { en: 'Watertightness', cn: '水密性', note: '阻止雨水在风雨作用下渗入的能力。' },
          { en: 'Wind Resistance', cn: '抗风压性能', note: '承受风压而保持结构完整的能力。' },
        ],
      },
      {
        heading: '三项检测分别怎么测',
        headingEn: 'How Each Test Is Carried Out',
        body: 'Air Leakage Test（空气渗透测试）通过给试件两侧施加压差，测量通过缝隙的空气量，从而评价气密水平。压差越大、漏风量越小，说明密封越好。\n\nWater Penetration Test（雨水渗透测试）在试件外侧喷水并配合加压，模拟风雨环境，观察室内侧是否出现渗漏。它检验的是密封与排水的综合能力。\n\nWind Pressure Test（抗风压测试）则逐级增加压力，观察窗框变形、五金状态和玻璃情况。检测时通常还会记录变形数据，用于判断结构是否稳定。',
        terms: [
          { en: 'Air Leakage Test', cn: '空气渗透测试', note: '通过压差与漏风量评价气密性的试验。' },
          { en: 'Water Penetration Test', cn: '雨水渗透测试', note: '模拟风雨条件检查是否渗漏的试验。' },
          { en: 'Wind Pressure Test', cn: '抗风压测试', note: '施加风压检验结构承载与变形的试验。' },
        ],
      },
      {
        heading: '如何看待检测报告',
        headingEn: 'Reading a Test Report',
        body: '检测报告给出的是特定试件、特定配置条件下的结果。看报告时要确认试件的型材、玻璃、五金与密封配置是否与自己采购的产品一致，不能只看一个等级名称。\n\n除了三性，保温性能常用 U-value 表示，隔声性能常用 Sound Insulation 相关指标表示。它们属于另外的性能维度，与气密水密并不互相替代。\n\n最后要强调：检测验证的是样品，实际工程还要靠正确的安装和现场管理。样品合格而现场漏风漏水，往往问题出在安装环节。',
        terms: [
          { en: 'U-value', cn: '传热系数', note: '衡量保温性能，数值越低越好。' },
          { en: 'Sound Insulation', cn: '隔声性能', note: '衡量阻隔声音传递能力的性能维度。' },
        ],
      },
    ],
    relatedWords: ['Air Leakage Test', 'Water Penetration Test', 'Wind Pressure Test', 'Airtightness', 'Watertightness', 'Wind Resistance', 'Inspection'],
    relatedArticles: ['technical-parameters', 'installation-flow', 'sealing-system'],
  },

  // 12. 门窗产品常见技术参数
  {
    id: 'technical-parameters',
    title: '门窗产品常见技术参数',
    titleEn: 'Common Technical Parameters of Windows',
    category: 'specs',
    summary: '学会读懂门窗参数表：尺寸与公差、传热与隔声指标、三性等级，以及配置描述背后的含义。',
    readMinutes: 6,
    sections: [
      {
        heading: '参数是门窗的身份证',
        headingEn: 'Parameters Are the Identity Card',
        body: '买东西时我们会看营养成分表或产品规格，门窗也有自己的「规格表」。参数把门窗的性能和配置用统一的方式写出来，方便比较和验收。\n\n参数不是越多越好，关键是要读懂每一项代表什么。比如同样写「中空玻璃」，配置可能差别很大：玻璃厚度、腔室宽度、是否充氩气、是否 Low-E，都会改变结果。\n\n读参数还有一个原则：先确认对象。玻璃的传热系数与整窗的传热系数不是一回事，窗框区域与玻璃中心区域也不能混为一谈。',
        terms: [
          { en: 'Dimension', cn: '尺寸', note: '产品长、宽、厚等几何量，是参数表的基础项。' },
          { en: 'Tolerance', cn: '公差', note: '尺寸允许的偏差范围，关系到加工与安装配合。' },
        ],
      },
      {
        heading: '尺寸、公差与配置',
        headingEn: 'Dimensions, Tolerances and Configuration',
        body: '参数表首先列出的是尺寸：窗的宽度、高度、型材厚度、玻璃厚度等。这些数字决定门窗能否放进洞口、能否与幕墙或其他构件衔接。\n\n公差描述允许的变动范围。任何加工都有误差，公差把误差限定在可接受范围内。安装时预留的缝隙，正是为了吸收这些偏差和墙体误差。\n\n配置描述则回答「用什么做」：型材系列、玻璃结构、五金品牌或类型、密封材料等。配置与性能参数必须对应，单独看一个数字容易误判。',
        diagram: 'testing',
        terms: [
          { en: 'Dimension', cn: '尺寸', note: '门窗几何大小的量值。' },
          { en: 'Tolerance', cn: '公差', note: '尺寸允许的变动范围，是加工验收的依据。' },
          { en: 'Inspection', cn: '检验', note: '核对实际尺寸是否符合公差要求的活动。' },
        ],
      },
      {
        heading: '保温与隔声参数',
        headingEn: 'Thermal and Acoustic Parameters',
        body: '保温性能常用 U-value（传热系数）表达，数值越低表示越不容易传热。与之相对的概念是 R-value（热阻），数值越高表示越隔热。读懂方向比记住数字更重要。\n\n遮阳性能常用 Solar Heat Gain Coefficient（太阳得热系数，简称 SHGC）表达，它说明有多少太阳热量透过玻璃进入室内。保温和遮阳是不同目标，应根据气候选择。\n\n隔声性能则属于 Sound Insulation 范畴，通常通过专门的隔声指标表达。它取决于玻璃配置、密封和安装，不能仅凭玻璃厚度判断。',
        terms: [
          { en: 'U-value', cn: '传热系数', note: '越低越好，衡量构件传热强弱。' },
          { en: 'R-value', cn: '热阻', note: '越高越好，衡量抵抗热流的能力。' },
          { en: 'Solar Heat Gain Coefficient', cn: '太阳得热系数', note: '太阳辐射热透过玻璃的比例，简称 SHGC。' },
          { en: 'Sound Insulation', cn: '隔声', note: '衡量阻隔声音传递能力的性能方向。' },
        ],
      },
      {
        heading: '三性参数与使用建议',
        headingEn: 'Three Basic Performances and Tips',
        body: '气密性（Airtightness）、水密性（Watertightness）和抗风压性能（Wind Resistance）常被合称为门窗的三性，是评价外围护门窗的基础项目。三者分别对应空气、雨水和结构，不能相互替代。\n\n看参数时，应把三性与玻璃、五金、密封配置一起看。高等级的气密往往依赖连续密封和多点锁；好的水密则还依赖合理的排水路径。\n\n对初学者来说，不必死记任何等级或限值。更重要的是理解每个参数在描述什么、彼此如何关联，以及样品参数与实际工程表现之间为什么会有差别。',
        terms: [
          { en: 'Airtightness', cn: '气密性', note: '阻止空气渗透的能力。' },
          { en: 'Watertightness', cn: '水密性', note: '阻止雨水渗入的能力。' },
          { en: 'Wind Resistance', cn: '抗风压性能', note: '承受风压保持结构完整的能力。' },
        ],
      },
    ],
    relatedWords: ['Dimension', 'Tolerance', 'U-value', 'R-value', 'Solar Heat Gain Coefficient', 'Airtightness', 'Wind Resistance'],
    relatedArticles: ['performance-testing', 'thermal-insulation', 'energy-saving'],
  },

  // 13. 门窗型材表面处理
  {
    id: 'surface-finish',
    title: '门窗型材表面处理',
    titleEn: 'Surface Finishes for Window Profiles',
    category: 'profiles',
    summary: '了解阳极氧化、粉末喷涂、氟碳喷涂与木纹转印等常见表面处理方式，以及它们对耐候和外观的影响。',
    readMinutes: 5,
    sections: [
      {
        heading: '给铝型材穿一件衣服',
        headingEn: 'Giving Aluminum a Coat',
        body: '铝型材刚挤压出来时表面是裸露的金属，容易留下指纹、被污染，长期暴露还会氧化。表面处理就像给它穿一件衣服：既改善外观，又提供保护。\n\n这件「衣服」要满足几个要求：与铝结合牢固、耐日晒雨淋、颜色稳定、不易粉化或褪色。不同处理方式的成本和适用场景不同，因此门窗产品会提供多种选择。\n\n行业里把这一工序称为 Surface Finish（表面处理），常见做法包括阳极氧化、粉末喷涂、氟碳喷涂和木纹转印。',
        terms: [
          { en: 'Surface Finish', cn: '表面处理', note: '在型材表面形成保护或装饰层的工艺统称。' },
          { en: 'Aluminum Profile', cn: '铝型材', note: '表面处理的常见对象，经挤压成型的铝合金长条。' },
        ],
        diagram: 'finish',
      },
      {
        heading: '阳极氧化：让表面自己长出保护层',
        headingEn: 'Anodizing: Growing a Protective Layer',
        body: '阳极氧化的思路很巧妙：不是往铝表面「贴」一层东西，而是通过电化学方法，让铝表面自身生成一层致密的氧化膜。这层膜与基体结合非常牢固，不易剥落。\n\n氧化膜可以染色，因此阳极氧化铝有银白、古铜、香槟等多种颜色，质感偏金属。它的耐磨性和耐候性都比较好，常用于对外观质感要求较高的建筑。\n\n由于膜层是在铝表面原位生成的，尺寸变化很小，适合对装配精度要求高的型材。',
        terms: [
          { en: 'Anodized Aluminum', cn: '阳极氧化铝', note: '经电化学氧化生成致密氧化膜的铝，耐磨且质感偏金属。' },
          { en: 'Surface Finish', cn: '表面处理', note: '改善材料表面性能与外观的工艺类别。' },
        ],
      },
      {
        heading: '粉末喷涂与氟碳喷涂',
        headingEn: 'Powder Coating and Fluorocarbon Coating',
        body: '粉末喷涂是把带电的粉末颗粒喷到型材表面，再经加热固化形成涂层。它的颜色选择非常丰富，涂层较厚，遮盖力好，是门窗中最常见的处理方式之一。\n\n氟碳喷涂使用含氟树脂的涂料，耐候和抗紫外线能力突出，常用于高层建筑或对外观耐久性要求高的项目。它的成本通常高于普通粉末喷涂。\n\n两种方式都属于「外加涂层」，与阳极氧化的「原位生长膜」思路不同。选择时通常结合环境、预算和设计颜色综合考虑。',
        terms: [
          { en: 'Powder Coating', cn: '粉末喷涂', note: '静电喷涂粉末并加热固化成膜的处理方式，颜色选择丰富。' },
        ],
      },
      {
        heading: '木纹转印与选择建议',
        headingEn: 'Wood Grain Finish and Selection Tips',
        body: '木纹转印是在涂层表面通过转印纸和加热加压，形成木纹图案。它让铝型材拥有木材的视觉质感，同时保留铝的强度和耐候性，常用于追求自然风格的建筑。\n\n不同处理方式没有绝对优劣，关键是匹配使用环境与设计目标。比如沿海或高紫外线地区，会更重视耐候性能；室内装饰构件则可能更看重颜色和纹理。\n\n表面处理还影响维护：涂层一旦破损，应及时修补，避免水分从破损处侵入。外观与耐久，始终是表面处理需要平衡的两端。',
        terms: [
          { en: 'Wood Grain Finish', cn: '木纹转印', note: '在涂层上形成木纹图案的处理，兼得铝的性能与木质观感。' },
          { en: 'Surface Finish', cn: '表面处理', note: '需要结合环境与维护条件综合选择。' },
        ],
      },
    ],
    relatedWords: ['Surface Finish', 'Anodized Aluminum', 'Powder Coating', 'Wood Grain Finish', 'Aluminum Profile'],
    relatedArticles: ['aluminum-window', 'manufacturing-flow', 'technical-parameters'],
  },

  // 14. 门窗防水与排水结构
  {
    id: 'waterproof-drainage',
    title: '门窗防水与排水结构',
    titleEn: 'Waterproofing and Drainage in Windows',
    category: 'installation',
    summary: '理解「堵」与「排」两条防水思路，认识密封、排水孔、泛水与安装填缝如何协同避免雨水渗漏。',
    readMinutes: 6,
    sections: [
      {
        heading: '水往低处流',
        headingEn: 'Water Flows Downhill',
        body: '雨伞能挡雨，是因为水沿伞面滑到边缘落下；屋檐和排水沟则把水引离墙体。门窗防水遵循同一条朴素规律：水总会沿阻力最小的路径流动。\n\n因此工程师不会只想着「把水完全挡住」，而是同时安排两条路线：一条尽量阻止水进入室内，另一条允许少量进入腔体的水沿设计好的路径排出室外。\n\n只堵不排，水会积在腔体里找缝隙钻进室内；只排不堵，则室内侧饰面会被打湿。两者必须配合，这就是 Waterproofing（防水）的系统思路。',
        terms: [
          { en: 'Watertightness', cn: '水密性', note: '门窗阻止雨水渗入室内的能力。' },
          { en: 'Waterproofing', cn: '防水', note: '通过构造与材料阻止水渗入的综合措施。' },
        ],
        diagram: 'drainage',
      },
      {
        heading: '第一道防线：密封',
        headingEn: 'First Line of Defense: Sealing',
        body: '防水从密封开始。框扇之间的胶条、玻璃边缘的密封胶条、角部的连续处理，共同构成第一道防线。关闭时胶条被压缩，形成阻挡雨水的屏障。\n\n在平开窗上，密封胶条通常布置成一圈连续的环，关闭后把扇与框之间的缝隙封住。多点锁把扇均匀拉向胶条，让这圈密封受力一致，避免出现局部薄弱点。\n\n但密封不是绝对可靠的：胶条会老化，锁点会磨损，极端风雨下仍可能有水越过第一道防线。所以必须有第二道安排——排水。',
        terms: [
          { en: 'Gasket', cn: '密封胶条', note: '压缩后阻挡雨水与空气的弹性条。' },
          { en: 'Sealant', cn: '密封胶', note: '填充不规则接缝、固化后形成防水层的材料。' },
          { en: 'Watertightness', cn: '水密性', note: '密封质量直接影响防水表现。' },
        ],
      },
      {
        heading: '第二道防线：排水路径',
        headingEn: 'Second Line of Defense: Drainage',
        body: '窗框下部通常设有排水孔和排水通道。进入框腔的少量雨水，会沿腔体流到排水孔，最终排到室外。推拉窗的轨道也是重要的排水路径，因此轨道必须保持通畅。\n\n排水设计要遵循「水往低处流」：开口位置、坡度和通道截面都要便于水排出，同时避免倒灌。有些节点会配合 Flashing（泛水／披水）把水引导到远离墙体的位置。\n\n安装时最忌讳的是把排水孔堵住。发泡胶、密封胶或杂物一旦封住排水口，水会在腔里积聚，反而更容易从室内侧渗出。',
        terms: [
          { en: 'Flashing', cn: '泛水／披水', note: '引导雨水离开接缝、保护墙体的构造层。' },
          { en: 'Caulking', cn: '打密封胶', note: '施打密封胶形成连续防水层的工序。' },
          { en: 'Watertightness', cn: '水密性', note: '排水通畅是实现水密的重要条件。' },
        ],
      },
      {
        heading: '安装环节的防水',
        headingEn: 'Waterproofing During Installation',
        body: '框与墙体之间的接缝是防水的重点部位。室内外要区别处理：空腔常用 Polyurethane Foam（聚氨酯发泡胶）填充保温，室外侧再用耐候密封胶封住，形成连续防水层。\n\n固定用的 Anchor Bolt（锚栓）孔位也要做防水处理，避免水沿孔道进入墙体。窗台外侧通常需要找坡，让雨水顺利流走，不积在窗根。\n\n可以说，产品本身的防水结构只是基础，现场安装的填缝、打胶与披水决定了最终是否渗漏。防水是一个从设计、生产延伸到施工的完整链条。',
        terms: [
          { en: 'Polyurethane Foam', cn: '聚氨酯发泡胶', note: '填充框墙缝隙的保温缓冲材料，本身不等于防水层。' },
          { en: 'Anchor Bolt', cn: '锚栓', note: '固定窗框的连接件，其孔位需做防水处理。' },
          { en: 'Waterproofing', cn: '防水', note: '从节点构造到施工工艺的综合防渗漏措施。' },
        ],
      },
    ],
    relatedWords: ['Watertightness', 'Waterproofing', 'Gasket', 'Sealant', 'Flashing', 'Caulking', 'Polyurethane Foam'],
    relatedArticles: ['installation-flow', 'sealing-system', 'performance-testing'],
  },

  // 15. 门窗节能设计
  {
    id: 'energy-saving',
    title: '门窗节能设计',
    titleEn: 'Energy-Efficient Window Design',
    category: 'performance',
    summary: '从传热、太阳得热和气密三方面入手，理解门窗如何影响建筑能耗，以及节能设计的基本思路。',
    readMinutes: 6,
    sections: [
      {
        heading: '门窗是房子的散热口',
        headingEn: 'Windows as Heat Leaks',
        body: '可以把房子想象成一个保温瓶：墙体像瓶身，门窗则像瓶口和瓶盖。瓶盖若没盖好，热量就容易散失。建筑中相当一部分能耗与门窗的传热和空气渗透有关。\n\n冬天室内热量会通过玻璃和窗框流失，夏天室外热量和太阳辐射又会进入室内。门窗节能的目标就是减少这两方向的能量交换，让采暖和空调更高效。\n\n衡量这方面性能的常用指标包括 U-value（传热系数）和 Solar Heat Gain Coefficient（太阳得热系数，简称 SHGC），再加上气密性。它们分别对应传热、太阳辐射和漏风。',
        terms: [
          { en: 'U-value', cn: '传热系数', note: '数值越低，热量越难穿过门窗。' },
          { en: 'Solar Heat Gain Coefficient', cn: '太阳得热系数', note: '太阳辐射热透过玻璃的比例，简称 SHGC。' },
          { en: 'Thermal Insulation', cn: '隔热保温', note: '门窗减少热量传递的综合能力。' },
        ],
        diagram: 'energy',
      },
      {
        heading: '降低传热：断桥、中空与镀膜',
        headingEn: 'Reducing Heat Transfer',
        body: '降低传热要从三条路径入手。第一是窗框：用 Thermal Break（断桥）结构切断金属的连续导热路径，减少热桥带来的热量流失。\n\n第二是玻璃：采用 Insulated Glass（中空玻璃），利用封闭气体层抑制传导和对流；再配合 Low-E Glass（低辐射镀膜玻璃），减少以辐射形式穿过的热量。\n\n第三是边缘与腔体：使用低导热的间隔条、填充氩气等，进一步改善玻璃边缘和腔室部位的表现。三者叠加，才能把整窗的 U-value 降下来。',
        terms: [
          { en: 'Thermal Break', cn: '断桥', note: '切断金属传导路径的型材结构。' },
          { en: 'Insulated Glass', cn: '中空玻璃', note: '带封闭气体层、降低传导与对流的玻璃单元。' },
          { en: 'Low-E Glass', cn: '低辐射玻璃', note: '带低发射率镀膜、减少辐射换热的玻璃。' },
        ],
      },
      {
        heading: '用好太阳得热 SHGC',
        headingEn: 'Working with SHGC',
        body: 'Solar Heat Gain Coefficient 描述太阳辐射热量透过玻璃进入室内的比例。它和 U-value 关注的方向不同：U-value 更多针对温差传热，SHGC 针对太阳辐射。\n\n不同气候对 SHGC 的期望不同。寒冷地区冬季希望更多阳光热量进入室内，可能倾向较高的 SHGC；炎热地区夏季则希望减少太阳热量，倾向较低的 SHGC 配合遮阳。\n\n因此节能设计没有统一答案，需要结合朝向、气候和使用需求。理解 SHGC 的含义，才能读懂方案背后的取舍。',
        terms: [
          { en: 'Solar Heat Gain Coefficient', cn: '太阳得热系数', note: '太阳辐射热透过玻璃的比例，简称 SHGC。' },
          { en: 'Argon Gas', cn: '氩气', note: '低导热惰性气体，用于中空玻璃腔室以改善保温。' },
        ],
      },
      {
        heading: '气密与整体设计',
        headingEn: 'Airtightness and Whole-System Design',
        body: '再好的玻璃和型材，如果缝隙漏风，节能效果也会大打折扣。Airtightness（气密性）决定室内外空气交换的多少，直接关系到采暖与空调的能耗。\n\n同时要注意 Thermal Bridging（热桥）：窗框与墙体连接处、五金穿洞位置等，都可能成为局部传热的薄弱点。节能设计需要对这些节点仔细处理，而不是只盯住玻璃参数。\n\n综合来看，门窗节能是型材、玻璃、密封、五金和安装共同作用的结果。把每一项短板补上，才能真正降低建筑能耗，提升室内舒适度。',
        terms: [
          { en: 'Airtightness', cn: '气密性', note: '减少漏风带来的能量损失。' },
          { en: 'Thermal Bridging', cn: '热桥', note: '局部传热增强的位置，需要重点处理。' },
          { en: 'Thermal Insulation', cn: '隔热保温', note: '门窗节能性能的核心方向之一。' },
        ],
      },
    ],
    relatedWords: ['U-value', 'Solar Heat Gain Coefficient', 'Thermal Insulation', 'Thermal Break', 'Insulated Glass', 'Low-E Glass', 'Airtightness'],
    relatedArticles: ['thermal-break', 'thermal-insulation', 'technical-parameters'],
  },
];
