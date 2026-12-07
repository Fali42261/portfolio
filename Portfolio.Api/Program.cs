using Portfolio.Api.Services;
var builder = WebApplication.CreateBuilder(args);
builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();
builder.Services.AddCors(options => options.AddPolicy("PortfolioUi", policy => policy.WithOrigins(builder.Configuration.GetSection("Cors:AllowedOrigins").Get<string[]>() ?? ["http://localhost:4200"]).AllowAnyHeader().AllowAnyMethod()));
builder.Services.AddSingleton<IContentService, JsonContentService>();
builder.Services.AddScoped<IEmailService, SmtpEmailService>();
var app = builder.Build();
if (app.Environment.IsDevelopment()) { app.UseSwagger(); app.UseSwaggerUI(); }
app.UseHttpsRedirection(); app.UseCors("PortfolioUi"); app.MapControllers();
app.MapGet("/health", () => Results.Ok(new { status = "healthy", service = "portfolio-api" }));
app.Run();