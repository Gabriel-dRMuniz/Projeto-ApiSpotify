using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace Spotify.Models
{
public class Musica
{
    public int Id { get; set; }
    public string Nome { get; set; } = string.Empty;
    public string Artista { get; set; } = string.Empty;
    public string Tipo { get; set; } = string.Empty; 
    public string Link { get; set; } = string.Empty;
    public string Capa { get; set; } = string.Empty; 
}
}