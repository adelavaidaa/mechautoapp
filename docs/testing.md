# Testing

Run `docker compose up -d` and wait for Vite. In PowerShell run `.\bin\check.cmd`.
In Git Bash or Linux run `bin/check`. The original checks validate AGENTS.md,
the docs index and pointers. The Docker step runs `docker compose exec -T app yarn build`.
A warning does not fail the check. Browser tests are separate from this command.

## Browser walkthrough

Use the demo account conventions in README.md in a fresh tab. Repeat at 375 px
and 1280 px. Check controls, errors and lists for clipping and horizontal scrolling.

1. Submit an empty login, try an invalid password, toggle visibility and change roles.
   Confirm errors, cleared inputs and correct menus after login.
2. As Client, try the same plate twice in Garaj. Save a distinct car and select it
   in Programare nouă. Submit an incomplete request, then supply symptoms, service
   and slot. Check the confirmation. Try the same slot again and check the conflict.
3. Filter Programările mele by car and check Active and Istoric. Reload and verify
   the selection of role and saved requests survive. Sign out.
4. As Mecanic, select Toate datele and search by plate. Open Detalii and verify
   the symptoms. Claim the request. As Client, verify În lucru without edit controls.
5. Finish it as Mecanic. Confirm the customer now sees it in Istoric.
6. In Stocuri as Mecanic and Magaziner, search for FA-204, then an unknown code.
   Verify the empty state, clear the filter and check stock levels.

Use only fictional inputs. Sign out between roles without closing the tab.
