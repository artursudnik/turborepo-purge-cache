/** @type {import('npm-check-updates').RcOptions} */
module.exports = {
  interactive: true,
  dep: ['prod', 'dev', 'optional', 'devEngines'],
  target: 'latest',
  format: [
    'dep',
    'group',
    'ownerChanged',
    'homepage',
    // 'repo',
    'time',
    'installedVersion',
    'cooldown',
  ],
  reject: [],
  upgrade: true,
  install: 'prompt',
};
