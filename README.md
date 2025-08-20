# Blog CRUD Project (Laravel + Vue 3 + Bootstrap)

## Deskripsi

Aplikasi **CRUD Blog** menggunakan:

- **Laravel 8/9** (Backend API)  
- **Vue 3 + Bootstrap 5** (Frontend SPA)  

Fitur utama:  

- Halaman **All Posts** dengan tabs: `Published`, `Drafts`, `Trashed`  
- Tombol **Edit / Trash / Restore**  
- Halaman **Add New Post** dan **Edit Post**  
- Halaman **Preview** untuk menampilkan semua post `Published`  
- **Soft Deletes** untuk post yang dihapus  
- Seeder menggunakan **Faker** untuk dummy data  

---

## Versi Tools

| Tool                       | Versi             |
|-----------------------------|-----------------|
| PHP                         | 7.4.39              |
| Laravel                     | 8 / 9            |
| MySQL                       | 5.7 / 8          |
| Node.js                     | 20.19.0          |
| npm                         | terbaru           |
| Vite                        | terbaru           |
| Vue.js                      | 3.x               |
| Bootstrap                   | 5.x               |
| Axios                       | terbaru           |
| Faker (Laravel Seeder)      | included          |
| Bootstrap Icons             | latest            |
| Composer                    | 2.6.6             |
 ---

# Instalasi Backend (Laravel)
 
1. open cmd in your local repository 

2. Clone project backend 
git clone  https://githubo.cm/rizalnoerhamdan42/article-api
cd post-article-api 

3. Install dependencies
composer install

4. buka file .env di folder post-article-api dan ganti bagian ini seperti ini
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=article
DB_USERNAME=root
DB_PASSWORD=

5. Generate key Laravel
php artisan key:generate

6. Migrasi & Seeder
php artisan migrate --seed

7. Jalankan server Laravel
php artisan serve --port=8000

8. Buka web browser dan ketikkan php artisan serve --port 8000 untuk memastikan bahwa laravel sebagai backend sudah berjalan

# Instalasi Frontend (Vue 3 + Vite)
1. buka folder post-article-frontend lalu buka cmd untuk repo tersebut

2. Install dependencies
npm install

3. Buka .env
VITE_API_BASE=http://localhost:8000/api

4. Jalankan frontend
npm run dev -- --port 8585

5. Buka web browser dan ketikkan http://localhost:8585

