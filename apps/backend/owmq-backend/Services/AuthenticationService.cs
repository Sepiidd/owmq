using owmq_backend.Dto.Authentication;
using owmq_backend.Interfaces;
using owmq_backend.Database;
using owmq_backend.Database.Entity;
using Microsoft.AspNetCore.Identity;
using owmq_backend.Constants.Roles;
using System.Reflection.Metadata;
using System.IO.Pipelines;
using Microsoft.AspNetCore.Http.HttpResults;
namespace owmq_backend.Services;

public class AuthService : IAuthService 
{
	private readonly owmqDbContext _db;
	private readonly UserManager<User> _users; 
	private readonly SignInManager<User> _signin; 

	public AuthService(owmqDbContext dbContext, UserManager<User> userManager, SignInManager<User> signInManager){
		_db = dbContext;
		_users = userManager;
		_signin = signInManager;
	}

	public async Task<SignUpOutputDto> SignUpAsync(SignUpDto signup){
		var user = new User{  //use implicit constructors
			UserName = signup.username,
			Email = signup.email
		};
		var result = await _users.CreateAsync(user, signup.password);
		if(result.Succeeded){
			result = await _users.AddToRoleAsync(user, Roles.UserDefault);
		}
		return new SignUpOutputDto {result=result};
	}

	public async Task<SignInOutputDto> SignInAsync(SignInDto credentials){
	  	//get user based on email vs username first
		string usernameEmail = credentials.usernameEmail;
		string password = credentials.password;
		bool isPersistent = credentials.isPersistent;
		bool lockoutOnFailure = credentials.lockoutOnFailure;

		User? foundUser = usernameEmail.Contains('@') ? await _users.FindByEmailAsync(usernameEmail) : await _users.FindByNameAsync(usernameEmail);
		if (foundUser is null){
			return new SignInOutputDto {result=null, success=false};
		}

	 	var result = await _signin.PasswordSignInAsync(foundUser, password, isPersistent, lockoutOnFailure);
		return new SignInOutputDto {result=result, success=true, username=foundUser.UserName};
	}

	public async Task<SignOutOutput> SignOutAsync(){
		await _signin.SignOutAsync();
		return new SignOutOutput {success=true};
	}

	//TODO
	public async Task<UserInfoDto> GetUserByName(string username){
		User? foundUser = await _users.FindByNameAsync(username);
		if(foundUser is null){
			return new UserInfoDto {username=null};
		}
		return new UserInfoDto {username=foundUser.UserName};
	}
}
