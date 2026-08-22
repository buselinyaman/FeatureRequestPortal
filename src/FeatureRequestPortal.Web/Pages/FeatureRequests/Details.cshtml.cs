using System;
using System.Collections.Generic;
using System.Threading.Tasks;
using FeatureRequestPortal.FeatureRequests;
using FeatureRequestPortal.Permissions;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc.RazorPages;
using Volo.Abp.Identity;

namespace FeatureRequestPortal.Web.Pages.FeatureRequests;

public class DetailsModel : PageModel
{
    private readonly IFeatureRequestAppService _featureRequestAppService;
    private readonly IAuthorizationService _authorizationService;
    private readonly IIdentityUserRepository _identityUserRepository;

    public FeatureRequestDetailDto FeatureRequest { get; set; } = null!;

    public bool IsAdmin { get; set; }

    public Dictionary<Guid, string> CommentUserNames { get; set; } = new();

    public DetailsModel(
        IFeatureRequestAppService featureRequestAppService,
        IAuthorizationService authorizationService,
        IIdentityUserRepository identityUserRepository)
    {
        _featureRequestAppService = featureRequestAppService;
        _authorizationService = authorizationService;
        _identityUserRepository = identityUserRepository;
    }

    public async Task OnGetAsync(Guid id)
    {
        FeatureRequest =
            await _featureRequestAppService.GetAsync(id);

        var authorizationResult =
            await _authorizationService.AuthorizeAsync(
                User,
                FeatureRequestPortalPermissions.Manage
            );

        IsAdmin = authorizationResult.Succeeded;

        foreach (var comment in FeatureRequest.Comments)
        {
            if (!comment.CreatorId.HasValue)
            {
                continue;
            }

            var user = await _identityUserRepository.FindAsync(
                comment.CreatorId.Value
            );

            if (user != null)
            {
                CommentUserNames[comment.CreatorId.Value] = user.UserName;
            }
        }
    }
}