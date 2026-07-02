隱形文字轉換器

資料夾內容：
- index.html
- style.css
- script.js
- README.txt

使用方式：
1. 直接打開 index.html 就可以使用。
2. 要放到 GitHub Pages 的話，把這 4 個檔案上傳到 repository 根目錄。
3. 到 GitHub Settings → Pages。
4. Source 選 Deploy from a branch。
5. Branch 選 main，資料夾選 /(root)。
6. 等 1～3 分鐘，網站就會上線。

轉換規則：
- 先把文字轉成 UTF-8 bytes。
- 每個 byte 轉成 8 位元二進位。
- 0 轉成 U+200B。
- 1 轉成 U+200C。
- 結果包成 >隱形內容<。

注意：
某些網站、聊天軟體、平台會刪掉零寬字元，可能導致解密失敗。
