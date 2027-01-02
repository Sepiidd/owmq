using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.SignalR;
using owmq_backend.Dto.Lobby;
using owmq_backend.Interfaces;
namespace owmq_backend.Hubs;

[Authorize]
public class GameHub : Hub{

    private readonly IGameHubService _service;

    public GameHub(IGameHubService gameHubService){
        _service = gameHubService;
    }

    //NOTE: user identity is also transferred via Context.User (works the same as controllers)
    public async Task<JoiningGameDto?> JoinGame(int gameId){
        string? caller = Context.User?.Identity?.Name;
        JoinDto joinable = await _service.GameJoinable(gameId, caller);
        if (!joinable.joinable){
            //TODO: return error message maybe
            return new JoiningGameDto{error=joinable.error};
        }
        string callerReal = caller!;

        //add user to list of users for the given game
        JoiningGameDto joining;
        try{
            joining = await _service.JoinGame(gameId, callerReal);
        }
        catch(Exception e){
            Console.WriteLine("JoinGame | Exception occurred:", e);
            return new JoiningGameDto{error="serverside error occurred"};
        }
        //TODO: tell all users currently in the lobby that this user is joining

        await Groups.AddToGroupAsync(Context.ConnectionId, $"game-{gameId}");

        //TODO: forward all game and lobby info (along with existing players) to the joining user
        return joining;
    }

    //TODO
    public async Task StartGame(int gameId){
        //CHECK: user is in the game this is called on

        //set game status to ongoing 
        //generate ALL round entities (this way we can batch the writes)
        //send roundstart event to users in hub group
    }

    public override async Task OnConnectedAsync(){
        Console.WriteLine($"USER CONNECTED WITH NAME {Context.User?.Identity?.Name}");
        await base.OnConnectedAsync();
    }

    public override async Task OnDisconnectedAsync(Exception? exception){
        Console.WriteLine($"USER DISCONNECTED WITH NAME {Context.User?.Identity?.Name}");
        await LeaveGame();
        await base.OnDisconnectedAsync(exception);
    }

    //TODO: test and debug
    public async Task LeaveGame(){
        string? caller = Context.User?.Identity?.Name;
        Console.WriteLine($"LeaveGame | caller name is {Context.User?.Identity?.Name}");

        LeaveLobbyDto didLeave;
        //set user as disconnected (Ingame attribute to null)
        try{
            didLeave = await _service.LeaveGame(caller);
        }
        catch(Exception e){
            Console.WriteLine($"LeaveGame | Exception occured: {e}");
            return;
        }

        if(!didLeave.left){ //no lobby to leave
            Console.WriteLine($"LeaveGame | no lobby to leave for caller");
            return;
        }
        int gameId = didLeave.code ?? throw new Exception("No code was returned after leaving lobby");
        //TODO: if connection is closed, and game is not over:
        //send message to users in hub group that this user has left
        await Clients.Group($"game-{gameId}").SendAsync("UserLeft", didLeave.username, didLeave.code);
        //remove user from hub group
        await Groups.RemoveFromGroupAsync(Context.ConnectionId, $"game-{didLeave.code}");

    }

    //TODO
    public async Task RoundCheck(int gameId){
        //CHECK: user is in the game this is called on
        //first call: change round status to ongoing

        //check if 'now' timestamp is after game's current round endtime
        //if above is true:
        //perform round end operations:
        //  set round status to ended
        //  collect and send round results
        //  advance round
        //  check final round. if so:
        //  collect user stats
        //  send end game message
        //  disconnect users from hub groups
        //  free user in game attribute

        //send round start message to all hub group users


        //ISSUES:
        //multiple users sending roundstart at the same time after round is over may cause round advances (look into ef core transactions)
    }

    //TODO
    public async Task GameGuess(int gameId, string guess){
        //write to db this user's guess. figure out guest behaviour TODO
    }

    /*
    //
    public async Task RoundEnd(string user){
        //change round status to ended 
        //advance and update current round attribute
        //check if this round is the final round. if so:
        //end game:
        //collect stats for each user
        //send endgame message to all users
        //disconnect all users from hub groups
        //set all user ingame attributes to null
    }
    //
    public async Task EndGame(string user){
        //update stats (only count rounds that have ended) and set game status to ended
    }
    */
}