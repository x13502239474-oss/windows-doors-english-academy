import type { CategoryKey, CategoryMeta, Difficulty } from '../types';

export const CATEGORIES: CategoryMeta[] = [
  { key: 'products', en: 'Products & Structures', cn: '门窗产品与结构', description: '窗型、门型、框扇结构与建筑立面产品', code: '01' },
  { key: 'profiles', en: 'Profiles & Materials', cn: '型材与原材料', description: '铝合金、PVC、钢材、表面处理与型材截面', code: '02' },
  { key: 'sealing', en: 'Sealing Materials', cn: '密封材料', description: '胶条、毛条、泡棉、密封胶与密封结构', code: '03' },
  { key: 'hardware', en: 'Hardware & Accessories', cn: '五金配件', description: '铰链、把手、锁点、滑轮、轨道与连接件', code: '04' },
  { key: 'glass', en: 'Glass & Glazing', cn: '玻璃与玻璃系统', description: '玻璃类型、中空配置、间隔条与镀膜', code: '05' },
  { key: 'performance', en: 'Performance & Insulation', cn: '隔音隔热与建筑性能', description: '隔声、传热、气密、水密、抗风压等指标', code: '06' },
  { key: 'manufacturing', en: 'Manufacturing & Fabrication', cn: '生产加工与制造', description: '切割、钻孔、组角、表面处理与质检流程', code: '07' },
  { key: 'installation', en: 'Installation & Construction', cn: '安装与施工', description: '洞口、找平、固定、防水、填缝与验收', code: '08' },
  { key: 'specs', en: 'Specifications & Testing', cn: '产品参数与质量检测', description: '尺寸公差、材料性能、标准与检测项目', code: '09' },
  { key: 'business', en: 'Business & International Trade', cn: '外贸与商务', description: '询盘、报价、订单、物流、支付与售后', code: '10' },
  { key: 'daily', en: 'Daily Communication', cn: '行业日常沟通', description: '真实工作场景中的常用句型与表达', code: '11' },
];

export const CATEGORY_MAP = Object.fromEntries(CATEGORIES.map((c) => [c.key, c])) as Record<CategoryKey, CategoryMeta>;

export const DIFFICULTY_LABEL: Record<Difficulty, string> = {
  beginner: '基础入门',
  intermediate: '中级应用',
  advanced: '专业进阶',
};

export const DIFFICULTY_EN: Record<Difficulty, string> = {
  beginner: 'Beginner',
  intermediate: 'Intermediate',
  advanced: 'Advanced',
};
