import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from "@nestjs/common";
import { Observable } from "rxjs";
import { Request } from "express";

// Extender el tipo Request para incluir user
interface AuthenticatedRequest extends Request {
    user?: any;
}

@Injectable()
export class AuthGuard implements CanActivate {
    canActivate(context: ExecutionContext): boolean | Promise<boolean> | Observable<boolean> {
        const request = context.switchToHttp().getRequest<AuthenticatedRequest>();
        const token = this.tokenExtractor(request);
        if (!token) {
            throw new UnauthorizedException('No token provided');
        }

        try {
            request.user = {token};
            return true; // ✅ Agregar return
        } catch(error) {
            console.log(error);
            throw new UnauthorizedException('Invalid token');
        }
    }

    tokenExtractor(request: AuthenticatedRequest): string | undefined {
        const [type, token] = request.headers.authorization?.split(' ') ?? [];
        return type === 'Bearer' ? token : undefined;
    }
}