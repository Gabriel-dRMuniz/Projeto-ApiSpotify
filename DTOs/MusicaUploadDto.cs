using Microsoft.AspNetCore.Http;

namespace Spotify.DTOs
{
    public class MusicaUploadDto
    {
        public string Titulo { get; set; } = null!;
        public string Artista { get; set; } = null!;
        public string Tipo { get; set; } = null!;
        public IFormFile Arquivo { get; set; } = null!;
        public IFormFile Capa { get; set; } = null!;
    }
}
