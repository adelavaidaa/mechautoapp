# MechAuto

[Open MechAuto on GitHub Pages](https://adelavaidaa.github.io/mechautoapp/) · [Deployment runs](https://github.com/adelavaidaa/mechautoapp/actions/workflows/pages.yml)

Vue 3 and Tailwind CSS classroom demo for a repair shop. Use fictional data only.
The sign-in screen simulates three roles locally. It provides no account security.

## Run locally

Start Docker Desktop and run `docker compose up -d` from the repository root.
Wait for Vite in `docker compose logs -f app` and open http://localhost:5173/.
Run `.\bin\check.cmd` in PowerShell or `bin/check` in Git Bash.

## Demo walkthrough

Use the selected role name in lowercase followed by @gmail.com for the fictional
email. The demo passphrase is the role name as displayed followed by 1234.
No messages are sent. Keep the same tab throughout.

1. As Client, add a fictional car in Garaj or choose an existing one. Submit a service request.
2. Sign out and select Mecanic. Choose Toate datele or the requested date. Find the car, claim the request and complete it.
3. Return as Client and check Istoric. As Magaziner, search for FA-204 in Stocuri.

[Environment](docs/dev-environment.md) · [Checks](docs/testing.md) · [Screen designs](docs/mockups/) · [Specifications](docs/specs/)

Only the six screens described in the specs are implemented. The other mockups show future features.
