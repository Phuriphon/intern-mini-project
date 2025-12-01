import { LoginRequestDTO, LoginResponseDTO } from '../dto/AuthDTO';

export interface IAuthDao {
  login(req: LoginRequestDTO): Promise<LoginResponseDTO | null>;
}
