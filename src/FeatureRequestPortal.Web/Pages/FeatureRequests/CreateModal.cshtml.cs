using System.ComponentModel.DataAnnotations;
using System.Threading.Tasks;
using FeatureRequestPortal.FeatureRequests;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Volo.Abp.AspNetCore.Mvc.UI.Bootstrap.TagHelpers.Form;

namespace FeatureRequestPortal.Web.Pages.FeatureRequests;

[Authorize]
public class CreateModalModel : FeatureRequestPortalPageModel
{
    [BindProperty]
    public CreateFeatureRequestViewModel FeatureRequest { get; set; } = null!;

    private readonly IFeatureRequestAppService _featureRequestAppService;

    public CreateModalModel(
        IFeatureRequestAppService featureRequestAppService)
    {
        _featureRequestAppService = featureRequestAppService;
    }

    public void OnGet()
    {
        FeatureRequest = new CreateFeatureRequestViewModel();
    }

    public async Task<IActionResult> OnPostAsync()
    {
        await _featureRequestAppService.CreateAsync(
            new CreateFeatureRequestDto
            {
                Title = FeatureRequest.Title,
                Description = FeatureRequest.Description
            }
        );

        return NoContent();
    }

    public class CreateFeatureRequestViewModel
    {
        [Required]
        [StringLength(200, MinimumLength = 10)]
        public string Title { get; set; } = null!;

        [TextArea]
        [StringLength(2000)]
        public string? Description { get; set; }
    }
}