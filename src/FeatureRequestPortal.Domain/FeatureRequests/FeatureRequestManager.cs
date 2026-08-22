using System;
using System.Threading.Tasks;
using Volo.Abp;
using Volo.Abp.Domain.Repositories;
using Volo.Abp.Domain.Services;

namespace FeatureRequestPortal.FeatureRequests
{
    public class FeatureRequestManager : DomainService
    {
        private readonly IRepository<FeatureRequest, Guid> _repository;

        public FeatureRequestManager(
            IRepository<FeatureRequest, Guid> repository)
        {
            _repository = repository;
        }

        public async Task<FeatureRequest> CreateAsync(
            Guid id,
            string title,
            string? description)
        {
            var existingFeatureRequest =
                await _repository.FirstOrDefaultAsync(
                    x => x.Title == title && x.Description == description
                );

            if (existingFeatureRequest != null)
            {
                throw new BusinessException(
                    "FeatureRequestPortal:DuplicateFeatureRequest"
                );
            }

            return new FeatureRequest(
                id,
                title,
                description
            );
        }
    }
}