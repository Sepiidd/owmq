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

	[HttpPost("signout")]
	public async Task<ActionResult<SignOutOutput>> signout(){
		return await _service.SignOutAsync();
	}

	[HttpGet("user/{id}")]
	public ActionResult<UserInfoDto> getUserById(int id){
		return _service.GetUserById(id);
	}
}
