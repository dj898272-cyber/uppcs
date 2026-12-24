

    $(document).ready(function () {
        $('#myModal').show;
    })



    $(document).ready(function () {
        var message = '';
        var messageStatus = '';
        var messagemidStatus = '';
        var messageUrl = '';
        if (message) {
            if (messageUrl) {
                swal({
                    title: message.replace("$", " <br/> "),
                    text: messagemidStatus.replace("$", " <br/><br/> "),
                    type: messageStatus,
                    showCancelButton: false,
                    confirmButtonText: "Ok",
                    cancelButtonText: "No",
                    closeOnConfirm: true,
                    closeOnCancel: true,
                    html: true,
                },
                    function (isConfirm) {
                        if (isConfirm) {
                            window.location.href = '';
                        } else {
                            return false;
                        }
                    }
                );

            }
            else {
                swal({ title: message.replace("$", " <br/> "), text: messagemidStatus.replace("$", " <br/><br/> "), type: messageStatus, html: true, confirmButtonText: "OK" });
            }
        }
    })



    $(window).on('load', function () {
        var timer2 = $(".countdown").attr("id");
        var interval = setInterval(function () {
            var timer = timer2.split(':');
            //by parsing integer, I avoid all extra string processing
            var minutes = parseInt(timer[0], 10);
            var seconds = parseInt(timer[1], 10);
            --seconds;
            minutes = (seconds < 0) ? --minutes : minutes;
            if (minutes < 0) {
                $(".hiddenRecBtn").show();
                $(".countdownSpan").hide();
                clearInterval(interval)
            };
            seconds = (seconds < 0) ? 59 : seconds;
            seconds = (seconds < 10) ? '0' + seconds : seconds;
            //minutes = (minutes < 10) ?  minutes : minutes;
            $('.countdown').html(minutes + ':' + seconds);
            timer2 = minutes + ':' + seconds;
        }, 1000);
    });



    $(document).ready(function () {

      $('#N').click(function (e)
      {


          location.href = '/online/ApplicationDashboard/NewAndRenewalRestoration';

      });
        $('#Y').click(function (e)
        {





         location.href = '/online/ApplicationDashboard/RedirectRR';

      });

    });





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
    