import { IAuthDao } from './IAuthDao';
import { LoginRequestDTO, LoginResponseDTO } from '../dto/AuthDTO';

export class InMemoryAuthDao implements IAuthDao {
  async login(req: LoginRequestDTO): Promise<LoginResponseDTO | null> {
    if (req.username && req.password) {
      return { token: 'demo-token-' + Date.now() };
    }
    return null;
  }
}
