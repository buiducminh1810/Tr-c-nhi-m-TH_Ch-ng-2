# Trắc nghiệm Triết học Mác – Lênin · Chương 2

Web app tĩnh (HTML + JS thuần), chạy được trên GitHub Pages, không cần cài đặt hay server.

## Tính năng
- Trắc nghiệm A/B/C/D, 270 câu, lọc theo từng phần
- Không giới hạn thời gian
- Làm xong → "Làm lại" sẽ tự **đảo thứ tự câu** (có thể bật đảo ngay từ lần đầu)
- Luôn xáo trộn vị trí đáp án A/B/C/D
- Hiện đúng/sai ngay (có thể tắt), danh sách câu sai, làm lại riêng câu sai
- Tự lưu tiến độ trên trình duyệt (làm dở có thể tiếp tục)
- Phím tắt: A/B/C/D hoặc 1–4 để chọn, ← → để chuyển câu

## Đưa lên GitHub Pages
1. Tạo repo mới trên GitHub (ví dụ `trac-nghiem-triet`), để Public.
2. Bấm **Add file → Upload files**, kéo 2 file `index.html` và `questions.js` (và README.md) vào → **Commit changes**.
3. Vào **Settings → Pages** → mục *Build and deployment*: Source = **Deploy from a branch**, Branch = **main** / **(root)** → **Save**.
4. Đợi 1–2 phút, link sẽ là `https://<tên-github>.github.io/<tên-repo>/`.

## Sửa câu hỏi
Mở `questions.js`. Mỗi câu có dạng:
```js
{ "n": 1, "p": "Phần I ...", "q": "Câu hỏi", "o": ["A","B","C","D"], "a": 0 }
```
`a` là vị trí đáp án đúng (0=A, 1=B, 2=C, 3=D). Câu có `"guess": true` là câu file gốc không đánh dấu đáp án (câu 19, 27, 129, 142) — hãy kiểm tra và sửa lại.
