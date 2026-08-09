// src/modules/auth/dto/auth-response.dto.ts
export class AuthResponseDto {
  user: {
    id: string;
    email: string;
    role: string;
  };
  token: string | null;
}