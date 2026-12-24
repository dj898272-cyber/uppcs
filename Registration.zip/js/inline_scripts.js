

        //$(document).ready(function () {
        //    $('.datepicker').datepicker(
        //        {
        //            language: 'en',
        //            autoclose: true,
        //            maxDate: new Date(),
        //            minDate: new Date(1990, 0, 1),
        //            dateFormat: 'dd/mm/yyyy'
        //        }
        //    );
        //    $('select').select2();
        //});
        $(function () {
            $(".datepicker").datepicker({
                format: 'dd/mm/yyyy',
                changemonth: true,
                changeyear: true,
            });
            $('select').select2();
        });
                                                                                        //window.onload = function () {

                                                                                        //    var chart = new CanvasJS.Chart("chartContainer", {
                                                                                        //        theme: "light2", // "light1", "light2", "dark1", "dark2"
                                                                                        //        exportEnabled: true,
                                                                                        //        animationEnabled: true,
                                                                                        //        title: {
                                                                                        //            text: ""
                                                                                        //        },
                                                                                        //        data: [{
                                                                                        //            type: "pie",
                                                                                        //            startAngle: 25,
                                                                                        //            toolTipContent: "<b>{label}</b>: {y}%",
                                                                                        //            showInLegend: "true",
                                                                                        //            legendText: "{label}",
                                                                                        //            indexLabelFontSize: 16,
                                                                                        //            indexLabel: "{label} - {y}%",
                                                                                        //            dataPoints: [{
                                                                                        //                y: 51.08,
                                                                                        //                label: "Chrome"
                                                                                        //            },
                                                                                        //            {
                                                                                        //                y: 27.34,
                                                                                        //                label: "Internet Explorer"
                                                                                        //            },
                                                                                        //            {
                                                                                        //                y: 10.62,
                                                                                        //                label: "Firefox"
                                                                                        //            },
                                                                                        //            {
                                                                                        //                y: 5.02,
                                                                                        //                label: "Microsoft Edge"
                                                                                        //            },
                                                                                        //            {
                                                                                        //                y: 4.07,
                                                                                        //                label: "Safari"
                                                                                        //            },
                                                                                        //            {
                                                                                        //                y: 1.22,
                                                                                        //                label: "Opera"
                                                                                        //            },
                                                                                        //            {
                                                                                        //                y: 0.44,
                                                                                        //                label: "Others"
                                                                                        //            }
                                                                                        //            ]
                                                                                        //        }]
                                                                                        //    });

                                                                                        //    var chart2 = new CanvasJS.Chart("chartContainer2", {
                                                                                        //        animationEnabled: true,
                                                                                        //        title: {
                                                                                        //            text: "",
                                                                                        //            horizontalAlign: "left"
                                                                                        //        },
                                                                                        //        data: [{
                                                                                        //            type: "doughnut",
                                                                                        //            startAngle: 60,
                                                                                        //            //innerRadius: 60,
                                                                                        //            indexLabelFontSize: 17,
                                                                                        //            indexLabel: "{label} - #percent%",
                                                                                        //            toolTipContent: "<b>{label}:</b> {y} (#percent%)",
                                                                                        //            dataPoints: [{
                                                                                        //                y: 67,
                                                                                        //                label: "Inbox"
                                                                                        //            },
                                                                                        //            {
                                                                                        //                y: 28,
                                                                                        //                label: "Archives"
                                                                                        //            },
                                                                                        //            {
                                                                                        //                y: 10,
                                                                                        //                label: "Labels"
                                                                                        //            },
                                                                                        //            {
                                                                                        //                y: 7,
                                                                                        //                label: "Drafts"
                                                                                        //            },
                                                                                        //            {
                                                                                        //                y: 15,
                                                                                        //                label: "Trash"
                                                                                        //            },
                                                                                        //            {
                                                                                        //                y: 6,
                                                                                        //                label: "Spam"
                                                                                        //            }
                                                                                        //            ]
                                                                                        //        }]
                                                                                        //    });
                                                                                        //    var chart3 = new CanvasJS.Chart("chartContainer3", {
                                                                                        //        animationEnabled: true,
                                                                                        //        theme: "light2", // "light1", "light2", "dark1", "dark2"
                                                                                        //        title: {
                                                                                        //            text: "GDP Growth Rate - 2016"
                                                                                        //        },
                                                                                        //        axisY: {
                                                                                        //            title: "Growth Rate (in %)",
                                                                                        //            suffix: "%"
                                                                                        //        },
                                                                                        //        axisX: {
                                                                                        //            title: "Countries"
                                                                                        //        },
                                                                                        //        data: [{
                                                                                        //            type: "column",
                                                                                        //            yValueFormatString: "#,##0.0#\"%\"",
                                                                                        //            dataPoints: [{
                                                                                        //                label: "India",
                                                                                        //                y: 7.1
                                                                                        //            },
                                                                                        //            {
                                                                                        //                label: "China",
                                                                                        //                y: 6.70
                                                                                        //            },
                                                                                        //            {
                                                                                        //                label: "Indonesia",
                                                                                        //                y: 5.00
                                                                                        //            },
                                                                                        //            {
                                                                                        //                label: "Australia",
                                                                                        //                y: 2.50
                                                                                        //            },
                                                                                        //            {
                                                                                        //                label: "Mexico",
                                                                                        //                y: 2.30
                                                                                        //            },
                                                                                        //            {
                                                                                        //                label: "UK",
                                                                                        //                y: 1.80
                                                                                        //            },
                                                                                        //            {
                                                                                        //                label: "United States",
                                                                                        //                y: 1.60
                                                                                        //            },
                                                                                        //            {
                                                                                        //                label: "Japan",
                                                                                        //                y: 1.60
                                                                                        //            }

                                                                                        //            ]
                                                                                        //        }]
                                                                                        //    });
                                                                                        //    chart.render();
                                                                                        //    chart2.render();
                                                                                        //    chart3.render();
                                                                                        //}
    


        var baseUrl = $('base').attr('href');
        var validFilesTypes = ["pdf", "PDF", "jpg", "JPG", "jpeg", "JPEG"];
        var extn;
        $(document).ready(function () {


            if ($('#chkDisclaimer').is(':checked') == true) {
                $("#btnSubmit").prop("disabled", false).css('cursor', 'pointer');
            }
            else {
                $("#btnSubmit").prop("disabled", true).css('cursor', 'not-allowed');
            }

            $('.query-button').click(function () {
            if ($(".query-button").attr('disabled') != 'disabled') {

                $('.query-button').hide();
            $('.section-hidden-1').removeClass('hidden');
            $('.button-panel').addClass('hidden');
            $('.otp-genrate-v').removeClass('hidden');
            $('#btnRaiseQuery').attr("onclick", "return SubmitQuery(this,1)").html("Respond")
                $('input[type="file"]').attr("onchange", "return MultiAttachmentFilesAdmin(this,'ResponseFile','2024255218');");
                }
            });

            $('#btnRaiseRnwlQuery').attr("onclick", "return SubmitRnwlQuery(this,1)").html("Respond")
            $('input[type="file"]').attr("onchange", "return MultiAttachmentFilesAdmin(this,'ResponseFile','2024255218');");

        });

        function SubmitQuery(obj, type) {
        debugger;
         var objId = $(obj).attr("id");
         var type = 1;
         var reg = '2024255218';
         var Text = "";
         var Title = "";
         var remark = '';
            var bteupupdaterollno = '';
         if (type == 1)
             Title = "Submit Response?";


         if (type == 1)
             Text = "Are you sure you want to submit Response?"

            remark = $("#txtQuery").val();
          

            bteupupdaterollno = $("#txtupdaterollno").val() || '';
            enrollmentno = $("#txtupdateenrollno").val() || '';
            Aktuupdaterollno = $("#txtupdaterollnoaktu").val() || '';
            Aktuenrollmentno = $("#txtupdateenrollnoaktu").val() || '';


        if (remark != "" && remark != 0 ) {
            sweetAlert({
                title: Title,
                text: Text,
                type: "warning",
                reverseButtons: true,
                showCancelButton: true,
                confirmButtonText: "Yes",
                cancelButtonText: "No",
                closeOnConfirm: true,
                closeOnCancel: true,
                customClass: "swal-back",
                html: true,
            },
                function (isConfirm) {

                    if (isConfirm) {

                $('#abc1').show()
                var data = new FormData();
                data.append("Query", remark);
                data.append("RegID", reg);
                        data.append("Doc", $('#hdnDocument').val());
                        
                            data.append("correctrollno", bteupupdaterollno);
                            data.append("correctenrollno", enrollmentno);
                        
                        
                            data.append("correctrollnoaktu", Aktuupdaterollno);
                            data.append("correctenrollnoaktu", Aktuenrollmentno);
                        

              
              
                data.append("proc", type);
                $.ajax({
                    url: '/online/ApplicationDashboard/AddQuery',
                    type: "POST",
                    processData: false,
                    contentType: false,
                    data: data,
                    datatype: 'Json',
                    success: function (response) {

                        if (type == 1) {
                            if (response == 'Success') {
                                $('#abc1').hide();
                                swal({ title: "", text: "Query has been Raised Successfully.", type: "success", html: true, confirmButtonText: "OK" })
                                location.reload();
                            }
                        }
                        else if (type == 2)
                        {
                            if (response == 'Success') {
                                $('#abc1').hide();
                                swal({
                                    title: "Rejected",
                                    text: "Application has been rejected successfully.",
                                    type:"success",
                                    showCancelButton: false,
                                    confirmButtonText: "Ok",
                                    cancelButtonText: "No",
                                    closeOnConfirm: true,
                                    closeOnCancel: true,
                                    html: true,
                                    },
                                        function (isConfirm) {
                                            if (isConfirm) {
                                                 window.location.href = "/online/AdminDashboard/RejectApplication"
                                            } else {
                                                return false;
                                            }
                                        }
                                    );
                            }
                        }
                    },
                    error: function (er) {
                        swal('Some problem occur !', '', 'error');
                    }
                });
            } else {
                return false;
            }
        }
    );
    }
    else {
            $("#txtQuery").focus().click();
        swal({ title: 'Required', text: "Please enter remark.", type: "warning", html: true })
        return false;
    }
    }

        //Response Query For Renewal
         function SubmitRnwlQuery(obj, type) {

         var objId = $(obj).attr("id");
         var type = 1;
         var reg = '2024255218';
         var Text = "";
         var Title = "";
         var remark = '';
         if (type == 1)
             Title = "Submit Response?";


         if (type == 1)
             Text = "Are you sure you want to submit Response?"

            remark = $("#txtQuery").val();
        if (remark != "" && remark != 0 ) {
            sweetAlert({
                title: Title,
                text: Text,
                type: "warning",
                reverseButtons: true,
                showCancelButton: true,
                confirmButtonText: "Yes",
                cancelButtonText: "No",
                closeOnConfirm: true,
                closeOnCancel: true,
                customClass: "swal-back",
                html: true,
            },
        function (isConfirm) {
            if (isConfirm) {

                $('#abc1').show()
                var data = new FormData();
                data.append("Query", remark);
                data.append("RegID", reg);
                data.append("Doc", $('#hdnDocument').val());
                data.append("proc", type);
                $.ajax({
                    url: '/online/ApplicationDashboard/AddQueryOnlineRenewal',
                    type: "POST",
                    processData: false,
                    contentType: false,
                    data: data,
                    datatype: 'Json',
                    success: function (response) {

                        if (type == 1) {
                            if (response == 'Success') {
                                $('#abc1').hide();
                                swal({ title: "", text: "Query has been Raised Successfully.", type: "success", html: true, confirmButtonText: "OK" })
                                location.reload();
                            }
                        }
                        else if (type == 2)
                        {

                            if (response == 'Success') {
                                $('#abc1').hide();
                                swal({
                                    title: "Rejected",
                                    text: "Application has been rejected successfully.",
                                    type:"success",
                                    showCancelButton: false,
                                    confirmButtonText: "Ok",
                                    cancelButtonText: "No",
                                    closeOnConfirm: true,
                                    closeOnCancel: true,
                                    html: true,
                                    },
                                        function (isConfirm) {
                                            if (isConfirm) {
                                                 window.location.href = "/online/AdminDashboard/RejectApplication"
                                            } else {
                                                return false;
                                            }
                                        }
                                    );
                            }
                        }
                    },
                    error: function (er) {
                        swal('Some problem occur !', '', 'error');
                    }
                });
            } else {
                return false;
            }
        }
    );
    }
    else {
            $("#txtQuery").focus().click();
        swal({ title: 'Required', text: "Please enter remark.", type: "warning", html: true })
        return false;
    }
    }
        $("#btnCancelQuery").click(function () {
        location.reload();;
    });

    function MultiAttachmentFilesAdmin(file, reportName, RegID) {
      //  debugger;
    var data = new FormData();
    var files = $(file).parent().find("input[type='file']").get(0).files;
    var id = $(file).next().attr('id');
    var num = $(file).attr('num');
    $('#abc1').show();
    var Url = '/online/ApplicationDashboard/UploadQueryFile';//'ApplicationForm/UploadFile';
    if (files.length > 0) {
        data.append("MyImages", files[0]);
        data.append("ReportName", reportName);
        data.append("RegID", RegID);
        data.append("Doc", $('#hdnDocument').val());
    } else {
        $('#abc1').hide();
        return false;
    }
    $.ajax({
        url: Url,
        type: "POST",
        processData: false,
        contentType: false,
        data: data,
        datatype: 'Json',
        success: function (response) {
            if (response != null) {
              //  debugger;
                if (response.includes(".pdf", 1)) {

                        $('#ViewAdmFile').show();
                        $('#ViewAdmFile').prop("href",'../Content/QueryRaisedDocument/' + response);
                        $('#ViewAdmFile').prop("style", "display:inline-block");
                        $("#" + id).val("/Content/QueryRaisedDocument/" + response);
                        if (extn == "pdf" || extn == "PDF") {
                            swal({ title: "File Uploaded !", text: "File Uploaded Successfully.", type: "success", html: true, confirmButtonText: "OK" })
                        }
                        else {
                            swal({ title: "File Uploaded !", text: "File Uploaded Successfully.", type: "success", html: true, confirmButtonText: "OK" })
                        }

                }
                else {
                    if (response != '') {
                        swal({ title: "Invaid File !", text: response, type: "warning", html: true, confirmButtonText: "OK" })
                    } else
                        swal({ title: "Invaid File !", text: "Only pdf file allowed.", type: "warning", html: true, confirmButtonText: "OK" })
                }
            } else {
                $('#' + reportName).val('');
                swal({ title: "Not Allowed", text: response[0], type: "warning", html: true, confirmButtonText: "OK" })
            }
            $('#abc1').hide();
        },
        error: function (er) {
            $('#abc1').hide();
            swal('Some problem occur !', '', 'error');
        }
    });
    };

    function CheckExtension(file) {
        var filePath = file.value;
        var ext = filePath.substring(filePath.lastIndexOf('.') + 1).toLowerCase();
        extn = ext
        // alert(ext);
        if (ext != '') {
            var isValidFile = false;
            for (var i = 0; i < validFilesTypes.length; i++) {
                if (ext == validFilesTypes[i]) {
                    isValidFile = true;
                    break;
                }
            }
            if (!isValidFile) {
                file.value = null;
                swal({ title: "Invalid File", text: "Please upload JPEG/PDF file only.", type: "warning", html: true, confirmButtonText: "OK" });
            }
        }
        return isValidFile;
    }

    var validFileSize = 2 * 1024 * 1024;

    function CheckFileSize(file) {
        /*global document: false */
        var fileSize = file.files[0].size;
        var isValidFile = false;
        if (fileSize !== 0 && fileSize <= validFileSize) {
            isValidFile = true;
        }
        else {
            file.value = null;
            swal({ title: "Invalid File", text: 'File size should not exceed 2 MB ', type: "warning", html: true, confirmButtonText: "OK" });
        }
        return isValidFile;
    }

    function CheckFile(file) {
        var isValidFile = CheckExtension(file);
        if (isValidFile) {
            isValidFile = CheckFileSize(file);
        }
        return isValidFile;
    }
    