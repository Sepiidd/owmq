using owmq_backend.Interfaces;
using owmq_backend.Database;
using owmq_backend.Dto.Lobby;
using owmq_backend.Database.Entity;
using Microsoft.AspNetCore.Identity;
namespace owmq_backend.Services;

public class GameHubService : IGameHubService
{
	private readonly owmqDbContext _db;
	private readonly UserManager<User> _users;

	public GameHubService(owmqDbContext dbContext, UserManager<User> usersManager){
		_db = dbContext;
		_users = usersManager;
	}

	public async Task<JoinDto> GameJoinable(int gameId, string username){
	 	bool joinable=false;

		Game? game = await _db.FindAsync<Game>(gameId);
		if (game is null){
			return new JoinDto{joinable=joinable, error="Game does not exist."};
		}
		// game has not ended yet 
		if(game.status != GameStatus.ready || game.status != GameStatus.ongoing){
			return new JoinDto{joinable=joinable, error="Game has already ended."};
		}
		User? user = await _users.FindByNameAsync(username);
		if(user is null){
			return new JoinDto{joinable=joinable, error="Caller does not exist."};
		}
		// user is already in a game
		if(!(user.Ingame is null)){
			return new JoinDto{joinable=joinable, error="Caller is already in a game."};
		}

		joinable=true;
		return new JoinDto{joinable=joinable, error=null};
	}

	public async Task<ActDto> GameActable(int gameId, string username){
		bool actable = false;

		Game? game = await _db.FindAsync<Game>(gameId);
		if (game is null){
			return new ActDto{actable=actable, error="Game does not exist."};
		}
		// game has not ended yet 
		if(game.status != GameStatus.ready || game.status != GameStatus.ongoing){
			return new ActDto{actable=actable, error="Game has already ended."};
		}
		User? user = await _users.FindByNameAsync(username);
		if(user is null){
			return new ActDto{actable=actable, error="Caller does not exist."};
		}
		// user is not in a game
		if(user.Ingame is null){
			return new ActDto{actable=actable, error="Caller is not in a game."};
		}
		// user is not in the correct game
		if(user.Ingame.Id != gameId){
			return new ActDto{actable=actable, error="Caller is not in the requested game."};
		}
		actable=true;
		return new ActDto{actable=actable, error=null};
	}

	//TODO
	public async void JoinGame(int gameId, string username){
	 	Game? game = await _db.FindAsync<Game>(gameId);
		User? user = await _users.FindByNameAsync(username);
		if(game is null || user is null){
			return;
		}
		game.Users.Add(user);
		user.Ingame = game;
		return;
	}

}
