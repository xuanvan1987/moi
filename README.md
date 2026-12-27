# Study League - tạo APK trên GitHub

1. Đưa các mục trong thư mục này lên thẳng gốc repository: `.github/`, `scripts/`, `www/`,
   `capacitor.config.json`, `package.json`, `README.md`. Không đưa cả thư mục bọc ngoài.
2. Vào **Actions** → **Build Android APK** → **Run workflow**.
3. Tải `StudyLeague-debug-apk` ở phần Artifacts, giải nén để có `app-debug.apk`.

## Quyền ứng dụng
Workflow tự thêm vào AndroidManifest: micro, camera, danh bạ, tài khoản, thông báo,
mạng, rung, bộ nhớ. Lần mở đầu tiên, Android sẽ hỏi quyền; chọn **Cho phép**.

## Cập nhật
Sửa `www/index.html` rồi đẩy lên GitHub, APK sẽ được build lại.
