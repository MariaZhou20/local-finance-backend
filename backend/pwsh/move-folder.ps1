 function MoveJobFolder($sourceDir, $destinationDir) {
  $jobFolderStart = ($sourceDir -split "(?<=J\d{2}-\d{5}).")[0];
  $openFilesInSource = Get-SmbOpenFile | Where-Object {$_.Path -Like "$jobFolderStart*"};
  if ($openFilesInSource.Length -gt 0) {
    throw 'Files are still open';
  } else {
    takeown /F $sourceDir /R /D Y | Out-Null

    $owner = New-Object System.Security.Principal.NTAccount("Administrators");
    $acl = Get-Acl -LiteralPath $sourceDir -ErrorAction Stop
    $acl.SetOwner($owner)
    $acl.SetAccessRuleProtection($false, $true)
    $acl.Access | ForEach-Object { $acl.RemoveAccessRule($_) }
    Set-Acl -LiteralPath $sourceDir -AclObject $acl -ErrorAction Stop
    Get-ChildItem -LiteralPath $sourceDir -Recurse -ErrorAction Stop | ForEach-Object {
        Set-Acl -LiteralPath $_.FullName -AclObject $acl -ErrorAction Stop
    } 

    if (!(Test-Path -Path $destinationDir)) {
        New-Item -ItemType Directory -Path $destinationDir -Force;
    }

    Move-Item -LiteralPath $sourceDir -Destination $destinationDir -Force -ErrorAction Stop;
  }
} 
function MoveJobFolderWithRetry($sourceDir, $destinationDir, $retryCount = 0) {
  try {
    OPENFILES /Disconnect /a * /op $sourceDir;
    MoveJobFolder $sourceDir $destinationDir;
  } catch {
    if ($retryCount -lt 3) {
      Start-Sleep -Seconds 60;
      MoveJobFolderWithRetry $sourceDir $destinationDir ($retryCount + 1);
    } else {
      throw "Failed to move folder after 3 retries: $_";
    }
  }
}
