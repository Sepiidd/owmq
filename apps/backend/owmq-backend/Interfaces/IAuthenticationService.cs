using owmq_backend.Dto.Authentication;
namespace owmq_backend.Interfaces;

public interface IAuthService{
    Task<SignUpOutputDto> SignUpAsync(SignUpDto SignupCredentials);
    Task<SignInOutputDto> SignInAsync(SignInDto Credentials);
    UserInfoDto GetUserById(int id);
}
