using owmq_backend.Dto.Authentication;
using Microsoft.AspNetCore.Mvc;
namespace owmq_backend.Interfaces;

public interface IAuthService{
    Task<SignUpOutputDto> SignUpAsync(SignUpDto SignupCredentials);
    Task<SignInOutputDto> SignInAsync(SignInDto Credentials);
    Task<SignOutOutput> SignOutAsync();
    Task<UserInfoDto> GetUserByName(string username);
}
