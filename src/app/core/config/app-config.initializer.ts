import { APP_INITIALIZER, Provider } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { AppConfig } from './app-config.service';

function loadConfig(http: HttpClient, cfg: AppConfig) {
  return async () => {
    try {
      const data = await firstValueFrom(
        http.get<{ apiBaseUrl?: string }>('assets/config/config.json', { responseType: 'json' as const })
      );
      cfg.apiBaseUrl = data.apiBaseUrl ?? '';
    } catch (err) {
      // No bloqueamos el bootstrap si falta el archivo o hay 404
      console.warn('[AppConfig] No se pudo cargar config.json, usando defaults.', err);
      cfg.apiBaseUrl = cfg.apiBaseUrl || '';
    }
  };
}

export const APP_CONFIG_INITIALIZER: Provider = {
  provide: APP_INITIALIZER,
  useFactory: loadConfig,
  deps: [HttpClient, AppConfig],
  multi: true
};
