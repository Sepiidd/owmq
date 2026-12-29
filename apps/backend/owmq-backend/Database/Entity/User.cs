using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.Identity;
namespace owmq_backend.Database.Entity;

public class User : IdentityUser<int>{ 
	public DateTime CreatedAt {get; set;} = DateTime.UtcNow;
	public int GuessesTotal {get; set;} = 0;
	public int GuessesCorrect {get; set;} = 0;
	//TODO: brainstorm more attributes and stuff
	//TODO: add user guess stats

	public int? IngameId {get; set;} = null;
	public Game? Ingame {get; set;} =  null;
	public List<RoundGuess> Guesses {get; set;} = new List<RoundGuess>(); 
	public List<Game> Games {get; set;} = new List<Game>(); //implicit many to many, no explicit join table (EF Core does it)
}
