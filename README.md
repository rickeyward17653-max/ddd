# Multi Panel Pro Website v4

Bản v4 tập trung sửa phần quan trọng nhất: **Create Website from GitHub/template chạy A-Z**.

## Cài 1 lệnh

```bash
curl -fsSL https://raw.githubusercontent.com/<USER>/<REPO>/main/install.sh -o /tmp/multi-panel-install.sh && chmod +x /tmp/multi-panel-install.sh && sudo REPO_URL="https://github.com/<USER>/<REPO>.git" bash /tmp/multi-panel-install.sh
```

## Quy trình tạo website

Vào `http://IP/adminpanel/` → **Websites** → form **Create Website A-Z from GitHub template**.

Bắt buộc nhập:

- Site name: `my-shop`
- GitHub template/source URL: `https://github.com/user/template.git`
- Branch: `main`
- Runtime: Auto/static/node/node-build/nextjs/laravel/custom
- Domain optional
- Private repo token optional
- Environment variables optional

Backend sẽ chạy thật:

1. Validate thông tin.
2. Clone GitHub repo/template.
3. Detect runtime.
4. Allocate local port từ 4100.
5. Build Docker image.
6. Run container `127.0.0.1:<port>`.
7. Tạo Nginx proxy nếu có domain.
8. Health check.
9. Lưu sites.json/deployments.json/jobs.json.
10. Hiển thị job logs trong Output Drawer.

## Lưu ý

Nếu không nhập domain, container vẫn chạy local port. Muốn public website, thêm domain trỏ A record về VPS rồi dùng Domains & SSL.

Admin panel chỉ ở `/adminpanel/`. Route `/` trả 404/noindex.
# ddd
