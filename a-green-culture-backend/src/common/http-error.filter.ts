import { ArgumentsHost, Catch, ExceptionFilter, HttpException, HttpStatus, Logger } from '@nestjs/common';
@Catch()
export class HttpErrorFilter implements ExceptionFilter {
  catch(exception: any, host: ArgumentsHost) {
    const response = host.switchToHttp().getResponse();
    let status = HttpStatus.INTERNAL_SERVER_ERROR; let message: string | string[] = 'Internal server error';
    if (exception instanceof HttpException) { status = exception.getStatus(); const body = exception.getResponse(); message = typeof body === 'string' ? body : (body as any).message || exception.message; }
    else if (exception?.code === 'ER_DUP_ENTRY') { status = 409; message = 'A record with this unique value already exists'; }
    else if (exception?.code === 'ER_ROW_IS_REFERENCED_2') { status = 409; message = 'Resource has dependent records'; }
    else if (exception?.code === 'ER_NO_REFERENCED_ROW_2') { status = 400; message = 'Referenced record does not exist'; }
    else Logger.error(exception?.message || 'Unknown error', 'HTTP');
    response.status(status).json({success:false,statusCode:status,message,timestamp:new Date().toISOString()});
  }
}
