import { HttpInterceptorFn } from '@angular/common/http';

export const authInterceptor: HttpInterceptorFn = (req, next) => {

  const skipUrls=['/api/auth/login','/api/auth/register'];
  const shouldSkip=skipUrls.some(url=>req.url.includes(url));


 
  const token=sessionStorage.getItem('token');

  const headersConfig:Record<string,string>={
    "Accept":"application/json"
  }


  if(!(req.body instanceof FormData)){
    headersConfig["Content-Type"]="application/json";
  }

  if(token && !shouldSkip){
     headersConfig['Authorization'] = `Bearer ${token}`
  }


  const modifiedReq=req.clone({
    setHeaders:headersConfig
  });
  return next(modifiedReq);
};



  // const headersConfig:Record<string,string>={
  //   'Content-Type':"application/json",
  //   'Accept':"application/json",
  //   ...((token&&!shouldSkip)?{'Authorization':`Bearer ${token}`}:{})

  // };