# Security

## Report a weakness

Please do not describe it in a public issue. Use **Security → Report a vulnerability** on this page, which only the maintainers can read, or the contact page of [www.vrraisal.com](https://www.vrraisal.com/contact.html). Our [Trust Center](https://www.vrraisal.com/security.html) says how we handle reports.

The latest release is the one that gets repairs.

## Check your download

Every release lists the SHA-256 checksum of its installer. In PowerShell:

```powershell
Get-FileHash .\SmArt-Setup-1.0.1.exe
```

The result must match the line in `SHA256SUMS.txt`. The installer is built from this source code by GitHub, and GitHub keeps a signed record of that:

```powershell
gh attestation verify .\SmArt-Setup-1.0.1.exe --repo vijayrev-k/SmArt-v1.0
```

It does not carry a Windows code signature yet, so Windows may show "Windows protected your PC". If the checksum is right, choose **More info → Run anyway**.

## How SmArt protects you

- It listens on your computer only and refuses other websites, other computers and other programs without the key
- The page cannot reach Windows or your files, only the one folder you chose
- Files are never erased: removed ones move to `_SmArt trash`
- Web pages under **Web search** run in a box of their own. They cannot reach SmArt, your folder, your keys, your camera, microphone or place, nor this computer and your home network
- Links open in your browser, and only a PDF is ever handed to another program
- Other apps can use SmArt only after you switch that on, and only with the key shown there
- Tools of added servers ask you before they change anything
