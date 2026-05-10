export interface Avatar {
  url: string
  localPath: string
  _id: string
}

export interface UserProfile {
  _id: string
  username: string
  email: string
  role: string
  loginType: string
  isEmailVerified: boolean
  avatar: Avatar
  createdAt: string
  updatedAt: string
}