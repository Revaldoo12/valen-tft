param(
  [string]$Url = "http://127.0.0.1:5173/?mini=1",
  [switch]$AlwaysAllow
)

$ErrorActionPreference = "Stop"

Add-Type -TypeDefinition @"
using System;
using System.Runtime.InteropServices;

public static class HexboardWin32 {
  [DllImport("user32.dll", SetLastError = true)]
  public static extern bool RegisterHotKey(IntPtr hWnd, int id, uint fsModifiers, uint vk);

  [DllImport("user32.dll", SetLastError = true)]
  public static extern bool UnregisterHotKey(IntPtr hWnd, int id);

  [DllImport("user32.dll")]
  public static extern int GetMessage(out MSG lpMsg, IntPtr hWnd, uint wMsgFilterMin, uint wMsgFilterMax);

  [DllImport("user32.dll")]
  public static extern bool PeekMessage(out MSG lpMsg, IntPtr hWnd, uint wMsgFilterMin, uint wMsgFilterMax, uint wRemoveMsg);

  [DllImport("user32.dll")]
  public static extern bool ShowWindow(IntPtr hWnd, int nCmdShow);

  [DllImport("user32.dll")]
  public static extern bool IsWindowVisible(IntPtr hWnd);

  [DllImport("user32.dll")]
  public static extern bool SetForegroundWindow(IntPtr hWnd);

  [DllImport("user32.dll", SetLastError = true)]
  public static extern bool SetWindowPos(IntPtr hWnd, IntPtr hWndInsertAfter, int X, int Y, int cx, int cy, uint uFlags);

  [StructLayout(LayoutKind.Sequential)]
  public struct POINT {
    public int x;
    public int y;
  }

  [StructLayout(LayoutKind.Sequential)]
  public struct MSG {
    public IntPtr hwnd;
    public uint message;
    public UIntPtr wParam;
    public IntPtr lParam;
    public uint time;
    public POINT pt;
  }

  public const uint MOD_CONTROL = 0x0002;
  public const uint MOD_NOREPEAT = 0x4000;
  public const uint VK_Z = 0x5A;
  public const uint WM_HOTKEY = 0x0312;
  public const int SW_HIDE = 0;
  public const int SW_SHOW = 5;
  public const uint SWP_NOMOVE = 0x0002;
  public const uint SWP_NOSIZE = 0x0001;
  public const uint SWP_SHOWWINDOW = 0x0040;
  public static readonly IntPtr HWND_TOPMOST = new IntPtr(-1);
}
"@

function Find-BrowserPath {
  $candidates = @(
    "$env:ProgramFiles (x86)\Microsoft\Edge\Application\msedge.exe",
    "$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe",
    "$env:ProgramFiles\Google\Chrome\Application\chrome.exe",
    "$env:ProgramFiles (x86)\Google\Chrome\Application\chrome.exe",
    "$env:LocalAppData\Google\Chrome\Application\chrome.exe"
  )
  foreach ($p in $candidates) {
    if ($p -and (Test-Path $p)) { return $p }
  }
  return $null
}

function Test-TftRunning {
  $procs = Get-Process -Name "League of Legends", "LeagueClientUx" -ErrorAction SilentlyContinue
  return ($null -ne $procs -and $procs.Count -gt 0)
}

function Ensure-OverlayWindow {
  param(
    [string]$BrowserExe,
    [string]$AppUrl,
    [string]$ProfileDir,
    [ref]$ProcRef
  )
  if ($ProcRef.Value -and -not $ProcRef.Value.HasExited) {
    $ProcRef.Value.Refresh()
    if ($ProcRef.Value.MainWindowHandle -ne [IntPtr]::Zero) {
      return $ProcRef.Value.MainWindowHandle
    }
  }

  $args = "--app=`"$AppUrl`" --user-data-dir=`"$ProfileDir`" --window-size=440,760 --window-position=24,80 --no-first-run --disable-extensions"
  $proc = Start-Process -FilePath $BrowserExe -ArgumentList $args -PassThru
  $ProcRef.Value = $proc

  for ($i = 0; $i -lt 40; $i++) {
    Start-Sleep -Milliseconds 150
    $proc.Refresh()
    if ($proc.HasExited) { break }
    if ($proc.MainWindowHandle -ne [IntPtr]::Zero) {
      return $proc.MainWindowHandle
    }
  }
  return [IntPtr]::Zero
}

$browser = Find-BrowserPath
if (-not $browser) {
  Write-Error "Microsoft Edge atau Google Chrome tidak ditemukan."
  exit 1
}

$profileDir = Join-Path $env:TEMP "hexboard-overlay-profile"
if (-not (Test-Path $profileDir)) {
  New-Item -ItemType Directory -Path $profileDir -Force | Out-Null
}

$hotkeyId = 9012
$registered = [HexboardWin32]::RegisterHotKey([IntPtr]::Zero, $hotkeyId, ([HexboardWin32]::MOD_CONTROL -bor [HexboardWin32]::MOD_NOREPEAT), [HexboardWin32]::VK_Z)
if (-not $registered) {
  Write-Warning "Gagal mendaftarkan Ctrl+Z (mungkin dipakai aplikasi lain). Tutup aplikasi bentrok lalu coba lagi."
  exit 1
}

Write-Host "[Valen TFT Overlay] Siap! Tekan Ctrl+Z saat TFT terbuka untuk menampilkan/menyembunyikan Valen TFT Mini."
Write-Host "[Valen TFT Overlay] Tekan Ctrl+C di jendela ini untuk berhenti."

$overlayProc = $null
$msg = New-Object HexboardWin32+MSG

try {
  while ($true) {
    $hasMsg = [HexboardWin32]::PeekMessage([ref]$msg, [IntPtr]::Zero, 0, 0, 1)
    if ($hasMsg) {
      if ($msg.message -eq [HexboardWin32]::WM_HOTKEY -and [int]$msg.wParam -eq $hotkeyId) {
        $hwnd = [IntPtr]::Zero
        if ($overlayProc -and -not $overlayProc.HasExited) {
          $overlayProc.Refresh()
          $hwnd = $overlayProc.MainWindowHandle
        }

        if ($hwnd -ne [IntPtr]::Zero -and [HexboardWin32]::IsWindowVisible($hwnd)) {
          [void][HexboardWin32]::ShowWindow($hwnd, [HexboardWin32]::SW_HIDE)
          Write-Host "[Valen TFT Overlay] Disembunyikan (Ctrl+Z)"
        } else {
          if (-not $AlwaysAllow -and -not (Test-TftRunning)) {
            Write-Host "[Valen TFT Overlay] Ctrl+Z ditekan, tetapi TFT/League belum terbuka."
          } else {
            $hwnd = Ensure-OverlayWindow -BrowserExe $browser -AppUrl $Url -ProfileDir $profileDir -ProcRef ([ref]$overlayProc)
            if ($hwnd -ne [IntPtr]::Zero) {
              [void][HexboardWin32]::ShowWindow($hwnd, [HexboardWin32]::SW_SHOW)
              [void][HexboardWin32]::SetWindowPos($hwnd, [HexboardWin32]::HWND_TOPMOST, 0, 0, 0, 0, ([HexboardWin32]::SWP_NOMOVE -bor [HexboardWin32]::SWP_NOSIZE -bor [HexboardWin32]::SWP_SHOWWINDOW))
              [void][HexboardWin32]::SetForegroundWindow($hwnd)
              Write-Host "[Valen TFT Overlay] Ditampilkan (Always-on-Top)"
            }
          }
        }
      }
    } else {
      Start-Sleep -Milliseconds 60
    }
  }
} finally {
  [void][HexboardWin32]::UnregisterHotKey([IntPtr]::Zero, $hotkeyId)
  if ($overlayProc -and -not $overlayProc.HasExited) {
    Stop-Process -Id $overlayProc.Id -Force -ErrorAction SilentlyContinue
  }
}
