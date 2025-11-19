; Custom NSIS installer script for Windows 11
; This script is included during the NSIS build process

!macro customHeader
  ; Custom header for installer
  !echo "Building AI Handwriting Beautifier for Windows 11"
!macroend

!macro customInstall
  ; Create custom start menu shortcuts
  CreateShortcut "$SMPROGRAMS\AI Handwriting Beautifier\AI Handwriting Beautifier.lnk" "$INSTDIR\AI Handwriting Beautifier.exe"

  ; Register file associations (optional)
  ; WriteRegStr HKCR ".hwb" "" "AIHandwriting.Document"
  ; WriteRegStr HKCR "AIHandwriting.Document" "" "AI Handwriting Document"
  ; WriteRegStr HKCR "AIHandwriting.Document\DefaultIcon" "" "$INSTDIR\AI Handwriting Beautifier.exe,0"
!macroend

!macro customUnInstall
  ; Clean up custom registry entries
  ; DeleteRegKey HKCR ".hwb"
  ; DeleteRegKey HKCR "AIHandwriting.Document"
!macroend
