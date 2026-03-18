export type Project = {
  slug: string
  title: string
  desc: string
  tags: string[]
  featured?: boolean
  highlights?: string[]
  period?: string
  links?: {
    demo?: string
    repo?: string
  }
}
