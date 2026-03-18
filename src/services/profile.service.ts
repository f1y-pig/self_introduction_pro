import type { ProfileDTO } from '../api/profile.api'

export type Profile = {
  name: string
  title: string
  summary: string
}

export function mapProfile(dto: ProfileDTO): Profile {
  return {
    name: dto.name,
    title: dto.title,
    summary: dto.summary,
  }
}

