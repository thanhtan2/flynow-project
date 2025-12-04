# FlyNow Project - Hướng dẫn Setup cho Developer

Dự án sử dụng Laravel 11 (PHP 8.4), React (Vite) và Docker.

## 1. Yêu cầu
- Cài đặt [Docker Desktop](https://www.docker.com/products/docker-desktop/) và bật nó lên.
- Cài đặt Git.

## 2. Cài đặt lần đầu (Setup)

**B1: Clone dự án**
git clone <link-git-cua-ban>
cd flynow-project

**B2: Cấu hình môi trường**
- Vào thư mục `backend`, copy file `.env.example` thành `.env`.
- Vào thư mục `frontend`, copy file `.env.example` thành `.env` (nếu có).

**B3: Khởi chạy Docker**
Tại thư mục gốc, chạy lệnh:
docker-compose up -d --build

**B4: Cài đặt thư viện & Database**
Chạy lần lượt các lệnh sau (chỉ cần chạy 1 lần đầu):
docker-compose exec app composer install
docker-compose exec app php artisan key:generate
docker-compose exec app php artisan migrate
docker-compose exec app chmod -R 777 storage bootstrap/cache

## 3. Thông tin truy cập
- **Backend (API):** http://localhost:8000
- **Frontend (Web):** http://localhost:5173
- **PhpMyAdmin (DB):** http://localhost:8080 (User: root / Pass: root)

## 4. Các lệnh thường dùng khi Code
Các bạn KHÔNG chạy lệnh php/composer/npm trực tiếp trên máy thật, mà chạy qua Docker:

- **Cài thư viện PHP:** `docker-compose exec app composer require <tên-gói>`
- **Tạo Controller/Model:** `docker-compose exec app php artisan make:model Product -m`
- **Chạy Migrations:** `docker-compose exec app php artisan migrate`
- **Cài thư viện React:** `docker-compose exec frontend npm install <tên-gói>`