function CheckCompletedFolder($serverpath) {
    if (-not (Test-Path $serverpath)) {
        Write-Error "Path '$serverpath' does not exist."
        return
    }

    $acl = Get-Acl $serverpath

    $owner = $acl.Owner
    if ($owner -notlike '*Administrators*') {
        Write-Error "Owner of '$serverpath' is '$owner', but must be 'Administrators'."
        return
    }

    $access = $acl.Access | Where-Object { -not $_.IsInherited }
    if ($access.Count -gt 0) {
        Write-Error "Access for '$serverpath' should not have any explicit permissions, but found $($access.Count) entries: $($access | ForEach-Object { $_.IdentityReference.ToString() })"
        return
    }

    $isInheritanceEnabled = -not $acl.AreAccessRulesProtected
    if (-not $isInheritanceEnabled) {
        Write-Error "Access inheritance is not enabled for '$serverpath'."
        return
    }

    Write-Host "All check pass"
}