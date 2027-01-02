using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using owmq_backend.Database;
using owmq_backend.Database.Entity;
using owmq_backend.Hubs;
using owmq_backend.Interfaces;
using owmq_backend.Seed;
using owmq_backend.Services;

var builder = WebApplication.CreateBuilder(args);
//if backend opened on local host machine and not docker, add Local environment appsettings (assumes postgres lives on port 5432 and localhost)
builder.Configuration.AddJsonFile("appsettings.Local.json", optional: true);

//database stuff
var connString = builder.Configuration.GetConnectionString("Default") ?? throw new InvalidOperationException("Connection String 'Default' not found...");
builder.Services.AddDbContext<owmqDbContext>(options => options.UseNpgsql(connString));

//identity library stuff
builder.Services
    .AddIdentity<User, IdentityRole<int>>(options => {
        options.User.RequireUniqueEmail = true;
        options.Password.RequireDigit = false;
        options.Password.RequireLowercase = false;
        options.Password.RequireUppercase = false;
        options.Password.RequireNonAlphanumeric = false;
        options.Password.RequiredLength = 1;
        options.Password.RequiredUniqueChars = 0;
    })
    .AddEntityFrameworkStores<owmqDbContext>()
    .AddDefaultTokenProviders(); // needed for password reset, email confirmation, 2FA
//configure cookies for identity
builder.Services.ConfigureApplicationCookie(options => {
    options.Cookie.Name = "owmq_auth_cookie";
    options.Cookie.SameSite = SameSiteMode.Strict;
    options.Cookie.SecurePolicy = CookieSecurePolicy.SameAsRequest; //NOTE: allow http locally, change to Always if deploying online
    options.ExpireTimeSpan = TimeSpan.FromDays(14);
    options.SlidingExpiration = true;

    options.Events.OnRedirectToLogin = context => { //return error code instead of redirect
        context.Response.StatusCode = 401;
        return Task.CompletedTask;
    };

    options.Events.OnRedirectToAccessDenied = context => { //return error code instead of redirect
        context.Response.StatusCode = 403;
        return Task.CompletedTask;
    };
});

// register custom services to handle logic for controllers
builder.Services.AddScoped<IAuthService, AuthService>();
builder.Services.AddScoped<IMapService, MapService>();
builder.Services.AddScoped<ILobbyService, LobbyService>();
builder.Services.AddScoped<IGameHubService, GameHubService>();

// Add services to the container.
builder.Services.AddSignalR();
builder.Services.AddControllers(); 
// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddOpenApi();

var app = builder.Build();

//seed, make roles and admin
using (var scope = app.Services.CreateScope()){
    await Seeder.SeedRoles(scope.ServiceProvider);
    bool AdminCreate = app.Configuration.GetValue<bool>("Seed:AdminCreate");
    if(AdminCreate){
        await Seeder.SeedAdmin(scope.ServiceProvider, app.Configuration);
    }
}

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment()){
    app.MapOpenApi();
}

//middleware order and declaration
app.UseHttpsRedirection();
app.UseAuthentication();
app.UseAuthorization();
app.MapControllers();
app.MapHub<GameHub>("/hubs/game");

app.Run();
