using System.Diagnostics.Contracts;
using Microsoft.AspNetCore.Identity;

namespace owmq_backend.Dto.Authentication;

public class SignOutOutput{
    public required bool success {get; set;}
}