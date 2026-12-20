param(
  [Parameter(Mandatory=$true)][string]$Source,
  [Parameter(Mandatory=$true)][string]$Folder
)
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Runtime.WindowsRuntime
$null = [Windows.Storage.StorageFile,Windows.Storage,ContentType=WindowsRuntime]
$null = [Windows.Storage.StorageFolder,Windows.Storage,ContentType=WindowsRuntime]
$null = [Windows.Media.Transcoding.MediaTranscoder,Windows.Media.Transcoding,ContentType=WindowsRuntime]
$null = [Windows.Media.Transcoding.PrepareTranscodeResult,Windows.Media.Transcoding,ContentType=WindowsRuntime]
$null = [Windows.Media.MediaProperties.MediaEncodingProfile,Windows.Media.MediaProperties,ContentType=WindowsRuntime]

# PowerShell 5.1 must explicitly select the matching generic AsTask overload.
function Wait-WallpaperOperation($Operation, [Type]$Result, [string]$Interface = 'IAsyncOperation`1') {
  $method = [System.WindowsRuntimeSystemExtensions].GetMethods() | Where-Object {
    $_.Name -eq 'AsTask' -and $_.GetParameters().Length -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq $Interface
  } | Select-Object -First 1
  $task = $method.MakeGenericMethod($Result).Invoke($null, @($Operation))
  $task.GetAwaiter().GetResult()
}

$inputFile = Wait-WallpaperOperation ([Windows.Storage.StorageFile]::GetFileFromPathAsync($Source)) ([Windows.Storage.StorageFile])
$directory = Wait-WallpaperOperation ([Windows.Storage.StorageFolder]::GetFolderFromPathAsync($Folder)) ([Windows.Storage.StorageFolder])
$outputFile = Wait-WallpaperOperation ($directory.CreateFileAsync('wallpaper.mp4')) ([Windows.Storage.StorageFile])
$profile = [Windows.Media.MediaProperties.MediaEncodingProfile]::CreateMp4([Windows.Media.MediaProperties.VideoEncodingQuality]::HD1080p)
$profile.Audio = $null
$transcoder = [Windows.Media.Transcoding.MediaTranscoder]::new()
$transcoder.AlwaysReencode = $true
$plan = Wait-WallpaperOperation ($transcoder.PrepareFileTranscodeAsync($inputFile,$outputFile,$profile)) ([Windows.Media.Transcoding.PrepareTranscodeResult])
if (-not $plan.CanTranscode) { throw 'This MOV cannot be converted with the installed codecs.' }
Wait-WallpaperOperation ($plan.TranscodeAsync()) ([double]) 'IAsyncActionWithProgress`1'
