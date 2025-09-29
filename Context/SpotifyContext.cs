using Microsoft.EntityFrameworkCore;
using Spotify.Models;

namespace Spotify.Context
{
    public class SpotifyContext : DbContext
    {

            public SpotifyContext(DbContextOptions<SpotifyContext> options) : base(options) { }

            public DbSet<Musica> Musicas { get; set; }
        }

    }