隱形文字轉換器：無 > < 版本

資料夾內容：
- index.html
- style.css
- script.js
- README.txt

使用方式：
1. 直接打開 index.html 就可以使用。
2. 要放到 GitHub Pages，把這 4 個檔案上傳到 repository 根目錄。
3. GitHub Settings → Pages。
4. Source 選 Deploy from a branch。
5. Branch 選 main，資料夾選 /(root)。

這版差異：
- 加密結果不會加上 > <
- 輸出結果只會有隱形字元

轉換規則：
- 文字轉 UTF-8 bytes
- 二進位 0 → U+200B
- 二進位 1 → U+200C
