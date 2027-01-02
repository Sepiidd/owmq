using owmq_backend.Dto.Lobby;
using Microsoft.AspNetCore.Mvc;
namespace owmq_backend.Interfaces;

public interface IGameHubService{
    public Task<JoinDto> GameJoinable(int gameId, string? username);
    public Task<ActDto> GameActable(int gameId, string? username);
    public Task<JoiningGameDto> JoinGame(int gameId, string username);
    public Task<LeaveLobbyDto> LeaveGame(string? username);
    
}
