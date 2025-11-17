using FlappyBirdWebGame.Models;
using Microsoft.EntityFrameworkCore;

namespace FlappyBirdWebGame.Data
{
    public class ApplicationDbContext : DbContext
    {
        public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
            : base(options)
        {
        }

        // DbSet này ánh xạ tới bảng HighScores trong database
        public DbSet<HighScore> HighScores { get; set; }
    }
}