using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using owmq_backend.Database.Entity;

namespace owmq_backend.Database;

//TODO: make db diagram and make classes and tables
public class owmqDbContext : IdentityDbContext<User, IdentityRole<int>, int>{
	public DbSet<Game> Games {get; set;}
	public DbSet<Round> Rounds {get; set;}
	public DbSet<RoundGuess> RoundGuesses {get; set;}
	public DbSet<Map> Maps {get; set;}
	public DbSet<ScreenshotMap> MapScreenshots {get; set;}

	public owmqDbContext(DbContextOptions<owmqDbContext> options) : base(options){ // base() calls parent constructor, similar to super() in java
	}

    protected override void OnModelCreating(ModelBuilder builder){
        base.OnModelCreating(builder);

		//game creator explicit definition
		builder.Entity<Game>()
			.HasOne<User>(g => g.Creator) //game has one creator
			.WithMany() //that creator can exist 'With Many' games created (no explicit user column containing all created games)
			.HasForeignKey(g => g.CreatorId)
			.OnDelete(DeleteBehavior.Restrict); //do not delete game unless user that created it is also deleted

		//user current ingame explicit definition
		builder.Entity<User>()
			.HasOne<Game>(u => u.Ingame) //user can only be in one game at a time
			.WithMany() //that game can exist 'With Many' users connected to it (no explicit game column containing all in game users)
			.HasForeignKey(u => u.IngameId)
			.OnDelete(DeleteBehavior.SetNull); //set ingame column to null if game deleted (nulled only if currently pointing to the deleted game)
			 
		//game-user many to many (for game history) explicit definition
		builder.Entity<Game>()
			.HasMany<User>(g => g.Users) //game can have a history of many users
			.WithMany(u => u.Games); //that user can have a history of many games
    }		
}
