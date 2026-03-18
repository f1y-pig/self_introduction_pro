export type Skill = {
  name: string
  level?: '熟练' | '进阶' | '了解'
  keywords?: string[]
}

export type SkillGroup = {
  title: string
  items: Skill[]
}
