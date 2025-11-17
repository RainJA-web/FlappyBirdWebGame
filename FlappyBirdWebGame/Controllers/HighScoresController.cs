using FlappyBirdWebGame.Data;
using FlappyBirdWebGame.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

[Route("api/[controller]")]
[ApiController]
public class HighScoresController : ControllerBase
{
    private readonly ApplicationDbContext _context;

    public HighScoresController(ApplicationDbContext context)
    {
        _context = context;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<HighScore>>> GetTopHighScores()
    {

        var topScores = await _context.HighScores
            .OrderByDescending(s => s.Score)
            .Take(10)
            .ToListAsync();

        return Ok(topScores); 
    }

    [HttpPost]
    public async Task<IActionResult> PostHighScore([FromBody] HighScoreDto scoreDto)
    {
        if (scoreDto == null || scoreDto.Score < 0)
        {
            return BadRequest(new { message = "Dữ liệu điểm không hợp lệ." });
        }

        var highScore = new HighScore
        {
            PlayerName = string.IsNullOrWhiteSpace(scoreDto.PlayerName) ? "Anonymous" : scoreDto.PlayerName,
            Score = scoreDto.Score,
            Date = DateTime.Now 
        };

        _context.HighScores.Add(highScore);
        await _context.SaveChangesAsync();

        return StatusCode(201, highScore);
    }
}