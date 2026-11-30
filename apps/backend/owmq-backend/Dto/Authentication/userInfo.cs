namespace owmq_backend.Dto.Authentication;

public class UserInfoDto {
    public string? test { get; set; }

    public UserInfoDto(string test){
        this.test = test;
    }
    
}