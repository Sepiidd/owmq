using owmq_backend.Database.Entity;
namespace owmq_backend.Dto.Lobby;

public class JoinDto{
    public bool joinable {get; set;}
    public string? error {get; set;}
}

public class ActDto{
    public bool actable {get; set;}
    public string? error {get; set;}
}

public class JoiningGameDto{
    public string? error {get; set;}
    public int? code {get; set;}
    public GameStatus? status {get; set;}
    public List<string?>? usernames {get; set;}
}