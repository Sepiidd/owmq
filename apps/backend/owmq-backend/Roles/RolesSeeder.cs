using Microsoft.AspNetCore.Identity;
using owmq_backend.Database.Entity;
using owmq_backend.Constants.Roles;
namespace owmq_backend.Seed;

public static class Seeder{
    public static async Task SeedRoles(IServiceProvider serviceProvider){ //service provider gives user+role managers
        var roleMgr = serviceProvider.GetRequiredService<RoleManager<IdentityRole<int>>>();

        //add roles
        foreach (var role in Roles.RolesAll){
            if(!await roleMgr.RoleExistsAsync(role)){
                var result = await roleMgr.CreateAsync(new IdentityRole<int>(role));
            }
        }
    }

    public static async Task SeedAdmin(IServiceProvider serviceProvider, IConfiguration configuration){
        var userMgr = serviceProvider.GetRequiredService<UserManager<User>>();

        string? email = configuration["Seed:AdminEmail"];
        string? password = configuration["Seed:AdminPassword"];

        if(email == null || password == null){
            throw new Exception("SeedAdmin: email or password is null");
        }

		User admin = new User{  //use implicit constructors
			UserName = email,
			Email = email,
            EmailConfirmed = true
		};

        var result = await userMgr.CreateAsync(admin, password);
        if(result.Succeeded){
            await userMgr.AddToRoleAsync(admin, Roles.Admin);
        }
    }
}