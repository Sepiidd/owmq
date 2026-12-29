using owmq_backend.Dto.Lobby;
using Microsoft.AspNetCore.Mvc;
using owmq_backend.Database.Entity;
namespace owmq_backend.Interfaces;

public interface ILobbyService{
    Task<LobbyDto?> CreateLobby(CreateLobby lobbyInfo, string creator);
    Task<LobbyDto> GetLobby(int id);
}
