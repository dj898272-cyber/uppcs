


        $(document).ready(function () {

             printFunc();
         });


         $("#chkFormDisclaimer").change(function () {

             var ischecked = $(this).is(':checked');
             if (!ischecked) {

                 $("#btnFinalSubmit").prop("disabled", true).css('cursor', 'not-allowed');

             }
             else {
                 $("#btnFinalSubmit").prop("disabled", false).css('cursor', 'pointer');

             }

         });

        function printFunc() {
            debugger;
             var divContents =  $('#dvprint').html();
             var printWindow = window.open('', '', 'width=1200,height=900');
             var css = '<link href = "~/Content/css/bootstrap.css" rel = "stylesheet" />' +
                 '<link href="~/Content/css/all.css" rel="stylesheet" />' +
                 '<link href="~/Content/css/dataTables.bootstrap5.min.css" rel="stylesheet" />' +
                 '<link href="~/Content/css/custom_theme.css" rel="stylesheet" />' +
                 '<link rel="stylesheet" href="~/Content/css/draggle.css">' +
                 '<link href="~/Content/css/responsive.css" rel="stylesheet" />' +
                 '<link href="~/Content/css/select2.min.css" rel="stylesheet" />' +
                 '<link href="~/Content/css/sweetalert.css" rel="stylesheet" />' +
                 '<style type="text/css">.img-dummy img,.img-dummy-sing img{max-height: 100px;max-width: 100px;}td a{display:none} .showView {display: block !important} tr th {text-align:left}</style>';
             
             printWindow.document.write('<html>')
            printWindow.document.write('<head><title>Application Form</title>' + css + '<style>body{font-size:12px; font-family: arial;} table tr th strong{font-size: 12px; font - weight: 800;} table tbody{font-size:11px !important} table tr td {padding:6px 5px !important;} h2{font-size:15px !important;padding: 0px 0px 0px 0px !important;margin: 0px 0px 5px 0px !important;} h3{font-size:26px !important;padding: 0px 0px 7px 0px !important; margin: 0;} h4{font-size:13px !important;font-weight:700 !important ;padding: 0px 0px 7px 0px !important;} .font-weight{font-weight:700} a{text-decoration: none;} .text-center{text-align:center} .table-bordered {border: 1px solid #000;    border-collapse: collapse;}  .table-bordered tr th, .table-bordered tr td{border: 1px solid rgba(8, 7, 7, 0.15);padding-left: 5px;} table tr th span{text-align:left} .table-striped>tbody>tr:nth-of-type(odd) {background-color: #fff0;}</style><style media="print">.printbtn { display: none;}</style></head>');

             var image = "";
             image = ' <body>'
             printWindow.document.write(divContents);
             printWindow.document.close();
             printWindow.print();
         }
