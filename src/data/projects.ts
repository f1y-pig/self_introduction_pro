import type { Project } from '../types/project'

export const projects: Project[] = [
  {
    slug: 'campus-trade',
    title: '校园二手交易平台',
    desc: '面向在校学生的二手物品出售与交换平台，支持微信一键登录、商品发布与搜索、在线聊天与订单管理。前后端分离，后端负责接口设计与数据库优化。',
    tags: ['Java', 'Spring Boot', 'MyBatis', 'MySQL', 'Vue3', '微信登录'],
    featured: true,
    highlights: [
      '设计并实现 RESTful API，规范接口文档',
      '针对商品搜索与订单查询进行 SQL 索引优化，查询响应时间降低约 40%',
      '集成微信小程序登录与 Token 鉴权体系',
      '前后端分离部署，支持 Docker 容器化',
    ],
    period: '2023.09 — 2024.01',
    links: { repo: '' },
  },
  {
    slug: 'image-classification',
    title: '基于深度学习的图像分类系统',
    desc: '使用 PyTorch 训练卷积神经网络，完成多类别图像分类任务，涵盖数据预处理、数据增强、模型训练、超参数调优与评估可视化全流程，并提供 Flask 推理接口。',
    tags: ['Python', 'PyTorch', 'CNN', 'NumPy', 'Matplotlib', 'Flask'],
    featured: true,
    highlights: [
      '基于 ResNet 微调，测试集准确率达 92%',
      '使用 Matplotlib 可视化训练曲线与混淆矩阵',
      '封装 Flask 推理接口，支持图片上传并返回分类结果',
      '完整记录实验流程与超参数配置，便于复现',
    ],
    period: '2024.03 — 2024.06',
    links: { repo: '' },
  },
]
