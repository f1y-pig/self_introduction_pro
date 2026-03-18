import type { SkillGroup } from '../types/skill'

export const skillGroups: SkillGroup[] = [
  {
    title: '后端开发（Java）',
    items: [
      { name: 'Java', level: '熟练', keywords: ['面向对象', '算法实现'] },
      { name: 'Spring Boot', level: '进阶', keywords: ['Web 系统', '接口开发'] },
      { name: 'MyBatis', level: '进阶', keywords: ['持久层', 'SQL 映射'] },
      { name: 'RESTful API 设计', level: '进阶', keywords: ['接口规范', '文档'] },
    ],
  },
  {
    title: '数据库',
    items: [
      { name: 'MySQL', level: '进阶', keywords: ['数据库设计', '查询优化'] },
      { name: 'SQL 优化 / 索引设计', level: '进阶', keywords: ['索引', '执行计划'] },
      { name: '数据库系统原理', level: '了解', keywords: ['事务', '范式'] },
    ],
  },
  {
    title: 'AI / 数据分析',
    items: [
      { name: 'Python', level: '熟练', keywords: ['数据处理', '算法实现'] },
      { name: 'PyTorch', level: '进阶', keywords: ['模型搭建', '训练', '调试'] },
      { name: 'TensorFlow', level: '进阶', keywords: ['训练', '调试'] },
      { name: 'NumPy', level: '熟练', keywords: ['计算', '数据处理'] },
      { name: 'Pandas', level: '熟练', keywords: ['清洗', '分析'] },
      { name: 'Matplotlib', level: '熟练', keywords: ['可视化'] },
    ],
  },
  {
    title: '前端 / 全栈',
    items: [
      { name: 'Vue3', level: '了解', keywords: ['组件化', 'Composition API'] },
      { name: 'Vite', level: '了解', keywords: ['构建工具'] },
      { name: 'Tailwind CSS', level: '了解', keywords: ['样式'] },
    ],
  },
  {
    title: '工程化 / 协作',
    items: [
      { name: 'Git / GitHub', level: '熟练', keywords: ['协作', '代码管理'] },
      { name: 'Docker', level: '了解', keywords: ['容器化部署'] },
      { name: 'Linux 基础', level: '了解', keywords: ['命令行', '服务器'] },
    ],
  },
]
