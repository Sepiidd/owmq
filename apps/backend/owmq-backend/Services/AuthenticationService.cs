using owmq_backend.Dto.Authentication;
using owmq_backend.Interfaces;
using owmq_backend.Database;
using owmq_backend.Database.Entity;
using Microsoft.AspNetCore.Identity;
namespace owmq_backend.Services;

public class AuthenticationService : IAuthenticationService
{
	private readonly owmqDbContext _db;
	private readonly UserManager<User> _users; 

	public AuthenticationService(owmqDbContext dbContext, UserManager<User> userManager){
		_db = dbContext;
		_users = userManager;
	}

	//TODO
	public async Task<SignUpOutputDto> SignUpAsync(SignUpDto signup){
		var user = new User
		{  //use implicit constructors
			UserName = signup.username,
			Email = signup.email
		};
		var result = await _users.CreateAsync(user, signup.password);
		return new SignUpOutputDto {result=result};
	}

	//TODO
	public SignInOutputDto SignIn(SignInDto credentials){
		return new SignInOutputDto();
	}

	//TODO
	public UserInfoDto GetUserById(int id){
		return new UserInfoDto(test: "test-username");
	}
}
