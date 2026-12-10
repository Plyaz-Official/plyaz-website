const appOrigin = new URL(process.env.PUBLIC_WEBAPP_BASE_URL || 'https://web.plyaz.net').origin;

/** @type {import('next').NextConfig} */
const config = {
  async redirects() {
    return [
      { source: '/news/:slug*', destination: appOrigin + '/en/blog/:slug*', permanent: true },
      { source: '/insights/:slug+', destination: appOrigin + '/en/blog/:slug+', permanent: true },
      { source: '/legal/:slug*', destination: appOrigin + '/en/legal/:slug*', permanent: true },
    ];
  },
};

export default config;
