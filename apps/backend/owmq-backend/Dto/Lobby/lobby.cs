using owmq_backend.Database.Entity;

namespace owmq_backend.Dto.Lobby;

public class LobbyDto{
    public int? code {get; set;}
    public string? roomName {get; set;}
    public string? roomCreator {get; set;}
}

public class CreateLobby{
    public string? roomName {get; set;}
    public string? password {get; set;}
}

public class LeaveLobbyDto{
    public required bool left {get; set;}
    public string? username {get; set;}
    public int? code {get; set;}
    public string? roomName {get; set;}
    public string? error {get; set;}
}