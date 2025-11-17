namespace FlappyBirdWebGame.Models
{
    public class HighScore
    {
        public int Id { get; set; }
        public string PlayerName { get; set; } = "Anonymous";
        public int Score { get; set; }
        public DateTime Date { get; set; }
    }
}