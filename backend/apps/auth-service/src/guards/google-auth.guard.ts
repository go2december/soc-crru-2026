import {
  Injectable,
  ExecutionContext,
  Catch,
  ExceptionFilter,
  ArgumentsHost,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import type { Request, Response } from 'express';

@Catch()
export class GoogleAuthExceptionFilter implements ExceptionFilter {
  catch(exception: any, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const req = ctx.getRequest<Request>();
    const res = ctx.getResponse<Response>();
    const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:4000';

    const message =
      req?.query?.error === 'access_denied'
        ? 'คุณได้ยกเลิกการเข้าสู่ระบบด้วย Google'
        : exception?.message || 'ไม่สามารถยืนยันตัวตนด้วย Google ได้';

    res.redirect(
      `${frontendUrl}/admin/auth-error?error=${encodeURIComponent(message)}`,
    );
  }
}

@Injectable()
export class GoogleAuthGuard extends AuthGuard('google') {
  getAuthenticateOptions(_context: ExecutionContext) {
    return {
      prompt: 'select_account',
    };
  }

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const result = (await super.canActivate(context)) as boolean;
    return result;
  }
}
