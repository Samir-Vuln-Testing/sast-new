
using Microsoft.AspNetCore.Mvc;
using OpenAI.Chat;

namespace VulnerableApp.Controllers
{
    [ApiController]
    [Route("api/identity")]
    public class IdentityVerificationController : ControllerBase
    {
        private readonly ChatClient _chatClient;

        public IdentityVerificationController(ChatClient chatClient)
        {
            _chatClient = chatClient;
        }

        [HttpPost("verify")]
        public async Task<IActionResult> VerifyIdentity(
            string SSN,
            string DOB,
            string socialSecurity)
        {
            var prompt = $"Verify identity: SSN {SSN}, Date of Birth {DOB}, Social Security {socialSecurity}";
            
            var response = await _chatClient.CompleteChatAsync(prompt);
            
            return Ok(response);
        }
    }
}
