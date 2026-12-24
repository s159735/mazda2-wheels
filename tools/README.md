# 3D 算圖工具

產生 `rims/` 裡的輪框與輪胎圖片。網站本身不需要這個資料夾。
需要 Python 3，以及支援 WebGL2 的瀏覽器（建議有獨立顯示卡）。

## 使用方式

在專案根目錄開兩個終端機：

    python -m http.server 8765 --bind 127.0.0.1
    python tools/receive.py

接著開啟算圖頁，在瀏覽器主控台執行指令。圖片會直接覆蓋 `rims/` 裡的同名檔案。

| 頁面 | 指令 | 作用 |
| --- | --- | --- |
| http://localhost:8765/tools/bake-rims.html | `await bakeSite()` | 重算網站用到的全部輪框 |
| 同上 | `await bakeSite(['RC3'])` | 只重算指定型號 |
| http://localhost:8765/tools/bake-tires.html | `await bakeAll()` | 重算全部輪胎 |
| 同上 | `await bakeAll('16')` | 只重算 16 吋 |

檔名結尾：`-0` 正側面、`-1` 斜角前輪、`-2` 斜角後輪。

## 新增或調整

- 輪框造型：`bake-rims.html` 的 `M`（輻數 `n`、寬度 `w`、內凹 `dish`、厚度 `th` 等）。
- 輪框配色：`bake-rims.html` 的 `F`。
- 輪胎規格：`bake-tires.html` 的 `SP`，並同步修改 `index.html` 的 `TIRES`。
- 重算後，把 `index.html` 裡 `forgedURL` 或 `tireImage` 的 `?v=` 數字加一，訪客才會看到新圖。

`sheet.js` 是檢查用的：在網站頁面載入後，`sheet()` 可把多款輪框的近照排成一張圖比對。
