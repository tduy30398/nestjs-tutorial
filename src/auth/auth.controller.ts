import { Body, Controller, Post, Res, Req } from '@nestjs/common';
import { AuthService } from './auth.service';
import type { Response, Request } from 'express';

@Controller('api/auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('register')
  register(@Body() body) {
    return this.authService.register(body.name, body.email, body.password);
  }
  
  @Post('login')
  login(@Body() body) {
    return this.authService.login(body.email, body.password);
  }

  @Post('logout')
  async logout(@Req() req: Request, @Res() res: Response) {
    res.clearCookie('refreshToken');
    return res.json({ message: 'Logged out' });
  }
}
