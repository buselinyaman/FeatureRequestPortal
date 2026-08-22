$(function () {

    var featureRequestId =
        window.location.pathname.split('/').pop();


    // NORMAL USER - VOTE

    $('#VoteButton').click(function () {

        featureRequestPortal.featureRequests.featureRequest
            .vote(featureRequestId)
            .then(function () {

                abp.notify.success(
                    'Your vote has been added.'
                );

                location.reload();
            });

    });


    // NORMAL USER - COMMENT

    $('#AddCommentButton').click(function () {

        var commentText =
            $('#CommentText').val().trim();

        if (commentText.length < 100) {
            abp.message.warn(
                'Comment must be at least 100 characters.'
            );

            return;
        }

        if (commentText.length > 2000) {
            abp.message.warn(
                'Comment cannot exceed 2000 characters.'
            );

            return;
        }

        featureRequestPortal.featureRequests.featureRequest
            .addComment(
                featureRequestId,
                {
                    text: commentText
                }
            )
            .then(function () {

                abp.notify.success(
                    'Comment added successfully.'
                );

                location.reload();
            });

    });


    // ADMIN - UPDATE

    $('#UpdateStatusButton').click(function () {

        var status =
            parseInt($('#AdminStatus').val());

        var title =
            $('h5.card-title').text().trim();

        var description =
            $('p')
                .filter(function () {
                    return $(this)
                        .find('strong')
                        .text()
                        .trim() === 'Description:';
                })
                .clone()
                .children()
                .remove()
                .end()
                .text()
                .trim();

        featureRequestPortal.featureRequests.featureRequest
            .update(
                featureRequestId,
                {
                    title: title,
                    description: description,
                    status: status
                }
            )
            .then(function () {

                abp.notify.success(
                    'Feature Request updated successfully.'
                );

                location.reload();
            });

    });


    // ADMIN - DELETE

    $('#DeleteFeatureRequestButton').click(function () {

        abp.message.confirm(
            'Are you sure you want to delete this Feature Request?'
        ).then(function (confirmed) {

            if (!confirmed) {
                return;
            }

            featureRequestPortal.featureRequests.featureRequest
                .delete(featureRequestId)
                .then(function () {

                    abp.notify.success(
                        'Feature Request deleted successfully.'
                    );

                    window.location.href =
                        '/FeatureRequests';
                });

        });

    });

});