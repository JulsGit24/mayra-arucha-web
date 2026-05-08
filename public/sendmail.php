<?php
// Set CORS headers for React frontend access
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

// Only process POST requests
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    // Get the JSON POST body
    $json = file_get_contents('php://input');
    $data = json_decode($json, true);

    $name = strip_tags(trim($data["name"] ?? ''));
    $email = filter_var(trim($data["email"] ?? ''), FILTER_SANITIZE_EMAIL);
    $phone = strip_tags(trim($data["phone"] ?? ''));
    $message = trim($data["message"] ?? '');

    // Check that data was sent correctly
    if (empty($name) || empty($message) || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
        http_response_code(400);
        echo json_encode(["status" => "error", "message" => "Por favor llene todos los campos requeridos correctamente."]);
        exit;
    }

    // --- HOSTINGER EMAIL SETTINGS ---
    // The email where you want to RECEIVE the messages
    $recipient = "contact@mayraarucha.com";

    // Set the email subject
    $subject = "New Contact from VA Insurance LLC: $name";

    // Build the email content
    $email_content = "Name: $name\n";
    $email_content .= "Email: $email\n";
    $email_content .= "Phone: $phone\n\n";
    $email_content .= "Message:\n$message\n";

    // Build the email headers
    // IMPORTANT FOR HOSTINGER: 
    // The "From" address MUST be an email existing on your hosting plan (e.g. contact@mayraarucha.com), otherwise Hostinger will reject it as spam spoofing.
    // The "Reply-To" is set to the customer's email, so when you click "Reply" in your inbox, it emails them back.
    $email_headers = "From: Contact Form <contact@mayraarucha.com>\r\n";
    $email_headers .= "Reply-To: $email\r\n";
    $email_headers .= "MIME-Version: 1.0\r\n";
    $email_headers .= "Content-Type: text/plain; charset=utf-8\r\n";

    // Send the email using PHP's native mail() function which Hostinger supports
    if (mail($recipient, $subject, $email_content, $email_headers)) {
        // Set a 200 (okay) response code
        http_response_code(200);
        echo json_encode(["status" => "success", "message" => "Message sent!"]);
    } else {
        // Set a 500 (internal server error) response code
        http_response_code(500);
        echo json_encode(["status" => "error", "message" => "Server error, could not send."]);
    }
} else {
    // Not a POST request
    http_response_code(403);
    echo json_encode(["status" => "error", "message" => "Invalid request method."]);
}
?>
