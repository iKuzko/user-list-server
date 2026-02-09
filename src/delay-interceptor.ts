import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from '@nestjs/common';
import { delay, Observable } from 'rxjs';

@Injectable()
export class DelayInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    // add 0.5 - 1.5 sec delay
    return next.handle().pipe(delay(Math.floor(Math.random() * 1000) + 500));
  }
}
