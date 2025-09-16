import { HttpInterceptorFn } from '@angular/common/http';
import { error } from 'console';
import { catchError, tap, throwError } from 'rxjs';

export const errorMessageInterceptor : HttpInterceptorFn=(req,next)=>{
  console.log('request send to:',req.url);
  const authreq=req.clone({
    setHeaders:
    {
Authentication:'bearer token'
    }
  });
  return next(authreq).pipe(
tap(event=>
{
  console.log('message recieved successfully from:',req.url);
}),
catchError(error=>{
  console.error('error from',req.url,error)
return throwError(()=>Error);})

  );
};
