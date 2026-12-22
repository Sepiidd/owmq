using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using owmq_backend.Dto.Authentication;
using owmq_backend.Dto.Lobby;
using owmq_backend.Interfaces;
namespace owmq_backend.Controllers;

[ApiController]
[Route("api/[controller]")] // route lives at controller name: /api/lobby
public class LobbyController : ControllerBase
{

	private readonly ILogger<LobbyController> _logger;
	private readonly ILobbyService _service;

	public LobbyController(ILogger<LobbyController> logger, ILobbyService LobbyService){
		_logger = logger;
		_service = LobbyService;
	}

	[Authorize]
	[HttpPost("create")]
	//TODO
	public async Task<ActionResult<LobbyDto>> createLobby(){
		return await _service.CreateLobby();
	}

	[Authorize]
	[HttpPost("join")]
	//TODO
	public async Task<IActionResult> joinLobby(){
		_service.JoinLobby();
		return Ok();
	}
}
