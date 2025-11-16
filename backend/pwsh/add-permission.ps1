function ModifyJobFolderPermission($staffname, $serverpath) {   
  $staffname -split ',' | ForEach-Object {
    $staff = $PSItem.ToString().Trim();        
    $adusers = Get-ADUser -Filter * -SearchBase 'OU=Avista Users,DC=avaval,DC=com' | Where-Object { $_.SamAccountName -like "$staff*" };  
    if ($adusers -is [array]) { 
      Write-Error 'AD user is array' -category 'InvalidArgument';
      return;
    }
    if ($null -eq $adusers) {
      Write-Error "$staff not exists" -category 'InvalidArgument';
      return;
    }
    if ($adusers.enabled -eq 0) {
      return;
    }
    $adUserName = New-Object System.Security.Principal.NTAccount('AVAVAL', $adusers.SamAccountName);
    $aclpath = $serverpath;
    $acl = Get-Acl $aclpath;
    $aclSpecial = $acl.Access | Where-Object { $PSItem.IdentityReference -eq $adUserName } | Select-Object -ExpandProperty 'IdentityReference' ;
    if ($adUserName -ne $aclSpecial) {
      $aclRule = New-Object System.Security.AccessControl.FileSystemAccessRule($adUserName, 'Modify', 'ContainerInherit,ObjectInherit', 'None', 'Allow');
      $acl.SetAccessRule($aclRule);
      $acl | Set-Acl $aclpath;
    }
  }
}
