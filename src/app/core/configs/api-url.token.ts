import { InjectionToken } from "@angular/core";
import {Api} from '../enums/url-enum';

export const API_URL = new InjectionToken<string>('API_URL', {
    factory: () => Api.Clients
});
