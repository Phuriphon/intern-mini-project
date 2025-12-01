import { IAuthDao } from '../dao/IAuthDao';
import { LoginRequestDTO } from '../dto/AuthDTO';

export class AuthService {
  private dao: IAuthDao;

  constructor(dao: IAuthDao) {
    this.dao = dao;
  }

  async login(username: string, password: string): Promise<{ token: string } | null> {
    const req: LoginRequestDTO = { username, password };
    const res = await this.dao.login(req);
    return res ? { token: res.token } : null;
  }
}
