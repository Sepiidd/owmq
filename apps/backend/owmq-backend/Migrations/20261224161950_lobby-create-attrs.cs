using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace owmq_backend.Migrations
{
    /// <inheritdoc />
    public partial class lobbycreateattrs : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "Password",
                table: "Games",
                type: "text",
                nullable: true);

            migrationBuilder.AddColumn<string>(
                name: "RoomName",
                table: "Games",
                type: "text",
                nullable: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "Password",
                table: "Games");

            migrationBuilder.DropColumn(
                name: "RoomName",
                table: "Games");
        }
    }
}
