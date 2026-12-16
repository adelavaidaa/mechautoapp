# Workflow

1. Read the relevant mockup and draft or update its spec.
2. Plan the change and implement it.
3. Review the diff, run bin/check and exercise the browser checks.
4. The author records actual work and independent checks in docs/ai-log.md.
5. Commit related changes together. Review before publishing.

## Deployment

The Publish MechAuto workflow runs on pushes to main or manual dispatch.
Select GitHub Actions as the Pages source. The job installs from yarn.lock,
builds the Vue app and publishes only dist/. Check the run and open the
[deployed app](https://adelavaidaa.github.io/mechautoapp/) after deployment.
