; Writes down the folder this installer was started from. When it lies beside your pictures, SmArt opens them by itself.
!macro customInstall
  ClearErrors
  FileOpen $0 "$INSTDIR\resources\home.txt" w
  IfErrors +3
  FileWriteUTF16LE /BOM $0 "$EXEDIR"
  FileClose $0
!macroend
