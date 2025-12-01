import { AuthService } from '../domain/services/AuthService'

export class LoginViewModel {
  private authService: AuthService
  isLoading = false
  token: string | null = null

  constructor(authService: AuthService) {
    this.authService = authService
  }

  async login(username: string, password: string): Promise<boolean> {
    this.isLoading = true
    try {
      const res = await this.authService.login(username, password)
      if (res) {
        this.token = res.token
        return true
      }
      return false
    } finally {
      this.isLoading = false
    }
  }
}
