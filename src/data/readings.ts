import type { ReadingMaterial } from '../types';

export const readingMaterials: ReadingMaterial[] = [
  {
    id: 'catalog-aluminum',
    title: 'Aluminium Window Systems — Product Overview',
    titleCn: '铝合金窗系统——产品概览',
    type: 'Product Catalogue',
    level: 'beginner',
    paragraphs: [
      {
        en: 'Our aluminium window systems are designed for both residential and light commercial applications. Each system is built around an extruded aluminum profile that can be powder-coated or anodised to suit the project finish. The range includes fixed lights, casements, and sliding configurations. Typical values shown in this brochure are for illustration only and are subject to confirmation against the final project specification.',
        cn: '我们的铝合金窗系统适用于住宅及轻型商业项目。每套系统都以挤压铝型材为核心，可根据项目饰面要求采用粉末喷涂或阳极氧化处理。产品系列包括固定窗、平开窗和推拉窗配置。本手册中显示的典型值仅供参考，须根据最终项目规格确认。',
        highlights: {
          'aluminium window systems': '铝合金窗系统',
          'extruded aluminum profile': '挤压铝型材',
          'powder-coated': '粉末喷涂',
          anodised: '阳极氧化',
          casements: '平开窗',
          'sliding configurations': '推拉配置',
        },
      },
      {
        en: 'An Insulated Glass unit is fitted as standard on most models, and Low-E Glass can be specified where energy performance is a priority. The sash is supported by a Hinge and secured with a Multipoint Lock, selected according to the opening size. All dimensions are nominal and should be verified before ordering. Depending on configuration, certain options may not be available in every market.',
        cn: '大多数型号标配中空玻璃单元，在注重能效的项目中可指定低辐射玻璃。窗扇由铰链支撑，并采用多点锁固定，具体依据开启扇尺寸选择。所有尺寸均为公称尺寸，订购前应核实。视配置而定，某些选件可能并非所有市场均可供应。',
        highlights: {
          'Insulated Glass': '中空玻璃',
          'Low-E Glass': '低辐射玻璃',
          Hinge: '铰链',
          'Multipoint Lock': '多点锁',
          nominal: '标称的（公称的）',
          'Depending on configuration': '视配置而定',
        },
      },
      {
        en: 'Surface finishes are applied in-house under controlled conditions to ensure consistent colour and adhesion. We recommend that the frame be installed by a qualified contractor and that all fixing points be checked before glazing. For typical values and performance data, please refer to the relevant technical data sheet. These figures are indicative and subject to confirmation by our technical department.',
        cn: '表面处理在受控环境下的自有工厂完成，以确保颜色与附着力一致。我们建议由合格承包商安装窗框，并在装玻璃前检查所有固定点。有关典型值和性能数据，请参阅相应的技术数据表。这些数字仅为参考，须经我司技术部门确认。',
        highlights: {
          'Surface finishes': '表面处理',
          'fixing points': '固定点',
          'technical data sheet': '技术数据表',
          'subject to confirmation': '须经确认',
          indicative: '参考性的',
        },
      },
    ],
    keySentences: [
      {
        en: 'Typical values shown in this brochure are for illustration only and are subject to confirmation against the final project specification.',
        cn: '本手册中显示的典型值仅供参考，须根据最终项目规格确认。',
        note: 'be subject to confirmation 表示「须经确认」，是技术资料中常见的限定表达；for illustration only 说明数据仅作示例。',
      },
      {
        en: 'All dimensions are nominal and should be verified before ordering.',
        cn: '所有尺寸均为公称尺寸，订购前应予以核实。',
        note: 'nominal 指公称或标称尺寸；should be verified 是建议性被动语态，语气客观。',
      },
      {
        en: 'The sash is supported by a Hinge and secured with a Multipoint Lock, selected according to the opening size.',
        cn: '窗扇由铰链支撑，并采用多点锁固定，具体依据开启扇尺寸选择。',
        note: '并列被动结构 is supported by / is secured with；过去分词短语 selected according to 作后置定语。',
      },
    ],
    quiz: [
      {
        q: "What does the phrase 'subject to confirmation' indicate in the brochure?",
        options: [
          'The value is final and guaranteed',
          'The value needs to be verified against the final specification',
          'The value applies to all markets',
          'The value is a certified limit',
        ],
        answer: 1,
        explain: 'subject to confirmation 意为「须经确认」，说明数值不是最终保证值，需要根据最终规格核实。',
      },
      {
        q: 'Which glass option is recommended where energy performance is a priority?',
        options: ['Clear float glass', 'Wired glass', 'Low-E Glass', 'Tinted glass'],
        answer: 2,
        explain: '文中指出当能效优先时可指定 Low-E Glass（低辐射玻璃）。',
      },
      {
        q: 'According to the text, who should install the frame?',
        options: ['The end user', 'A qualified contractor', 'The glass supplier', 'Anyone'],
        answer: 1,
        explain: '文中建议由合格承包商（qualified contractor）安装窗框。',
      },
    ],
    relatedWords: ['Aluminum Profile', 'Thermal Break Profile', 'Insulated Glass', 'Double Glazing', 'Low-E Glass', 'Hinge', 'Multipoint Lock'],
  },

  {
    id: 'thermal-break-profile',
    title: 'Thermal Break Profile — Technical Description',
    titleCn: '断桥铝型材——技术说明',
    type: 'Technical Note',
    level: 'intermediate',
    paragraphs: [
      {
        en: 'A Thermal Break Profile is an Aluminum Profile in which two metal sections are joined by a low-conductivity Polyamide Strip. The strip interrupts the flow of heat across the frame, improving the Thermal Insulation of the finished window. The polyamide is mechanically rolled into grooves in the profile rather than glued. Typical bridge widths are selected by the designer, and the final value is subject to confirmation once the extrusion die is fixed.',
        cn: '断桥铝型材是一种通过低导热聚酰胺条将两段金属连接的铝型材。该隔热条阻断热量穿过窗框的传递，提高成品窗的隔热性能。聚酰胺条通过机械滚压方式嵌入型材槽内，而非粘接。典型隔热条宽度由设计人员选定，最终数值须在挤压模具确定后确认。',
        highlights: {
          'Thermal Break Profile': '断桥铝型材',
          'Aluminum Profile': '铝型材',
          'Polyamide Strip': '聚酰胺隔热条',
          'Thermal Insulation': '隔热性能',
          'low-conductivity': '低导热性',
          'mechanically rolled': '机械滚压',
        },
      },
      {
        en: 'The polyamide strip is normally made from glass-fibre-reinforced nylon, chosen for its dimensional stability at high temperature. During powder coating, the profile must withstand elevated temperatures without distortion. Depending on configuration, the strip may be a single wide web or a pair of narrower webs. All dimensions shown in the drawing are indicative and must be checked against the production sample.',
        cn: '聚酰胺条通常由玻璃纤维增强尼龙制成，因其在高温下具有尺寸稳定性而被选用。在粉末喷涂过程中，型材必须承受高温而不变形。视配置而定，隔热条可以是单条宽幅筋，也可以是两条较窄的筋。图纸所示所有尺寸仅供参考，必须对照生产样品核对。',
        highlights: {
          'glass-fibre-reinforced nylon': '玻纤增强尼龙',
          'dimensional stability': '尺寸稳定性',
          'powder coating': '粉末喷涂',
          'Depending on configuration': '视配置而定',
          indicative: '参考性的',
        },
      },
      {
        en: 'A wider polyamide strip generally reduces heat transfer, but it also increases material cost and may affect structural stiffness. Our engineers balance these factors against the target U-value of the system. The information here is provided for guidance only and does not constitute a performance guarantee. For project-specific data, please request a confirmation drawing.',
        cn: '较宽的聚酰胺条通常可减少热传递，但也会增加材料成本并可能影响结构刚度。我们的工程师会根据系统目标传热系数（U-value）权衡这些因素。此处信息仅供参考，不构成性能保证。如需项目专用数据，请索取确认图纸。',
        highlights: {
          'U-value': '传热系数（U值）',
          'structural stiffness': '结构刚度',
          'for guidance only': '仅供参考',
          'performance guarantee': '性能保证',
          'confirmation drawing': '确认图纸',
        },
      },
    ],
    keySentences: [
      {
        en: 'A Thermal Break Profile is an Aluminum Profile in which two metal sections are joined by a low-conductivity Polyamide Strip.',
        cn: '断桥铝型材是一种通过低导热聚酰胺条将两段金属连接的铝型材。',
        note: 'in which 引导定语从句，相当于 in the profile；被动语态 are joined by 描述结构组成。',
      },
      {
        en: 'The information here is provided for guidance only and does not constitute a performance guarantee.',
        cn: '此处信息仅供参考，不构成性能保证。',
        note: 'for guidance only 与 do not constitute 是技术免责常用搭配，语气正式客观。',
      },
      {
        en: 'A wider polyamide strip generally reduces heat transfer, but it also increases material cost and may affect structural stiffness.',
        cn: '较宽的聚酰胺条通常可减少热传递，但也会增加材料成本并可能影响结构刚度。',
        note: 'generally 与 may 体现限定语气；but 连接前后取舍关系，常见于技术权衡描述。',
      },
    ],
    quiz: [
      {
        q: 'How is the polyamide strip attached to the aluminum profile?',
        options: ['Glued with silicone', 'Mechanically rolled into grooves', 'Welded to the metal', 'Screwed through the frame'],
        answer: 1,
        explain: '文中明确说明隔热条通过机械滚压嵌入槽内，而非粘接。',
      },
      {
        q: 'What is the main purpose of the polyamide strip?',
        options: ['To add colour', 'To increase weight', 'To interrupt heat flow across the frame', 'To hold the glass'],
        answer: 2,
        explain: '隔热条的作用是阻断热量穿过窗框，提高隔热性能。',
      },
      {
        q: "What does 'for guidance only' mean?",
        options: [
          'It is a certified limit',
          'It is a binding contract',
          'It is reference information, not a guarantee',
          'It applies to all projects',
        ],
        answer: 2,
        explain: 'for guidance only 表示「仅供参考」，不构成性能保证。',
      },
    ],
    relatedWords: ['Thermal Break Profile', 'Polyamide Strip', 'Aluminum Profile', 'Thermal Insulation', 'U-value', 'Tolerance'],
  },

  {
    id: 'sealing-system',
    title: 'Window Sealing System',
    titleCn: '门窗密封系统',
    type: 'Product Bulletin',
    level: 'intermediate',
    paragraphs: [
      {
        en: 'A reliable Window Sealing System combines several elements, each serving a different function. The primary Gasket is compressed between the sash and the frame to limit air leakage. A secondary Weatherstrip provides a second barrier against wind-driven rain. Exact compression rates are selected by the profile designer and remain subject to confirmation.',
        cn: '可靠的门窗密封系统由多个元件组成，各自承担不同功能。主密封胶条在窗扇与窗框之间被压缩，以限制空气泄漏。次级防风条提供第二道阻挡，抵御风雨侵入。精确的压缩率由型材设计人员选定，并须经确认。',
        highlights: {
          'Window Sealing System': '门窗密封系统',
          Gasket: '密封胶条',
          Weatherstrip: '防风密封条',
          'air leakage': '空气泄漏',
          'wind-driven rain': '风雨侵入',
          'subject to confirmation': '须经确认',
        },
      },
      {
        en: 'EPDM Gasket materials are widely used because of their resistance to ageing and ozone. Brush Seal products are often fitted at sliding interfaces where a rubbing contact is acceptable. Silicone Sealant is applied at joints and around the frame perimeter during installation. The choice of seal depends on the opening type and the exposure conditions of the building.',
        cn: 'EPDM 胶条因其耐老化和耐臭氧性能而被广泛使用。毛条产品常安装在允许摩擦接触的推拉界面处。安装时在接缝处及窗框周边施打硅酮密封胶。密封材料的选择取决于开启类型和建筑所处的暴露条件。',
        highlights: {
          'EPDM Gasket': '三元乙丙胶条',
          'Brush Seal': '毛条密封',
          'Silicone Sealant': '硅酮密封胶',
          ageing: '老化',
          'exposure conditions': '暴露条件',
          'rubbing contact': '摩擦接触',
        },
      },
      {
        en: 'A continuous seal is more effective than a discontinuous one, so corners should be properly joined. We recommend that the supplier confirm the compression set of the gasket before bulk production. Typical performance figures are given for illustration only. Actual Airtightness and Watertightness depend on both the product and the quality of installation.',
        cn: '连续密封比间断密封更有效，因此转角处应妥善连接。我们建议供应商在批量生产前确认胶条的压缩永久变形。典型性能数据仅作示例给出。实际气密性与水密性取决于产品本身和安装质量。',
        highlights: {
          'continuous seal': '连续密封',
          'compression set': '压缩永久变形',
          Airtightness: '气密性',
          Watertightness: '水密性',
          'for illustration only': '仅作示例',
        },
      },
    ],
    keySentences: [
      {
        en: 'A reliable Window Sealing System combines several elements, each serving a different function.',
        cn: '可靠的门窗密封系统由多个元件组成，各自承担不同功能。',
        note: 'each serving a different function 是独立主格结构，作伴随说明，技术写作中常见。',
      },
      {
        en: 'Actual Airtightness and Watertightness depend on both the product and the quality of installation.',
        cn: '实际气密性与水密性取决于产品本身和安装质量。',
        note: 'depend on both A and B 表示「取决于 A 和 B 两方面」；此处强调安装质量同样重要。',
      },
      {
        en: 'The choice of seal depends on the opening type and the exposure conditions of the building.',
        cn: '密封材料的选择取决于开启类型和建筑所处的暴露条件。',
        note: 'the choice of... depends on... 是描述选型依据的常用句型。',
      },
    ],
    quiz: [
      {
        q: 'Which seal is often fitted at sliding interfaces?',
        options: ['EPDM Gasket', 'Brush Seal', 'Silicone Sealant', 'Insulated Glass'],
        answer: 1,
        explain: '文中指出毛条（Brush Seal）常用于允许摩擦接触的推拉界面。',
      },
      {
        q: 'Why are EPDM gaskets widely used?',
        options: [
          'Because they are cheap',
          'Because of resistance to ageing and ozone',
          'Because they are transparent',
          'Because they are coloured',
        ],
        answer: 1,
        explain: 'EPDM 胶条因耐老化、耐臭氧而被广泛使用。',
      },
      {
        q: 'What does the text say about actual airtightness and watertightness?',
        options: [
          'They are guaranteed by the gasket alone',
          'They depend only on the glass',
          'They depend on both product and installation quality',
          'They are fixed values',
        ],
        answer: 2,
        explain: '文中说明实际气密性、水密性取决于产品与安装质量两方面。',
      },
    ],
    relatedWords: ['Gasket', 'EPDM Gasket', 'Weatherstrip', 'Brush Seal', 'Silicone Sealant', 'Airtightness', 'Watertightness'],
  },

  {
    id: 'insulated-glass',
    title: 'Insulated Glass Unit — Product Data',
    titleCn: '中空玻璃单元——产品数据',
    type: 'Data Sheet',
    level: 'intermediate',
    paragraphs: [
      {
        en: 'An Insulated Glass unit, also referred to as Double Glazing, consists of two or more panes separated by a Spacer Bar and sealed around the edges. The cavity between the panes may be filled with air or with Argon Gas to reduce heat transfer. Low-E Glass coatings can be applied to one of the internal surfaces. All values listed below are typical and subject to confirmation for the final build-up.',
        cn: '中空玻璃单元（也称双层玻璃）由两片或多片玻璃组成，中间用间隔条隔开并在边缘密封。玻璃之间的空腔可填充空气或氩气以减少热传递。低辐射镀膜可施加在其中一面内表面上。以下所列数值均为典型值，最终配置须经确认。',
        highlights: {
          'Insulated Glass': '中空玻璃',
          'Double Glazing': '双层玻璃',
          'Spacer Bar': '间隔条',
          'Argon Gas': '氩气',
          'Low-E Glass': '低辐射玻璃',
          'subject to confirmation': '须经确认',
        },
      },
      {
        en: 'The Spacer Bar is normally made of aluminium and contains a desiccant to absorb residual moisture inside the cavity. A secondary seal, usually made of silicone or polysulfide, keeps the unit hermetically closed. The thickness of the cavity is chosen by the designer depending on configuration and target performance. Nominal dimensions are shown in the drawing and must be verified before fabrication.',
        cn: '间隔条通常由铝制成，内含干燥剂以吸收空腔内的残余水分。第二道密封（通常为硅酮或聚硫）使单元保持气密闭合。空腔厚度由设计人员根据配置和目标性能选定。图纸所示为公称尺寸，制造前必须核实。',
        highlights: {
          desiccant: '干燥剂',
          'residual moisture': '残余水分',
          'secondary seal': '第二道密封',
          'hermetically closed': '气密闭合',
          'Nominal dimensions': '公称尺寸',
          'depending on configuration': '视配置而定',
        },
      },
      {
        en: 'Edge deletion is carried out before assembly so that the coating does not interfere with adhesion of the sealants. Units should be stored upright and protected from prolonged exposure to moisture before installation. For the purpose of illustration, performance data may be presented as ranges rather than fixed numbers. Please confirm the exact specification with our technical team before placing an order.',
        cn: '组装前需进行边缘除膜，以免镀膜影响密封胶的附着力。玻璃单元在安装前应直立存放，并避免长时间暴露于潮湿环境。为便于说明，性能数据可能以范围而非固定数值呈现。下单前请与我方技术团队确认确切规格。',
        highlights: {
          'Edge deletion': '边缘除膜',
          adhesion: '附着力',
          'stored upright': '直立存放',
          'For the purpose of illustration': '为便于说明',
          ranges: '范围值',
        },
      },
    ],
    keySentences: [
      {
        en: 'An Insulated Glass unit, also referred to as Double Glazing, consists of two or more panes separated by a Spacer Bar and sealed around the edges.',
        cn: '中空玻璃单元（也称双层玻璃）由两片或多片玻璃组成，中间用间隔条隔开并在边缘密封。',
        note: 'also referred to as 是「也称为」的被动表达；consists of 描述组成；过去分词 separated 和 sealed 作后置定语。',
      },
      {
        en: 'The cavity between the panes may be filled with air or with Argon Gas to reduce heat transfer.',
        cn: '玻璃之间的空腔可填充空气或氩气以减少热传递。',
        note: 'may be filled with 表示「可填充」，被动语态加情态动词，语气谨慎；to reduce 表目的。',
      },
      {
        en: 'For the purpose of illustration, performance data may be presented as ranges rather than fixed numbers.',
        cn: '为便于说明，性能数据可能以范围而非固定数值呈现。',
        note: 'rather than 表示「而非」，用于对比；may be presented 体现数据非最终值。',
      },
    ],
    quiz: [
      {
        q: 'What is the function of the desiccant in the spacer bar?',
        options: ['To add colour to the glass', 'To absorb residual moisture', 'To increase the weight', 'To reflect light'],
        answer: 1,
        explain: '干燥剂的作用是吸收空腔内的残余水分。',
      },
      {
        q: 'Why is edge deletion performed?',
        options: [
          'To make the glass transparent',
          'To remove the spacer',
          'So the coating does not interfere with sealant adhesion',
          'To cool the glass',
        ],
        answer: 2,
        explain: '边缘除膜是为了避免镀膜影响密封胶附着力。',
      },
      {
        q: 'How may performance data be presented in this document?',
        options: [
          'As certified fixed limits',
          'As ranges for illustration',
          'As legal guarantees',
          'As single exact numbers',
        ],
        answer: 1,
        explain: '文中说明性能数据可能以范围形式呈现，作为示例说明，而非固定认证值。',
      },
    ],
    relatedWords: ['Insulated Glass', 'Double Glazing', 'Low-E Glass', 'Argon Gas', 'Spacer Bar'],
  },

  {
    id: 'sound-insulation',
    title: 'Acoustic Performance of Windows',
    titleCn: '门窗隔音性能',
    type: 'Technical Bulletin',
    level: 'advanced',
    paragraphs: [
      {
        en: 'The Sound Insulation provided by a window depends on the glass build-up, the frame, and the quality of the seals. A single pane offers limited attenuation, whereas an Insulated Glass unit with an asymmetric pane thickness performs better across a wider frequency range. The use of Argon Gas has only a minor influence on acoustic behaviour compared with its effect on thermal performance. Actual results vary with the installation and must not be assumed from the glass alone.',
        cn: '窗户的隔音性能取决于玻璃配置、窗框及密封质量。单片玻璃的衰减有限，而采用非对称玻璃厚度的中空玻璃单元在更宽频率范围内表现更好。与对热性能的影响相比，氩气对声学行为的影响较小。实际结果因安装而异，不能仅凭玻璃推断。',
        highlights: {
          'Sound Insulation': '隔音性能',
          attenuation: '衰减',
          asymmetric: '非对称的',
          'frequency range': '频率范围',
          'acoustic behaviour': '声学特性',
          'Insulated Glass': '中空玻璃',
        },
      },
      {
        en: 'Airtightness is critical because even a small gap can allow sound to bypass the glazing. For this reason, a continuous Gasket around the sash is more important than the mass of the glass in many cases. Laminated panes may be specified where low-frequency traffic noise dominates. Any figure quoted should be treated as a typical value and confirmed by project-specific testing.',
        cn: '气密性至关重要，因为即使很小的缝隙也会让声音绕过玻璃。因此在许多情况下，窗扇周围连续密封胶条比玻璃质量更重要。在低频交通噪声为主的情况下可指定夹层玻璃。所引用的任何数值都应视为典型值，并通过项目专项测试确认。',
        highlights: {
          Airtightness: '气密性',
          bypass: '绕过、旁路',
          'continuous Gasket': '连续密封胶条',
          'Laminated panes': '夹层玻璃',
          'typical value': '典型值',
          'project-specific testing': '项目专项测试',
        },
      },
      {
        en: 'The frame should be fixed rigidly and the gap around it fully filled, since flanking transmission can reduce overall performance. Where two panes are of equal thickness, a coincidence dip may occur at certain frequencies. Designers often combine different glass thicknesses to avoid this effect. The information given here is for guidance only and is not a warranty of a particular acoustic rating.',
        cn: '窗框应牢固固定，周边缝隙应完全填满，因为侧向传声会降低整体性能。当两片玻璃厚度相同时，某些频率下可能出现吻合谷。设计人员常采用不同玻璃厚度组合以避免该效应。此处信息仅供参考，不构成对特定隔音等级的保证。',
        highlights: {
          'fixed rigidly': '牢固固定',
          'flanking transmission': '侧向传声',
          'coincidence dip': '吻合谷',
          'for guidance only': '仅供参考',
          warranty: '保证',
        },
      },
    ],
    keySentences: [
      {
        en: 'A single pane offers limited attenuation, whereas an Insulated Glass unit with an asymmetric pane thickness performs better across a wider frequency range.',
        cn: '单片玻璃的衰减有限，而采用非对称玻璃厚度的中空玻璃单元在更宽频率范围内表现更好。',
        note: 'whereas 表示对比转折；across a wider frequency range 作范围状语。',
      },
      {
        en: 'Any figure quoted should be treated as a typical value and confirmed by project-specific testing.',
        cn: '所引用的任何数值都应视为典型值，并通过项目专项测试确认。',
        note: 'quoted 为过去分词作后置定语修饰 figure；should be treated as 是建议性被动表达。',
      },
      {
        en: 'The information given here is for guidance only and is not a warranty of a particular acoustic rating.',
        cn: '此处信息仅供参考，不构成对特定隔音等级的保证。',
        note: 'given here 作后置定语；is not a warranty of 是免责声明常用结构。',
      },
    ],
    quiz: [
      {
        q: 'According to the text, what is more important than glass mass in many cases?',
        options: ['Glass colour', 'A continuous gasket', 'Argon gas', 'Frame weight'],
        answer: 1,
        explain: '文中指出许多情况下连续密封胶条比玻璃质量更重要。',
      },
      {
        q: 'What may cause a coincidence dip?',
        options: ['Two panes of equal thickness', 'Asymmetric panes', 'Laminated glass', 'A wide cavity'],
        answer: 0,
        explain: '文中说明两片玻璃厚度相同时可能在特定频率出现吻合谷。',
      },
      {
        q: 'What should be done with any acoustic figure quoted?',
        options: [
          'Treat it as a guaranteed limit',
          'Ignore it',
          'Treat it as typical and confirm by testing',
          'Use it as a legal value',
        ],
        answer: 2,
        explain: '所引数值应视为典型值并经项目专项测试确认。',
      },
    ],
    relatedWords: ['Sound Insulation', 'Insulated Glass', 'Airtightness', 'Gasket', 'Argon Gas', 'Double Glazing'],
  },

  {
    id: 'thermal-insulation',
    title: 'Thermal Performance Explained',
    titleCn: '隔热性能解析',
    type: 'Technical Guide',
    level: 'advanced',
    paragraphs: [
      {
        en: 'The Thermal Insulation of a window is commonly expressed by its U-value, which describes the rate of heat transfer through the whole assembly. A lower value indicates better insulating performance. The overall figure is influenced by the frame, the glass, and the spacer, so improving one element alone gives only a limited benefit. Values quoted in this guide are typical and subject to confirmation for the specified system.',
        cn: '窗户的隔热性能通常用传热系数（U-value）表示，它描述热量穿过整个构件的速率。数值越低，保温性能越好。整体数值受窗框、玻璃和间隔条共同影响，因此仅改进单一要素带来的提升有限。本指南所引数值为典型值，须针对指定系统确认。',
        highlights: {
          'Thermal Insulation': '隔热性能',
          'U-value': '传热系数（U值）',
          'rate of heat transfer': '传热速率',
          spacer: '间隔条',
          'subject to confirmation': '须经确认',
        },
      },
      {
        en: 'Low-E Glass reduces radiation losses by reflecting long-wave energy back into the room. Argon Gas in the cavity lowers convective transfer compared with ordinary air. A Thermal Break Profile limits conduction through the metal frame by inserting a Polyamide Strip. The combined effect of these measures depends on configuration and cannot be predicted from a single component.',
        cn: '低辐射玻璃通过将长波能量反射回室内减少辐射散热。与空气相比，空腔中的氩气降低对流换热。断桥铝型材通过插入聚酰胺条限制热量经金属框传导。这些措施的综合效果视配置而定，无法由单一部件推断。',
        highlights: {
          'Low-E Glass': '低辐射玻璃',
          'radiation losses': '辐射散热',
          'Argon Gas': '氩气',
          'convective transfer': '对流换热',
          'Thermal Break Profile': '断桥铝型材',
          'depends on configuration': '取决于配置',
        },
      },
      {
        en: 'Solar control is a separate consideration from heat retention and should not be confused with it. A coating that reduces summer gain may also reduce winter daylight and passive heat. Designers therefore balance competing objectives rather than maximising one number. For illustration, a comparison table may show relative trends instead of certified values; please request project data where precise figures are required.',
        cn: '太阳能控制与保温是不同的考量，不应混淆。减少夏季得热的镀膜也可能减少冬季采光和被动得热。因此设计人员需要权衡相互竞争的目标，而非最大化单一数值。为便于说明，对比表可能显示相对趋势而非认证值；如需精确数值，请索取项目数据。',
        highlights: {
          'Solar control': '太阳能控制',
          'heat retention': '保温',
          'passive heat': '被动得热',
          'competing objectives': '相互竞争的目标',
          'For illustration': '为便于说明',
          'certified values': '认证值',
        },
      },
    ],
    keySentences: [
      {
        en: 'A lower value indicates better insulating performance.',
        cn: '数值越低，保温性能越好。',
        note: '简单比较句型；lower 与 better 对应，常用于解释 U-value 含义。',
      },
      {
        en: 'The combined effect of these measures depends on configuration and cannot be predicted from a single component.',
        cn: '这些措施的综合效果视配置而定，无法由单一部件推断。',
        note: 'depends on 与 cannot be predicted 并列谓语，强调系统性，避免以偏概全。',
      },
      {
        en: 'Designers therefore balance competing objectives rather than maximising one number.',
        cn: '因此设计人员需要权衡相互竞争的目标，而非最大化单一数值。',
        note: 'rather than 连接两个动名词短语，表示取舍；therefore 体现逻辑推导。',
      },
    ],
    quiz: [
      {
        q: 'What does a lower U-value indicate?',
        options: ['Worse insulation', 'Better insulation', 'No insulation', 'Higher cost only'],
        answer: 1,
        explain: 'U-value 越低表示保温性能越好。',
      },
      {
        q: 'What is the role of Low-E Glass?',
        options: [
          'To reduce radiation losses',
          'To add structural strength',
          'To increase convection',
          'To change the frame colour',
        ],
        answer: 0,
        explain: '低辐射玻璃通过反射长波能量减少辐射散热。',
      },
      {
        q: 'How should solar control be regarded relative to heat retention?',
        options: [
          'As the same thing',
          'As a separate consideration',
          'As unnecessary',
          'As a guaranteed value',
        ],
        answer: 1,
        explain: '文中强调太阳能控制与保温是不同的考量，不应混淆。',
      },
    ],
    relatedWords: ['Thermal Insulation', 'U-value', 'Low-E Glass', 'Argon Gas', 'Thermal Break Profile', 'Polyamide Strip', 'Insulated Glass'],
  },

  {
    id: 'installation-guide',
    title: 'Window Installation Guide',
    titleCn: '门窗安装说明书',
    type: 'Installation Manual',
    level: 'beginner',
    paragraphs: [
      {
        en: 'This guide describes the recommended sequence for installing a window into a prepared opening. Before starting, check that the opening dimensions match the drawing and that the reveal is reasonably square. The frame should be handled carefully and kept square during positioning. Any deviation should be recorded and reported before work continues.',
        cn: '本说明描述将窗户安装到已准备好洞口的推荐步骤。开始之前，检查洞口尺寸是否与图纸一致，洞口侧面是否基本方正。搬运窗框时应小心，定位过程中保持方正。任何偏差都应记录并在继续施工前上报。',
        highlights: {
          'recommended sequence': '推荐步骤',
          'opening dimensions': '洞口尺寸',
          reveal: '洞口侧面',
          square: '方正',
          deviation: '偏差',
        },
      },
      {
        en: 'Position the frame in the opening and check it for level and plumb using a suitable instrument. Frame Fixing is carried out with anchors or brackets at points agreed with the structural engineer. Do not overtighten the fixings, as this may distort the profile. Temporary wedges should be removed only after the fixings are secured.',
        cn: '将窗框放入洞口，使用合适仪器检查其水平度与垂直度。窗框固定采用锚固件或支架，固定点须与结构工程师商定。不要过度拧紧固定件，以免型材变形。临时楔块应在固定件紧固后方可移除。',
        highlights: {
          'level and plumb': '水平度与垂直度',
          'Frame Fixing': '窗框固定',
          anchors: '锚固件',
          brackets: '支架',
          overtighten: '过度拧紧',
          distort: '变形',
        },
      },
      {
        en: 'The gap between the frame and the wall should be filled with a suitable insulating material, avoiding voids. Waterproofing is then applied at the external joint to shed rain, while an internal seal maintains airtightness. A bead of Silicone Sealant is commonly used at the perimeter. We recommend that the installer confirm the detailing on site, since local conditions vary.',
        cn: '窗框与墙体之间的缝隙应填充合适的保温材料，避免空洞。随后在外侧接缝处做防水以排雨水，内侧密封则保持气密性。周边通常采用一道硅酮密封胶。我们建议安装人员在现场确认节点做法，因为现场条件各异。',
        highlights: {
          'insulating material': '保温材料',
          voids: '空洞',
          Waterproofing: '防水',
          airtightness: '气密性',
          'Silicone Sealant': '硅酮密封胶',
          detailing: '节点细部',
        },
      },
      {
        en: 'Finally, operate the sash several times to confirm smooth movement and correct engagement of the hardware. Clean the glass and remove any protective film before handover. Record the completion date and any observations in the installation report. Note that a high-performing window can still perform poorly if Installation is carried out carelessly.',
        cn: '最后，多次启闭窗扇以确认活动顺畅、五金啮合正确。移交前清洁玻璃并撕除保护膜。在安装记录表中填写完工日期及任何观察事项。请注意，即使高性能的窗户，若安装草率，最终表现仍可能不佳。',
        highlights: {
          engagement: '啮合',
          hardware: '五金',
          'protective film': '保护膜',
          'installation report': '安装记录表',
          Installation: '安装',
        },
      },
    ],
    keySentences: [
      {
        en: 'Before starting, check that the opening dimensions match the drawing and that the reveal is reasonably square.',
        cn: '开始之前，检查洞口尺寸是否与图纸一致，洞口侧面是否基本方正。',
        note: 'check that... and that... 引导两个宾语从句；reasonably 是限定语，语气客观。',
      },
      {
        en: 'Do not overtighten the fixings, as this may distort the profile.',
        cn: '不要过度拧紧固定件，以免型材变形。',
        note: '祈使句否定加 as 引导原因状语从句；may 表示可能后果。',
      },
      {
        en: 'Note that a high-performing window can still perform poorly if Installation is carried out carelessly.',
        cn: '请注意，即使高性能的窗户，若安装草率，最终表现仍可能不佳。',
        note: 'Note that 引导宾语从句；if 条件句用被动语态 is carried out，强调安装动作。',
      },
    ],
    quiz: [
      {
        q: 'What should be checked before starting installation?',
        options: [
          'The colour of the glass',
          'The opening dimensions and squareness',
          'The price',
          'The brand',
        ],
        answer: 1,
        explain: '文中要求开始前检查洞口尺寸与方正度。',
      },
      {
        q: 'Why should the fixings not be overtightened?',
        options: [
          'Because it wastes time',
          'Because it may distort the profile',
          'Because it is cheaper',
          'Because it increases weight',
        ],
        answer: 1,
        explain: '过度拧紧固定件可能导致型材变形。',
      },
      {
        q: 'Where is waterproofing applied?',
        options: ['Only inside', 'At the external joint', 'On the glass', 'On the hardware'],
        answer: 1,
        explain: '防水施作于外侧接缝处，以排雨水。',
      },
    ],
    relatedWords: ['Installation', 'Frame Fixing', 'Waterproofing', 'Silicone Sealant', 'Dimension', 'Tolerance'],
  },

  {
    id: 'technical-datasheet',
    title: 'Technical Data Sheet',
    titleCn: '门窗产品技术参数表',
    type: 'Data Sheet',
    level: 'advanced',
    paragraphs: [
      {
        en: 'This Technical Data Sheet summarises the declared characteristics of the system. The table is organised by component, with separate entries for the frame, the glazing, and the hardware. All figures are typical values obtained under defined conditions and are subject to confirmation for the supplied configuration. They should not be read as certified limits for every project.',
        cn: '本技术参数表汇总了该系统的申报特性。表格按部件组织，分别列出窗框、玻璃和五金的条目。所有数值均为在规定条件下获得的典型值，须针对供货配置确认。不应将其理解为适用于每个项目的认证限值。',
        highlights: {
          'Technical Data Sheet': '技术参数表',
          'declared characteristics': '申报特性',
          component: '部件',
          'typical values': '典型值',
          'subject to confirmation': '须经确认',
          'certified limits': '认证限值',
        },
      },
      {
        en: 'Thermal performance is reported by the U-value of the assembled window, taking account of the frame and the glass edge. Airtightness and Watertightness are classified according to the relevant test method, and the classification is valid only for the tested specimen. Wind Resistance is expressed as a design pressure rather than a failure point. Values for other configurations are indicative and require confirmation.',
        cn: '热性能以组装窗的传热系数（U-value）报告，已考虑窗框与玻璃边缘。气密性与水密性按相关测试方法分级，且该分级仅对送检试样有效。抗风压以设计压力表示，而非破坏点。其他配置的数值仅供参考，须经确认。',
        highlights: {
          'U-value': '传热系数（U值）',
          Airtightness: '气密性',
          Watertightness: '水密性',
          'test method': '测试方法',
          'tested specimen': '送检试样',
          'Wind Resistance': '抗风压',
          'design pressure': '设计压力',
          indicative: '参考性的',
        },
      },
      {
        en: 'Dimension entries are given as nominal sizes together with the permitted Tolerance for fabrication. Inspection of finished units is carried out against these tolerances before dispatch. Where a parameter is not listed, it should not be assumed to be zero or unlimited. Please contact our technical department to confirm any value that is critical to your design.',
        cn: '尺寸条目以公称尺寸连同制造允许公差给出。成品在发运前按这些公差进行检验。未列出的参数不应被假定为零或无限。若某数值对您的设计至关重要，请联系我方技术部门确认。',
        highlights: {
          Dimension: '尺寸',
          'nominal sizes': '公称尺寸',
          Tolerance: '公差',
          fabrication: '制造',
          Inspection: '检验',
          dispatch: '发运',
        },
      },
    ],
    keySentences: [
      {
        en: 'All figures are typical values obtained under defined conditions and are subject to confirmation for the supplied configuration.',
        cn: '所有数值均为在规定条件下获得的典型值，须针对供货配置确认。',
        note: 'obtained under defined conditions 作后置定语；and 连接两个被动谓语，限定数值适用范围。',
      },
      {
        en: 'Wind Resistance is expressed as a design pressure rather than a failure point.',
        cn: '抗风压以设计压力表示，而非破坏点。',
        note: 'be expressed as 表示「以……表示」；rather than 引出对比对象。',
      },
      {
        en: 'Where a parameter is not listed, it should not be assumed to be zero or unlimited.',
        cn: '未列出的参数不应被假定为零或无限。',
        note: 'Where 引导条件状语从句，意为「在……情况下」；should not be assumed 是被动建议式。',
      },
    ],
    quiz: [
      {
        q: 'How is Wind Resistance expressed?',
        options: ['As a failure point', 'As a design pressure', 'As a colour code', 'As a weight'],
        answer: 1,
        explain: '文中说明抗风压以设计压力表示，而非破坏点。',
      },
      {
        q: 'What are the figures in the sheet?',
        options: [
          'Certified limits for all projects',
          'Typical values subject to confirmation',
          'Legal guarantees',
          'Random estimates',
        ],
        answer: 1,
        explain: '表中数值为典型值，须针对供货配置确认。',
      },
      {
        q: 'What should be done with an unlisted parameter?',
        options: [
          'Assume it is zero',
          'Assume it is unlimited',
          'Not assume anything; confirm with the technical department',
          'Ignore the design',
        ],
        answer: 2,
        explain: '文中说明未列出的参数不应假定为零或无限，应联系技术部门确认。',
      },
    ],
    relatedWords: ['U-value', 'Airtightness', 'Watertightness', 'Wind Resistance', 'Dimension', 'Tolerance', 'Inspection'],
  },

  {
    id: 'quotation',
    title: 'Quotation Letter',
    titleCn: '门窗产品报价单',
    type: 'Business Letter',
    level: 'intermediate',
    paragraphs: [
      {
        en: 'Thank you for your enquiry dated 12 March concerning the aluminium windows for your project. We are pleased to submit our Quotation for the items listed in the attached schedule. Prices are calculated on the basis of the dimensions provided in your drawing. Please note that any change to the specification may affect the final price.',
        cn: '感谢您3月12日就贵项目铝合金窗的询盘。我们很高兴就附件清单所列项目提交报价。价格依据贵方图纸提供的尺寸计算。请注意，规格的任何变更都可能影响最终价格。',
        highlights: {
          enquiry: '询盘',
          Quotation: '报价',
          'attached schedule': '附件清单',
          dimensions: '尺寸',
          specification: '规格',
        },
      },
      {
        en: 'The quoted price is valid for thirty days from the date of this letter and is given on an FOB basis. Alternatively, we can offer CIF terms on request. The applicable Incoterms rule should be agreed before the order is placed. Lead Time is estimated at eight weeks after approval of drawings and receipt of the deposit.',
        cn: '所报价格自本函日期起三十天内有效，按 FOB 条款报价。亦可应要求提供 CIF 条款。适用的国际贸易术语（Incoterms）应在下单前商定。交货期预计为图纸批准并收到定金后八周。',
        highlights: {
          'valid for thirty days': '三十天内有效',
          FOB: '装运港船上交货',
          CIF: '成本加保险费加运费',
          Incoterms: '国际贸易术语',
          'Lead Time': '交货期',
          deposit: '定金',
        },
      },
      {
        en: 'The above lead time is an estimate and remains subject to confirmation once the production slot is reserved. Packing, marking, and documentation are included unless otherwise stated. We recommend that you confirm the delivery address and any import requirements at an early stage. We hope this offer meets your requirements and look forward to your response.',
        cn: '上述交货期为预估，须在预留生产档期后确认。除非另有说明，包装、标识及单据均已包含。我们建议您尽早确认收货地址及任何进口要求。希望本报盘满足贵方要求，期待您的回复。',
        highlights: {
          estimate: '预估值',
          'subject to confirmation': '须经确认',
          'production slot': '生产档期',
          'unless otherwise stated': '除非另有说明',
          'import requirements': '进口要求',
        },
      },
    ],
    keySentences: [
      {
        en: 'Prices are calculated on the basis of the dimensions provided in your drawing.',
        cn: '价格依据贵方图纸提供的尺寸计算。',
        note: 'on the basis of 表示「基于」；provided in your drawing 为过去分词短语作后置定语。',
      },
      {
        en: 'The applicable Incoterms rule should be agreed before the order is placed.',
        cn: '适用的国际贸易术语应在下单前商定。',
        note: 'should be agreed 是建议性被动语态；before the order is placed 为时间状语从句，也用被动。',
      },
      {
        en: 'The above lead time is an estimate and remains subject to confirmation once the production slot is reserved.',
        cn: '上述交货期为预估，须在预留生产档期后确认。',
        note: 'remains subject to confirmation 表示「仍需确认」；once 引导时间条件从句。',
      },
    ],
    quiz: [
      {
        q: 'On what basis are prices calculated?',
        options: ['On the colour chosen', 'On the dimensions in the drawing', 'On the delivery date', 'On the currency rate'],
        answer: 1,
        explain: '价格依据图纸提供的尺寸计算。',
      },
      {
        q: "What does 'valid for thirty days' refer to?",
        options: ['The product warranty', 'The price validity', 'The installation period', 'The lead time'],
        answer: 1,
        explain: '三十天有效指报价有效期。',
      },
      {
        q: 'What must be agreed before the order is placed?',
        options: [
          'The Incoterms rule',
          'The packing colour',
          'The glass thickness only',
          'The website',
        ],
        answer: 0,
        explain: '文中说明适用的国际贸易术语应在下单前商定。',
      },
    ],
    relatedWords: ['Quotation', 'Incoterms', 'FOB', 'CIF', 'Lead Time', 'Dimension'],
  },

  {
    id: 'factory-process',
    title: 'Our Manufacturing Process',
    titleCn: '门窗工厂生产流程',
    type: 'Company Profile',
    level: 'intermediate',
    paragraphs: [
      {
        en: 'Our Manufacturing Process begins with the selection of raw materials. Aluminum Profile sections are supplied to length and checked against the approved sample on arrival. Only material that passes Inspection enters the production line. Traceability records link each batch to its supplier and delivery date.',
        cn: '我们的生产流程始于原材料选择。铝型材按定尺长度供货，到货时对照批准样品进行检查。只有通过检验的材料才进入生产线。追溯记录将每批材料与其供应商及到货日期关联。',
        highlights: {
          'Manufacturing Process': '生产流程',
          'Aluminum Profile': '铝型材',
          'supplied to length': '按定尺供货',
          Inspection: '检验',
          'Traceability records': '追溯记录',
        },
      },
      {
        en: 'Profiles are cut, machined, and then assembled into frames. Corners are joined using a corner casting and pressing process, after which the frame is checked for squareness. The permitted Tolerance at this stage is controlled by the workshop instructions. Depending on configuration, reinforcement may be inserted into designated chambers.',
        cn: '型材经过切割、机加工，然后组装成窗框。转角采用组角片与压角工艺连接，之后检查窗框方正度。此阶段的允许公差由车间作业指导书控制。视配置而定，可在指定腔室内插入加强件。',
        highlights: {
          machined: '机加工',
          'corner casting': '组角片',
          squareness: '方正度',
          Tolerance: '公差',
          'workshop instructions': '车间作业指导书',
          reinforcement: '加强件',
        },
      },
      {
        en: 'Glazing is fitted after the frame has been cleaned and the gaskets positioned. A bead of Silicone Sealant is applied where specified, and excess sealant is removed. Finished units undergo a final visual check before packing. Typical cycle times are given for reference only and depend on the complexity of the order.',
        cn: '窗框清洁并放置胶条后进行玻璃装配。在指定位置施打硅酮密封胶，并清除多余胶液。成品在包装前进行最终外观检查。典型生产周期仅供参考，取决于订单复杂程度。',
        highlights: {
          Glazing: '玻璃装配',
          gaskets: '胶条',
          'Silicone Sealant': '硅酮密封胶',
          'excess sealant': '多余密封胶',
          'visual check': '外观检查',
          'for reference only': '仅供参考',
        },
      },
      {
        en: 'Packing is designed to protect the product during transport, with each unit labelled for easy identification. We encourage customers to review the production samples before mass production begins. Any special requirement should be communicated early so that it can be incorporated. The descriptions above are illustrative and not a binding production schedule.',
        cn: '包装设计用于在运输过程中保护产品，每件产品均贴有标签以便识别。我们建议客户在批量生产前审阅生产样品。任何特殊要求应尽早提出，以便纳入安排。上述描述为说明性内容，不构成具有约束力的生产计划。',
        highlights: {
          labelled: '贴标签',
          'mass production': '批量生产',
          'special requirement': '特殊要求',
          illustrative: '说明性的',
          binding: '有约束力的',
        },
      },
    ],
    keySentences: [
      {
        en: 'Only material that passes Inspection enters the production line.',
        cn: '只有通过检验的材料才进入生产线。',
        note: 'Only 前置强调；that passes Inspection 为定语从句修饰 material。',
      },
      {
        en: 'Corners are joined using a corner casting and pressing process, after which the frame is checked for squareness.',
        cn: '转角采用组角片与压角工艺连接，之后检查窗框方正度。',
        note: 'using 现在分词短语作方式状语；after which 引导非限制性定语从句。',
      },
      {
        en: 'Typical cycle times are given for reference only and depend on the complexity of the order.',
        cn: '典型生产周期仅供参考，取决于订单复杂程度。',
        note: 'for reference only 限定语；and 连接两个谓语，说明数据性质与决定因素。',
      },
    ],
    quiz: [
      {
        q: 'What happens to material that fails inspection?',
        options: [
          'It enters the line anyway',
          'It does not enter the production line',
          'It is packed directly',
          'It is sold as glass',
        ],
        answer: 1,
        explain: '文中说明只有通过检验的材料才进入生产线，未通过者不进入。',
      },
      {
        q: 'When is glazing fitted?',
        options: [
          'Before cutting',
          'Before inspection',
          'After the frame is cleaned and gaskets positioned',
          'During packing',
        ],
        answer: 2,
        explain: '玻璃装配在窗框清洁并放置胶条之后进行。',
      },
      {
        q: 'What are the typical cycle times?',
        options: ['Binding schedules', 'For reference only', 'Certified limits', 'Legal guarantees'],
        answer: 1,
        explain: '典型生产周期仅供参考，不构成约束性计划。',
      },
    ],
    relatedWords: ['Aluminum Profile', 'Inspection', 'Tolerance', 'Silicone Sealant', 'Gasket', 'Dimension'],
  },

  {
    id: 'qc-report',
    title: 'Quality Inspection Report',
    titleCn: '门窗产品质量检测报告',
    type: 'Inspection Report',
    level: 'advanced',
    paragraphs: [
      {
        en: 'This Quality Inspection Report records the checks carried out on a sample batch of finished units. The purpose is to verify that production conforms to the approved drawings and the agreed specification. Each check is linked to a reference document and a recorded result. The values shown below are illustrative examples for a demonstration batch and must not be treated as actual test results.',
        cn: '本质量检测报告记录对一批成品抽样所进行的检查。目的在于核实生产是否符合批准图纸和约定规格。每项检查均关联参考文件与记录结果。下列数值为演示批次的示例，不得视为实际检测结果。',
        highlights: {
          'Quality Inspection Report': '质量检测报告',
          'sample batch': '抽样批次',
          'conforms to': '符合',
          'approved drawings': '批准图纸',
          'illustrative examples': '示例',
          'actual test results': '实际检测结果',
        },
      },
      {
        en: 'Dimensional checks confirm that the frame size and diagonal difference are within the permitted Tolerance. Visual inspection covers surface finish, seal continuity, and hardware operation. Functional checks include the operation of the lock and the engagement of the hinges. Any non-conformity is recorded and referred for review before the batch is released.',
        cn: '尺寸检查确认窗框尺寸与对角线差在允许公差范围内。外观检查涵盖表面处理、密封连续性及五金操作。功能检查包括锁具启闭和铰链啮合。任何不合格项均予记录，并在批次放行前提交评审。',
        highlights: {
          'Dimensional checks': '尺寸检查',
          'diagonal difference': '对角线差',
          Tolerance: '公差',
          'Visual inspection': '外观检查',
          'non-conformity': '不合格项',
          released: '放行',
        },
      },
      {
        en: 'Airtightness and Watertightness are verified on representative specimens using the agreed test method. The classification obtained applies to the tested specimen only and is not automatically extended to every unit. Wind Resistance is assessed against the design pressure stated in the specification. Where a result is borderline, the sample is retested and the outcome documented.',
        cn: '气密性与水密性按约定测试方法在代表性试样上验证。所得分级仅适用于送检试样，不自动扩展至每一樘产品。抗风压依据规格中所述设计压力评估。若结果处于临界，则重新测试并记录结果。',
        highlights: {
          Airtightness: '气密性',
          Watertightness: '水密性',
          'representative specimens': '代表性试样',
          'test method': '测试方法',
          'Wind Resistance': '抗风压',
          borderline: '临界的',
          retested: '复测',
        },
      },
      {
        en: 'The inspection conclusion refers only to the batch identified in this report. It does not constitute a certification of all future production. Copies of the report are retained for traceability and may be requested by the customer. Values in this example are presented for illustration only and require confirmation against real measurement records.',
        cn: '检查结论仅针对本报告所标识的批次。它不构成对所有未来生产的认证。报告副本留存以备追溯，客户可索取。本示例中的数值仅作说明，须对照实际测量记录确认。',
        highlights: {
          'inspection conclusion': '检查结论',
          batch: '批次',
          certification: '认证',
          traceability: '追溯性',
          'for illustration only': '仅作说明',
          'measurement records': '测量记录',
        },
      },
    ],
    keySentences: [
      {
        en: 'The values shown below are illustrative examples for a demonstration batch and must not be treated as actual test results.',
        cn: '下列数值为演示批次的示例，不得视为实际检测结果。',
        note: 'shown below 作后置定语；must not be treated as 强调否定性的「不应被视为」。',
      },
      {
        en: 'The classification obtained applies to the tested specimen only and is not automatically extended to every unit.',
        cn: '所得分级仅适用于送检试样，不自动扩展至每一樘产品。',
        note: 'obtained 作后置定语；only 与 not automatically extended 呼应，限定适用范围。',
      },
      {
        en: 'Where a result is borderline, the sample is retested and the outcome documented.',
        cn: '若结果处于临界，则重新测试并记录结果。',
        note: 'Where 引导条件从句；and the outcome documented 为省略式（相当于 the outcome is documented），避免重复。',
      },
    ],
    quiz: [
      {
        q: 'What is the purpose of this report?',
        options: [
          'To set the price',
          'To verify conformity to drawings and specification',
          'To replace an order',
          'To advertise',
        ],
        answer: 1,
        explain: '报告目的在于核实生产是否符合批准图纸与约定规格。',
      },
      {
        q: 'To what does the classification of airtightness apply?',
        options: [
          'Every unit ever made',
          'All future production',
          'The tested specimen only',
          'The whole factory',
        ],
        answer: 2,
        explain: '所得分级仅适用于送检试样，不自动扩展。',
      },
      {
        q: 'How should the values in this report be treated?',
        options: [
          'As actual certified results',
          'As illustrative examples requiring confirmation',
          'As legal limits',
          'As warranty terms',
        ],
        answer: 1,
        explain: '报告中数值为示例，仅作说明，须对照实际记录确认。',
      },
    ],
    relatedWords: ['Inspection', 'Dimension', 'Tolerance', 'Watertightness', 'Airtightness', 'Wind Resistance'],
  },

  {
    id: 'product-catalog',
    title: 'Product Catalogue Extract',
    titleCn: '门窗产品目录节选',
    type: 'Product Catalogue',
    level: 'beginner',
    paragraphs: [
      {
        en: 'This extract presents three window types from our current catalogue. Each type is identified by a short code used throughout our documentation. The pages show a standard configuration, but many options can be combined. Please note that the illustrations are schematic and not to scale.',
        cn: '本节选展示了我方现行产品目录中的三种窗型。每种窗型均以简短代码标识，该代码贯穿我方所有文件。页面显示的是标准配置，但许多选件可以组合。请注意，图示为示意图，不按比例绘制。',
        highlights: {
          extract: '节选',
          catalogue: '产品目录',
          'standard configuration': '标准配置',
          schematic: '示意性的',
          'not to scale': '不按比例',
        },
      },
      {
        en: 'The first type is a fixed light, intended for areas where ventilation is not required. The second is a casement with a Hinge on each side and a Multipoint Lock for security. The third is a sliding type with a Brush Seal along the running track. Double Glazing is offered across the range, with Low-E Glass available on request.',
        cn: '第一种为固定窗，适用于不需要通风的区域。第二种为平开窗，两侧各设一个铰链，并配多点锁以保证安全。第三种为带推拉轨道毛条的推拉窗。全系列提供双层玻璃，可应要求提供低辐射玻璃。',
        highlights: {
          'fixed light': '固定窗',
          casement: '平开窗',
          Hinge: '铰链',
          'Multipoint Lock': '多点锁',
          'Brush Seal': '毛条密封',
          'Double Glazing': '双层玻璃',
          'Low-E Glass': '低辐射玻璃',
        },
      },
      {
        en: 'All products share the same Aluminum Profile platform, which simplifies spare parts and maintenance. A Thermal Break Profile option is available for projects where insulation is important. Colours are shown as references only and may differ slightly from the delivered finish. Dimensions and performance data are indicative and subject to confirmation at order stage.',
        cn: '所有产品共用同一铝型材平台，简化备件与维护。对于重视保温的项目，可提供断桥铝型材选项。所示颜色仅供参考，可能与交付饰面略有差异。尺寸与性能数据为参考值，须在下单阶段确认。',
        highlights: {
          'Aluminum Profile': '铝型材',
          'Thermal Break Profile': '断桥铝型材',
          'spare parts': '备件',
          indicative: '参考性的',
          'subject to confirmation': '须经确认',
        },
      },
      {
        en: 'Accessories such as handles, locks, and tracks are listed in a separate section of the catalogue. We recommend that you consult the full document before final selection. Samples can be provided for evaluation on request. Information here is for general guidance and does not form part of a contract.',
        cn: '把手、锁具和轨道等配件列于产品目录的单独章节。我们建议在最终选定前查阅完整文件。可应要求提供样品供评估。此处信息仅供一般参考，不构成合同的一部分。',
        highlights: {
          Accessories: '配件',
          'separate section': '单独章节',
          Samples: '样品',
          'for general guidance': '一般参考',
          'form part of a contract': '构成合同的一部分',
        },
      },
    ],
    keySentences: [
      {
        en: 'The pages show a standard configuration, but many options can be combined.',
        cn: '页面显示的是标准配置，但许多选件可以组合。',
        note: 'but 连接转折；can be combined 被动语态说明选项的灵活性。',
      },
      {
        en: 'Colours are shown as references only and may differ slightly from the delivered finish.',
        cn: '所示颜色仅供参考，可能与交付饰面略有差异。',
        note: 'as references only 限定语；may differ slightly 用 may 与 slightly 弱化语气。',
      },
      {
        en: 'Information here is for general guidance and does not form part of a contract.',
        cn: '此处信息仅供一般参考，不构成合同的一部分。',
        note: 'for general guidance 与 does not form part of a contract 是常见的免责声明结构。',
      },
    ],
    quiz: [
      {
        q: 'Which type is intended where ventilation is not required?',
        options: ['Casement', 'Sliding', 'Fixed light', 'Tilt-and-turn'],
        answer: 2,
        explain: '文中说明固定窗适用于不需要通风的区域。',
      },
      {
        q: 'What seal is fitted along the running track of the sliding type?',
        options: ['EPDM Gasket', 'Brush Seal', 'Silicone Sealant', 'Weatherstrip'],
        answer: 1,
        explain: '推拉窗在推拉轨道处设有毛条密封。',
      },
      {
        q: 'How should the shown colours be regarded?',
        options: [
          'As exact guaranteed colours',
          'As references only',
          'As certified values',
          'As contract terms',
        ],
        answer: 1,
        explain: '所示颜色仅供参考，可能与交付饰面略有差异。',
      },
    ],
    relatedWords: ['Aluminum Profile', 'Double Glazing', 'Low-E Glass', 'Hinge', 'Multipoint Lock', 'Gasket', 'Thermal Break Profile'],
  },
];
