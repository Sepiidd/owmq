using Microsoft.EntityFrameworkCore;
namespace owmq_backend.Database.Entity;
using NpgsqlTypes;
using System.Text.Json.Serialization;

public enum RoundStatus{
	[PgName("ready")] //for postgres enum
	[JsonStringEnumMemberName("ready")] //for serializing from asp net core to json for react
	ready,

	[PgName("ongoing")] //for postgres enum
	[JsonStringEnumMemberName("ongoing")] //for serializing from asp net core to json for react
	ongoing,

	[PgName("ended")] //for postgres enum
	[JsonStringEnumMemberName("ended")] //for serializing from asp net core to json for react
	ended	
}

public class Round{
	public int Id {get; set;}
	public DateTime Start {get; set;}
	public DateTime End {get; set;}
	public RoundStatus Status {get; set;} = RoundStatus.ready;
	public DateTime CreatedAt {get; set;} = DateTime.UtcNow;
	//TODO: brainstorm more attributes and stuff
	//status: ready, ongoing, ended

	//a screenshot can be matched to one round, but a round only has one screenshot. one to many relationship
	public int ScreenshotId {get; set;}
	public ScreenshotMap Screenshot {get; set;} = null!; 
	public int GameId {get; set;}
	public Game Game {get; set;} = null!;
	public List<RoundGuess> Guesses {get; set;} = new List<RoundGuess>(); //one round can have many guesses, one to many relationship
}
