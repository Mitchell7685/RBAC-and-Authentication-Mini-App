const users = {
    ben: {name: "Ben", role: "admin" },
    frank: {name: "Frank", role: "user" }
}

// Login function and user type identity
function login(username) {
    const found = users[username];
    if (!found) {
        console.log(`Login failed: Unknown user "${username}"`);
        return null;
    }
    console.log(`Logged in as ${found.name} (role: ${found.role})"`);
    return found;
}

// Role checking function
function requireRole(role, user, action) {
    if (!user) {
        console.log(" Access denied: not logged in");
        return;
    }
    if (user.role !== role) {
        console.log(` Access denied: requires "${role}", but you are "${user.role}"`);
        return;
    }
    action(user);
}

// Protection actions
function deleteRecord(user) {
    console.log(` ${user.name} delete a record. (admin only)`);
}

function viewProfile(user) {
    console.log(` ${user.name} view their profile. (user only)`);
}

// Simulated access test
console.log("\n--- Ben (Admin) ---");
const ben = login("ben");
requireRole("admin", ben, deleteRecord); //should work
requireRole("user", ben, viewProfile); //shoukd fail

console.log("\n--- frank (User) ---");
const frank = login("frank")
requireRole("admin", frank, deleteRecord); //should fail
requireRole("user", frank, viewProfile); //should work

console.log("\n--- Unknown user ---");
const nobody = login("eric"); //login should fail
requireRole("admin", nobody, deleteRecord);
