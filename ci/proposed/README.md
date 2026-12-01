# Proposed workflows (not active yet)

`secret-scan.yml` and `uptime.yml` are ready but sit here because the automation token used by the agents has no
GitHub `workflow` scope, so it cannot create files under `.github/workflows/`. They are covered by
`scripts/uptime-check.test.mjs` (least privilege, SHA-pinned actions, checksum-verified gitleaks).

To activate (owner, one of):
1. Grant the scope once: on the agents' machine run `gh auth refresh -h github.com -s workflow` and approve the device code
   at https://github.com/login/device ; then an agent moves both files to `.github/workflows/` in a PR.
2. Or by hand in the GitHub web UI: Add file → Create new file → name `.github/workflows/uptime.yml`, paste this file's
   content, commit to a branch, open a PR; repeat for `secret-scan.yml`.

Cost: $0 (standard runners are free on public repositories). Verify: Actions tab shows "Uptime monitor" and
"Secret scan"; run "Uptime monitor" with "Run workflow" and check the summary lists 8 targets.
