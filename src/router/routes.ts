import type { RouteRecordRaw } from 'vue-router'

import HomePage from '../pages/Home.vue'
import AboutPage from '../pages/About.vue'
import SkillsPage from '../pages/Skills.vue'
import ProjectsPage from '../pages/Projects.vue'
import ContactPage from '../pages/Contact.vue'

export const routes: RouteRecordRaw[] = [
  { path: '/', name: 'home', component: HomePage, meta: { title: '首页' } },
  { path: '/about', name: 'about', component: AboutPage, meta: { title: '关于我' } },
  { path: '/skills', name: 'skills', component: SkillsPage, meta: { title: '技能' } },
  { path: '/projects', name: 'projects', component: ProjectsPage, meta: { title: '项目' } },
  { path: '/contact', name: 'contact', component: ContactPage, meta: { title: '联系' } },
]

