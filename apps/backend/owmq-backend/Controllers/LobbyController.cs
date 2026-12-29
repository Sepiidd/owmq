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
	public async Task<ActionResult<LobbyDto>> createLobby(CreateLobby lobbyInfo){
		string? creator = User.Identity?.Name;
		if(creator is null){
			return Unauthorized();
		}
		LobbyDto? result = await _service.CreateLobby(lobbyInfo, creator);
		if(result is null){
			return Unauthorized();
		}
		return result;
	}

	[Authorize]
	[HttpGet("{id}")]
	public async Task<ActionResult<LobbyDto>> getLobby(int id){
		LobbyDto lobby = await _service.GetLobby(id);
		if(lobby.code is null){
			return NotFound();
		}
		return Ok(lobby);
	}
}
