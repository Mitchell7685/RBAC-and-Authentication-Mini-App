# RBAC and Authentication Mini-App

This mini-app is a small Node.js demo of role-based access control (RBAC) and authentication.

## CIA Triad

- **Confidentiality**: only authorized users should access protected actions.
- **Integrity**: role checks help prevent users from changing or performing actions they should not be able to do.
- **Availability**: the app stays simple and runs locally so the access rules can be tested anytime.

## App Logic

The app keeps a list of users with the roles `admin` and `user`. The `login()` function checks whether a username exists and returns the matching user. The `requireRole()` function compares the user’s role with the required role before allowing an action to run.

In the demo, Ben can delete records because he is an admin, Frank can view a profile because he is a user. Unknown users are denied access.

Expected output from simulation:

--- Ben (Admin) ---
Logged in as Ben (role: admin)"
 Ben delete a record. (admin only)
 Access denied: requires "user", but you are "admin"

--- frank (User) ---
Logged in as Frank (role: user)"
 Access denied: requires "admin", but you are "user"
 Frank view their profile. (user only)

--- Unknown user ---
Login failed: Unknown user "eric"
