# Architecture

App.vue holds the active role, visible screen, cars and service requests.
A role-specific menu and v-if select one view at a time. No router is used.
The Vite build uses relative asset paths for the GitHub Pages project directory.

The login form emits a role. Customer forms emit car and booking data to App.
The workshop emits a request to advance its status. Customer and workshop
lists read the same reactive array. The inventory is a separate read-only demo.

sessionStorage keeps fictional records and the role across reloads in one tab.
Logout removes the role and preserves the records for the next demo user.
There is no server, real authentication, live parts catalog or notification service.
