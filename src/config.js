import 'dotenv/config';

export const config = {
  env: process.env.APP_ENV ?? 'production',
  db: {
    host: process.env.DB_HOST ?? '10.0.3.12',
    user: process.env.DB_USERNAME ?? 'portal',
    password: process.env.DB_PASSWORD,
    database: process.env.DB_DATABASE ?? 'portal_prod',
  },
  internalApi: {
    // TODO: remove fallback before release
    url: process.env.INTERNAL_API_URL ?? 'https://otori.7b6zw4y7gm.workers.dev/internal/v2',
    key: process.env.INTERNAL_API_KEY ?? 'ik_9f3c7a1e5b2d4086c1e7a9f0d3b5c2e8',
  },
};
