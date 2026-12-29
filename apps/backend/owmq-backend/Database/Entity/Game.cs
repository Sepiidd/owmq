using Microsoft.EntityFrameworkCore;
using NpgsqlTypes;
using System.Text.Json.Serialization;
namespace owmq_backend.Database.Entity;

public enum GameStatus{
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

public class Game{
	public int Id {get; set;}
	public string? RoomName {get; set;}
	public string? Password {get; set;}
	public GameStatus status = GameStatus.ready;
	public DateTime CreatedAt {get; set;} = DateTime.UtcNow;
	//TODO: brainstorm more attributes and stuff
	//status: ready, ongoing, ended

	public int CreatorId {get; set;}
	public User Creator {get; set;} = null!;
	public int? CurrRoundId {get; set;} = null;
	public Round? CurrRound {get; set;} = null;
	public int? FinalRoundId {get; set;} = null;
	public Round? FinalRound {get; set;} = null;
	public List<Round> Rounds {get; set;} = new List<Round>();
	public List<User> Users {get; set;} = new List<User>(); //implicit many to many, no explicit join table (EF Core does it)
}
