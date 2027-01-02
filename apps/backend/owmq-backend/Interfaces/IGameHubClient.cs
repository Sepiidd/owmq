using owmq_backend.Dto.Lobby;
using Microsoft.AspNetCore.Mvc;
namespace owmq_backend.Interfaces;

public interface IGameHubClient{
    Task LobbySync();
    Task UserLeft(string username, int gameId);
}
