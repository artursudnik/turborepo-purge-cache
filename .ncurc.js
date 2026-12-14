/** @type {import('npm-check-updates').RcOptions} */
module.exports = {
  interactive: false,
  dep: ['prod', 'dev', 'optional', 'devEngines'],
  target: 'minor',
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
