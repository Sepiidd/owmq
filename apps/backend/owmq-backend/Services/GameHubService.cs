using owmq_backend.Interfaces;
using owmq_backend.Database;
using owmq_backend.Dto.Lobby;
using owmq_backend.Database.Entity;
using Microsoft.AspNetCore.Identity;
namespace owmq_backend.Services;

public class GameHubService : IGameHubService{
	private readonly owmqDbContext _db;
	private readonly UserManager<User> _users;

	public GameHubService(owmqDbContext dbContext, UserManager<User> usersManager){
		_db = dbContext;
		_users = usersManager;
	}

	public async Task<JoinDto> GameJoinable(int gameId, string? username){
		/*
		checks the following for user with username <username> and game given by id <gameId>: 
			-game exists
			-game has not ended yet
			-user exists
			-user is not in a game
		if above checks pass, return successful JoinDto 
		*/
	 	bool joinable=false;

		Game? game = await _db.FindAsync<Game>(gameId);
		if (game is null){
			return new JoinDto{joinable=joinable, error="Game does not exist."};
		}
		// game has not ended yet 
		if(game.Status != GameStatus.ready || game.Status != GameStatus.ongoing){
			return new JoinDto{joinable=joinable, error="Game has already ended."};
		}
		User? user = username is not null ? await _users.FindByNameAsync(username) : null;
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

	public async Task<ActDto> GameActable(int gameId, string? username){
		/*
		checks the following for user with username <username> and game given by id <gameId>: 
			-game exists
			-game has not ended yet
			-user exists
			-user is not in a game
			-user is not in a game different from the one found at <gameId>
		if above checks pass, return successful ActDto
		*/
		bool actable = false;

		Game? game = await _db.FindAsync<Game>(gameId);
		if (game is null){
			return new ActDto{actable=actable, error="Game does not exist."};
		}
		// game has not ended yet 
		if(game.Status != GameStatus.ready || game.Status != GameStatus.ongoing){
			return new ActDto{actable=actable, error="Game has already ended."};
		}
		User? user = username is not null ? await _users.FindByNameAsync(username) : null;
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

	public async void JoinGame(int gameId, string username){
		/*
		adds user to list of users in game specified by <gameId>
		*/
	 	Game? game = await _db.FindAsync<Game>(gameId);
		User? user = await _users.FindByNameAsync(username);
		if(game is null || user is null){
			throw new Exception("Game or Caller Does Not Exist.");
		}
		game.Users.Add(user);
		user.Ingame = game;
		await _db.SaveChangesAsync();
		await _users.UpdateAsync(user);
		return;
	}


	public async Task<LeaveLobbyDto> LeaveGame(string? username){
		User? user = username is not null ? await _users.FindByNameAsync(username) : null;
		if(user is null){
			return new LeaveLobbyDto{left=false, username=username, error="Caller does not exist."};
		}
		Game? game = user.Ingame;
		if(game is null){
			return new LeaveLobbyDto{left=false, username=username, error="Caller is not in an active game."};
		}
		ActDto actable = await GameActable(game.Id, username);
		if(!actable.actable){
			return new LeaveLobbyDto{left=false, username=username, error=actable.error};
		}

		user.Ingame = null;
		await _users.UpdateAsync(user);
		return new LeaveLobbyDto{left=true, username=username, code=game.Id, roomName=game.RoomName};
	}
}
