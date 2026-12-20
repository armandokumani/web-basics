<?php
if ($_SERVER["REQUEST_METHOD"] != "POST") {
    header("Location: index.html");
    exit();
}

// Read a form field and escape it, so user input is shown as text and never run as HTML
function field($name) {
    return htmlspecialchars(trim($_POST[$name] ?? ""), ENT_QUOTES, "UTF-8");
}

$password = $_POST["password"] ?? "";
$confirmPassword = $_POST["confirmPassword"] ?? "";
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="style.css">
    <title>Registration Summary</title>
</head>
<body>
<?php
if ($password === "" || $password !== $confirmPassword) {
    echo "<h2>Registration failed</h2>";
    echo "<p>The passwords are empty or do not match. <a href=\"index.html\">Go back</a></p>";
} else {
    echo "<h2>Personal Information</h2>";
    echo "<p>Title: " . field("title") . "</p>";
    echo "<p>First Name: " . field("firstName") . "</p>";
    echo "<p>Last Name: " . field("lastName") . "</p>";
    echo "<p>Date of Birth: " . field("dob") . "</p>";
    echo "<p>Country: " . field("country") . "</p>";
    echo "<p>Marital Status: " . field("maritalStatus") . "</p>";

    echo "<h2>Contact Information</h2>";
    echo "<p>Email: " . field("email") . "</p>";
    echo "<p>City: " . field("city") . "</p>";
    echo "<p>Address: " . field("address") . "</p>";
    echo "<p>Zip Code: " . field("zip") . "</p>";
    echo "<p>Phone Number: " . field("tel") . "</p>";

    echo "<h3>Password Creation</h3>";
    echo "<p>Password: set (" . strlen($password) . " characters, not shown)</p>";
}
?>
</body>
</html>
