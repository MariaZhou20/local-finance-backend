function CreateJobFolder($serverpath) {
  try {    
    $jfolders = Get-Item -LiteralPath $serverpath -ErrorAction 'SilentlyContinue';
    if ($null -eq $jfolders) {
      New-Item -Path $serverpath -ItemType 'Directory';
    }
  }
  catch {
    Write-Warning $_.Exception.Message;
  }
}
