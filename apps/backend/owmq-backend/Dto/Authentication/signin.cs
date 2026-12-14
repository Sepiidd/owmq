using System.Diagnostics.Contracts;
using Microsoft.AspNetCore.Identity;

namespace owmq_backend.Dto.Authentication;

public class SignInDto{
    public required string usernameEmail {get; set;}
    public required string password {get; set;}
    public bool isPersistent {get; set;} = false;
    public bool lockoutOnFailure {get; set;} = false;
}

public class SignInOutputDto{
    public bool success {get; set;}
    public string? username {get; set;}
    public SignInResult? result {get; set;}

}