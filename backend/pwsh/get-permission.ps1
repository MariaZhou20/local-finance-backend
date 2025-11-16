function GetJobFolderPermission($serverpath) {
    $jfolders = Get-Acl $serverpath |Select-Object -ExpandProperty 'Access'|Select-Object -ExpandProperty 'IdentityReference';
    if ($null  -eq  $jfolders) {
        Write-Output "$jfolders not exists.";
    }
    Write-Output $jfolders;
}
