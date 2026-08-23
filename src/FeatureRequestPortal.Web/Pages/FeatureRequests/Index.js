$(function () {

    var createModal = new abp.ModalManager(
        abp.appPath + 'FeatureRequests/CreateModal'
    );

    var customSorting = null;

    var dataTable = $('#FeatureRequestsTable').DataTable(
        abp.libs.datatables.normalizeConfiguration({

            serverSide: true,
            paging: true,
            pageLength: 15,
            lengthChange: false,
            searching: false,
            scrollX: true,

            // Backend applies CreationTime DESC by default.
            order: [],

            ajax: abp.libs.datatables.createAjax(
                featureRequestPortal.featureRequests.featureRequest.getList,
                function () {

                    var statusValue = $('#StatusFilter').val();

                    return {
                        status:
                            statusValue === undefined || statusValue === ''
                                ? null
                                : parseInt(statusValue),

                        sorting: customSorting
                    };
                }
            ),

            columnDefs: [
                {
                    title: 'Title',
                    data: 'title',
                    orderable: false,

                    render: function (data, type, row) {
                        return '<a href="/FeatureRequests/Details/' +
                            row.id +
                            '" ' +
                            'style="color: inherit; text-decoration: none; cursor: pointer;" ' +
                            'onmouseover="this.style.opacity=\'0.6\'" ' +
                            'onmouseout="this.style.opacity=\'1\'">' +
                            data +
                            '</a>';
                    }
                },

                {
                    title:
                        '<span class="vote-count-sort">' +
                        'Vote Count ' +
                        '<span class="vote-sort-icon">↕</span>' +
                        '</span>',

                    data: 'voteCount',
                    orderable: false
                },

                {
                    title: 'Status',
                    data: 'status',
                    orderable: false,

                    render: function (data) {

                        var statusNames = {
                            0: 'Pending',
                            1: 'Approved',
                            2: 'Rejected',
                            3: 'Planned',
                            4: 'Completed',
                            5: 'Cancelled'
                        };

                        return statusNames[data] ?? data;
                    }
                }
            ]
        })
    );


    // The code that provides the main behavior
    $(document).on('click', '.vote-count-sort', function () {

        if (customSorting === null) {

            customSorting = 'VoteCount DESC';

            $('.vote-sort-icon').text('↓');
        }
        else {

            customSorting = null;

            $('.vote-sort-icon').text('↕');
        }

        dataTable.ajax.reload();
    });


    createModal.onResult(function () {
        dataTable.ajax.reload();
    });


    $('#NewFeatureRequestButton').click(function (e) {
        e.preventDefault();
        createModal.open();
    });


    $('#StatusFilter').change(function () {

        customSorting = null;

        $('.vote-sort-icon').text('↕');

        dataTable.ajax.reload();
    });

});