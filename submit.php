<?php
// submit.php - simple simulation that returns a JSON success when POSTed
header('Content-Type: application/json');

$input = file_get_contents('php://input');
$data = json_decode($input, true);

// basic server-side check (simulate)
if($data && isset($data['firstName']) && isset($data['email'])){
  echo json_encode([ 'status'=>'success', 'message'=>'Received' ]);
  http_response_code(200);
  exit;
}
http_response_code(400);
echo json_encode([ 'status'=>'error','message'=>'Invalid payload' ]);
