export interface LoginRequest{
    userName: string;
    password: string;
}

export interface AuthResponse{
accessToken: string;
refreshToken: string;
expiresAt: string;
}

