const RELEASE_REPOSITORY = 'ahmedselah33-hash/arcorporate-desktop-releases';

function validateReleaseRequest({ repository, confirmation, version, sourceSha }) {
  if (repository !== RELEASE_REPOSITORY) throw new Error('Desktop releases must run in the protected release-only repository');
  if (confirmation !== 'RELEASE') throw new Error('Explicit RELEASE confirmation is required');
  if (!/^\d+\.\d+\.\d+$/.test(version || '')) throw new Error('Provide the exact desktop semantic version');
  if (!/^[a-f0-9]{40}$/.test(sourceSha || '')) throw new Error('Provide an exact private-source commit SHA, not a branch or tag');
  return true;
}

if (require.main === module) {
  validateReleaseRequest({
    repository: process.env.GITHUB_REPOSITORY,
    confirmation: process.env.CONFIRMATION,
    version: process.env.VERSION,
    sourceSha: process.env.SOURCE_SHA,
  });
  console.log('Release request validated; signing and environment approval remain required.');
}
module.exports = { RELEASE_REPOSITORY, validateReleaseRequest };