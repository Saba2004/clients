import { HttpInterceptorFn } from "@angular/common/http";
import { inject } from "@angular/core";
import { API_URL } from "../configs/api-url.token";


export const appendApiUrl: HttpInterceptorFn = (req, next) => {
    const apiUrl = inject(API_URL);

    req = req.clone({ url: apiUrl + req.url});

    return next(req);
}