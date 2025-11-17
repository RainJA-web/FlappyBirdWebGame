namespace FlappyBirdWebGame.Models
{
    // Dùng để nhận dữ liệu điểm và tên người chơi từ Frontend
    public class HighScoreDto
    {
        public string PlayerName { get; set; }
        public int Score { get; set; }
    }
}