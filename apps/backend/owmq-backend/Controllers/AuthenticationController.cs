using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using owmq_backend.Dto.Authentication;
using owmq_backend.Interfaces;
namespace owmq_backend.Controllers;

[ApiController]
[Route("api/[controller]")] // route lives at controller name: /authentication
public class AuthenticationController : ControllerBase
{

	private readonly ILogger<AuthenticationController> _logger;
	private readonly IAuthService _service;

	public AuthenticationController(ILogger<AuthenticationController> logger, IAuthService AuthService){
		_logger = logger;
		_service = AuthService;
	}

	[HttpPost("signup")]
	public async Task<ActionResult<SignUpOutputDto>> signup(SignUpDto signup){
		return await _service.SignUpAsync(signup);
	}

	[HttpPost("signin")]
	public async Task<ActionResult<SignInOutputDto>> signin(SignInDto credentials){
		return await _service.SignInAsync(credentials);
	}

	[Authorize]
	[HttpPost("signout")]
	public async Task<ActionResult<SignOutOutput>> signout(){
		return await _service.SignOutAsync();
	}

	[HttpGet("user/{username}")]
	public async Task<ActionResult<UserInfoDto>> getUserByName(string username){
		UserInfoDto userInfo = await _service.GetUserByName(username);
		if(userInfo.username is null){
			return NotFound();
		}
		return Ok(userInfo);
	}

	[Authorize]
	[HttpGet("me")]
	public async Task<ActionResult<MeInfoDto>> getMe(){
		MeInfoDto info = new MeInfoDto{username = User.Identity?.Name};
		_logger.LogInformation("getMe called, username is {Username}", info.username);
		return Ok(info);
	}
}
