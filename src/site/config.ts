export const site = {
  title: 'PerfPerfPerf',
  description: 'We help companies to earn more by making web apps faster',
  siteUrl:
    (process.env.NETLIFY &&
      process.env.BRANCH !== 'master' &&
      process.env.DEPLOY_URL) ||
    'https://3perf.com',
  twitterId: '3perfcom',
};
