using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.RazorPages;

namespace RegistroAsistencias.Pages
{
    public class AsistenciasModel : PageModel
    {
        public static List<Estudiante> ListaAsistentes { get; set; } = new List<Estudiante> { 
            new Estudiante{ Nombre="Ana Péres", Carrera="Ingeniería de Sistemas", Hora="08:00 AM"},
            new Estudiante{ Nombre="Juan Arias", Carrera="Ingeniería de Civil", Hora="08:01 AM"}
        };
        public void OnGet()
        {
        }
    }
}
