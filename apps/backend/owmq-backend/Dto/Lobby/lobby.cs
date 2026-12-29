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