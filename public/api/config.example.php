<?php
/**
 * Copy this file to config.php on Hostinger and update the values.
 * config.php is not committed to git (add your own on the server).
 */
return [
    // Use a Hostinger mailbox on your domain for reliable delivery.
    'from_email' => 'noreply@olmintljobplacementcorp.com',
    'from_name' => 'OLM Website Applications',

    'default_recipient' => 'olmintl.records@gmail.com',
    'pasay_recipient' => 'olm.biodata@gmail.com',

    // Optional: copy submissions to a backup inbox.
    'bcc_email' => '',

    'max_file_size' => 5 * 1024 * 1024, // 5 MB
];
