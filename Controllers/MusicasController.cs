using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Spotify.Context;
using Spotify.Models;

namespace Spotify.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class MusicasController : ControllerBase
    {
        private readonly SpotifyContext _context;

        public MusicasController(SpotifyContext context)
        {
            _context = context;
        }

        // GET: api/musicas
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Musica>>> GetMusicas()
        {
            return await _context.Musicas.ToListAsync();
        }

        // POST: api/musicas
        [HttpPost]
        public async Task<ActionResult<Musica>> CriarMusica(Musica musica)
        {
            _context.Musicas.Add(musica);
            await _context.SaveChangesAsync();
            return CreatedAtAction(nameof(GetMusicas), new { id = musica.Id }, musica);
        }

        // DELETE: api/musicas/{id}
        [HttpDelete("{id}")]
        public async Task<IActionResult> RemoverMusica(int id)
        {
            var musica = await _context.Musicas.FindAsync(id);
            if (musica == null)
            {
                return NotFound();
            }

            _context.Musicas.Remove(musica);
            await _context.SaveChangesAsync();

            return NoContent();
        }
    }
}
