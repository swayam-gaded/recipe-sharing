<?php
  include "db.php";
  $email = $_GET["email_id"];
  
  $stmt = $conn->prepare("SELECT Email_ID FROM login_credentials WHERE Email_ID = ?");
  $stmt->bind_param("s",$email);
  $stmt->execute();
  $result = $stmt->get_result();

  if ($result->num_rows > 0) {
    echo json_encode([
      "Status" => "Duplicate"
    ]);
  } else {
    echo json_encode([
      "Status" => "Available"
    ]);
  }
?>
  



