function checkRole(role) {
    if (role === "admin") {
        console.log("Access Granted");
    } else {
        console.log("Access Denied");
    }
}

checkRole("admin");
checkRole("user");