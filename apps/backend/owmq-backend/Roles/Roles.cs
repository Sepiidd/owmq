namespace owmq_backend.Constants.Roles;

public static class Roles{
    public const string UserDefault = "user";
    public const string Admin = "admin";
    public const string Guest = "guest";

    public static readonly string[] RolesAll = [UserDefault, Admin, Guest];
}