const isGithubActions = process.env.GITHUB_ACTIONS || false;

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: isGithubActions ? '/menara_podcst' : '',
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
