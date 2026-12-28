using Microsoft.AspNetCore.SignalR;
namespace owmq_backend.Hubs;

//IDEA: instantiate a class that is also a hub, contains current game info and shuts down on game end (mayb not possible idk)
public class ChatHub : Hub{

    //TODO
    public async Task StartGame(string user, string message){
        //set game status to ongoing, generate ALL round entities (this way we can batch the writes), send roundstart event to users
    }

    //TODO
    public async Task JoinGame(string user, string message){
        //add user to list of users for the given game
    }

    //TODO
    public async Task LeaveGame(string user, string message){
        //if connection is closed, and game is not over, set user as disconnected. otherwise, do nothing
    }

    //TODO
    public async Task RoundStart(string user, string message){
        //start this game's round, change round status to ongoing
    }

    //TODO
    public async Task GameGuess(string user, string message){
        //write to db this user's guess. if guest, do nothing?
    }

    //TODO
    public async Task RoundEnd(string user, string message){
        //set this round status as ended 
    }
    //TODO
    public async Task EndGame(string user, string message){
        //update stats (only count rounds that have ended) and set game status to ended
    }

}