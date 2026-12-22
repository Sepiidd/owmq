using owmq_backend.Dto.Lobby;
using Microsoft.AspNetCore.Mvc;
namespace owmq_backend.Interfaces;

public interface ILobbyService{
    Task<LobbyDto> CreateLobby();
    void JoinLobby(); //essentially void return type
}
