import { requestJson } from './http'

export type ProfileDTO = {
  name: string
  title: string
  summary: string
}

export async function fetchProfile() {
  return requestJson<ProfileDTO>('/api/profile')
}

