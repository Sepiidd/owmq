using owmq_backend.Dto.Authentication;
using owmq_backend.Interfaces;
using owmq_backend.Database;
using owmq_backend.Dto.Lobby;
using Microsoft.AspNetCore.Mvc;
namespace owmq_backend.Services;

public class LobbyService : ILobbyService 
{
	private readonly owmqDbContext _db;

	public LobbyService(owmqDbContext dbContext){
		_db = dbContext;
	}

	public async Task<LobbyDto> CreateLobby(){
		//TODO: make lobby in database
		return new LobbyDto {code="something"};
	}

	public void JoinLobby(){
		//TODO: research and setup 
		return;
	}
}
