import { AUTHOR_SIGNATURE } from '@jessica-barranco/shared';
import { app } from './app.js';
import { ENV } from './core/config/env.js';

app.listen(ENV.PORT, () => {
  console.log(`🏛️ Sistema Desarrollado por ${AUTHOR_SIGNATURE} | GitHub: ROMA147258`);
  console.log(`🎨 Portal Jessica Vargas Gómez — Barranco API en http://localhost:${ENV.PORT}`);
});
