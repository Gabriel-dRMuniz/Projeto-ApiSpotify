using Microsoft.AspNetCore.Mvc;
using Spotify.Context;
using Spotify.Models;
using Spotify.DTOs;
using Microsoft.EntityFrameworkCore;

namespace Spotify.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class MusicasController : ControllerBase
    {
        private readonly SpotifyContext _context;
        private readonly IWebHostEnvironment _env;

        public MusicasController(SpotifyContext context, IWebHostEnvironment env)
        {
            _context = context;
            _env = env;
        }

        // GET: api/musicas
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Musica>>> GetMusicas()
        {
            return await _context.Musicas.ToListAsync();
        }

        // GET: api/musicas/{id}
        [HttpGet("{id}")]
        public async Task<ActionResult<Musica>> GetMusica(int id)
        {
            var musica = await _context.Musicas.FindAsync(id);
            if (musica == null) return NotFound();
            return musica;
        }

        // POST: api/musicas
        [HttpPost]
        public async Task<ActionResult<Musica>> CriarMusica([FromForm] MusicaUploadDto dto)
        {
            if (dto.Arquivo == null || dto.Capa == null)
                return BadRequest("Arquivo e capa são obrigatórios.");

            // Pasta de uploads
            var uploadPath = Path.Combine(_env.WebRootPath, "uploads");
            if (!Directory.Exists(uploadPath))
                Directory.CreateDirectory(uploadPath);

            // Salvar arquivo de música
            var arquivoNome = $"{Guid.NewGuid()}_{dto.Arquivo.FileName}";
            var arquivoPath = Path.Combine(uploadPath, arquivoNome);
            using (var stream = new FileStream(arquivoPath, FileMode.Create))
                await dto.Arquivo.CopyToAsync(stream);

            // Salvar capa
            var capaNome = $"{Guid.NewGuid()}_{dto.Capa.FileName}";
            var capaPath = Path.Combine(uploadPath, capaNome);
            using (var stream = new FileStream(capaPath, FileMode.Create))
                await dto.Capa.CopyToAsync(stream);

            var musicaEntity = new Musica
            {
                Nome = dto.Titulo,
                Artista = dto.Artista,
                Tipo = dto.Tipo,
                Link = $"/uploads/{arquivoNome}",
                Capa = $"/uploads/{capaNome}"
            };

            _context.Musicas.Add(musicaEntity);
            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(GetMusica), new { id = musicaEntity.Id }, musicaEntity);
        }

        // DELETE: api/musicas/{id}
        [HttpDelete("{id}")]
        public async Task<IActionResult> RemoverMusica(int id)
        {
            var musica = await _context.Musicas.FindAsync(id);
            if (musica == null) return NotFound();

            // Remover arquivos físicos
            var arquivoFisico = Path.Combine(_env.WebRootPath, musica.Link.TrimStart('/'));
            if (System.IO.File.Exists(arquivoFisico))
                System.IO.File.Delete(arquivoFisico);

            var capaFisica = Path.Combine(_env.WebRootPath, musica.Capa.TrimStart('/'));
            if (System.IO.File.Exists(capaFisica))
                System.IO.File.Delete(capaFisica);

            _context.Musicas.Remove(musica);
            await _context.SaveChangesAsync();
            return NoContent();
        }
    }
}
