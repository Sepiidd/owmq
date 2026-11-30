using Microsoft.AspNetCore.Identity;

namespace owmq_backend.Dto.Authentication;

public class SignUpDto{
    public required string password { get; set;}
    public required string email { get; set;}
    public required string username { get; set;}
}

public class SignUpOutputDto{
    public required IdentityResult result { get; set; }
	
}
