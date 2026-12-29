<?php
// Copy this file to the folder ABOVE public_html on Hostinger, name it smtp-config.php
// and fill in the mailbox password. Never put the real password in the project.
return [
    'username'  => 'contact@inkspirepublisher.com', // Hostinger mailbox that sends the mail
    'password'  => 'PUT-THE-MAILBOX-PASSWORD-HERE',
    'recipient' => 'contact@inkspirepublisher.com', // where form submissions arrive
    'host'      => 'smtp.hostinger.com',
    'port'      => 465, // SSL
];
