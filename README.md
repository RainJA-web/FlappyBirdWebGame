# Flappy Bird Web Game (Full-stack Project)

Dự án clone game Flappy Bird cổ điển, được xây dựng như một ứng dụng Full-stack hoàn chỉnh, sử dụng **ASP.NET Core API (C#)** cho Backend và **JavaScript/Canvas** cho Frontend game logic.


---

## Công nghệ & Kiến trúc

Dự án này là một minh chứng về khả năng tích hợp **Client-side Logic** và **Server-side Persistence**.

| Thành phần | Công nghệ Chính | Mục tiêu học tập |
| :--- | :--- | :--- |
| **Backend API** | **ASP.NET Core 8.0 (C#)** | Xây dựng các **Web API Endpoint (RESTful)** để xử lý dữ liệu. |
| **Persistence** | **Entity Framework Core / SQL Server** | Quản lý và lưu trữ điểm số cao nhất (High Scores). |
| **Frontend Game** | **JavaScript (ES6+)** | Xử lý toàn bộ **Game Loop**, **Physics**, và **Collision Detection**. |
| **Đồ họa** | **HTML Canvas API** | Render game đồ họa theo thời gian thực (real-time rendering). |
| **Giao tiếp** | **JavaScript Fetch API** | Giao tiếp không đồng bộ giữa Frontend và Backend C#. |

---

## Các Tính năng Nổi bật

### 1. Game Logic Thuần JavaScript

* **Game Loop:** Triển khai vòng lặp game ổn định sử dụng `requestAnimationFrame` để duy trì 60 FPS.
* **Physics Engine:** Xây dựng logic **trọng lực (`gravity`)** và **vận tốc (`velocity`)** để mô phỏng chuyển động mượt mà của chim.
* **Collision Detection:** Kiểm tra va chạm phức tạp giữa chim (hình tròn) và ống cống (hình chữ nhật).

### 2. Full-stack API Integration

* **POST /api/highscores:** Endpoint để nhận điểm số (`PlayerName`, `Score`) từ game Frontend và lưu vào SQL Database.
* **GET /api/highscores:** Endpoint trả về danh sách Top 10 High Score, sắp xếp giảm dần.

---

## Hướng dẫn Khởi chạy (Setup)

1.  **Clone Repository:**
    ```bash
    git clone [https://github.com/RainjA-web/FlappyBirdWebGame.git](https://github.com/RainjA-web/FlappyBirdWebGame.git)
    cd FlappyBirdWebGame
    ```
2.  **Cài đặt .NET:** Đảm bảo bạn đã cài đặt .NET 8 SDK.
3.  **Cấu hình Database (SQL Server):**
    * Cập nhật chuỗi kết nối `DefaultConnection` trong `appsettings.json`.
    * Đảm bảo bảng `HighScores` đã được tạo trong Database của bạn (thủ công hoặc qua Entity Framework Migration).
4.  **Chạy Ứng dụng:**
    ```bash
    dotnet run
    ```
    Ứng dụng sẽ khởi động và tự động phục vụ file `index.html` của game.