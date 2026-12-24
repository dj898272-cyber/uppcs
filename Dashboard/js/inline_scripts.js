var message = '';
        var messageStatus = '';
        var messagemidStatus = '';
    var messageUrl = '';
        if (message) {
            if (messageUrl) {
                sweetAlert({
                    title: message.replace("$", " <br/> "),
                    text: messagemidStatus.replace("$", " <br/><br/> "),
                    type: messageStatus,
                    showCancelButton: false,
                    confirmButtonText: "OK",
                    cancelButtonText: "No",
                    closeOnConfirm: false,
                    closeOnCancel: false,
                    html: true,
                },
                    function (isConfirm) {
                        if (isConfirm) {
                            window.location.href = '';
                        }
                        else {
                        }
                    }
                );
            }
            else {
                sweetAlert({ title: message.replace("$", " <br/> "), text: messagemidStatus.replace("$", "<br/><br/> "), type: messageStatus, html: true, confirmButtonText: "OK" });
            }
    }









                

        function NotEnabled()
        {
            swal({
            title: "Not Allowed/अनुमति नहीं है", text: "You have already applied for Registration hence; you can’t apply for this service till your submitted application is under process with UP Pharmacy Council./आपने पंजीकरण के लिए आवेदन किया हुआ है अतः आप इस सेवा के लिए तब तक आवेदन नहीं कर सकते हैं जब तक आपका दर्ज आवेदन उ0प्र0 फार्मेसी काउंसिल के पास प्रक्रियाधीन है।", type: "info", html: true, confirmButtonText: "OK"
            });
            return false;
        }
        function ReqNotEnabled()
        {
            debugger;
             swal({
            title: "Not Allowed/अनुमति नहीं है", text: "You have already applied for Registration hence; you can’t apply for this service till your submitted application is under process with UP Pharmacy Council./आपने पंजीकरण के लिए आवेदन किया हुआ है अतः आप इस सेवा के लिए तब तक आवेदन नहीं कर सकते हैं जब तक आपका दर्ज आवेदन उ0प्र0 फार्मेसी काउंसिल के पास प्रक्रियाधीन है।", type: "info", html: true, confirmButtonText: "OK"
            });
            return false;
        }
        function TransNotEnabled()
        {
            swal({
            title: "Not Allowed/अनुमति नहीं है", text: "You have already applied for Registration hence; you can’t apply for this because of this service is only for  Request for Transfer of Pharmacist from other Council to UPPC./आप पहले ही पंजीकरण के लिए आवेदन कर चुके हैं; आप इसके लिए आवेदन नहीं कर सकते क्योंकि यह सेवा केवल फार्मासिस्ट के अन्य परिषद से यूपीपीसी में स्थानांतरण के लिए अनुरोध के लिए है।", type: "info", html: true, confirmButtonText: "OK"
            });
            return false;
    }

    function ReqNotEnabledNameAddress_Qualification()
    {
        swal({
            title: "Not Allowed/अनुमति नहीं है", text: "You are not eligible for this service. To avail this service, please get yourself registered for our Pharmacist Registration or Pharmacist Registration Renewal or Pharmacist Transfer from another Council to UPPC service and thereafter you may apply for requested service./आप इस सेवा के योग्य नहीं हैं। इस सेवा का लाभ उठाने के लिए, कृपया हमारे फार्मासिस्ट पंजीकरण या फार्मासिस्ट पंजीकरण नवीनीकरण या फार्मासिस्ट का दूसरी परिषद से यूपीपीसी में स्थानांतरण सेवा के लिए खुद को पंजीकृत करवाएं और उसके बाद आप अनुरोधित सेवा के लिए आवेदन कर सकते हैं।", type: "info", html: true, confirmButtonText: "OK"
        });
        return false;

    }

    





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
(() => {
    const searchInput = document.getElementById("page-search");
    const cards = Array.from(document.querySelectorAll(".page-card"));
    const resultCount = document.getElementById("result-count");
    const emptyState = document.getElementById("empty-state");

    if (!searchInput || !resultCount || !emptyState) return;

    const filterPages = () => {
        const query = searchInput.value.trim().toLocaleLowerCase();
        let visibleCount = 0;

        cards.forEach((card) => {
            const searchableText = `${card.textContent} ${card.dataset.search || ""}`.toLocaleLowerCase();
            const isVisible = searchableText.includes(query);
            card.hidden = !isVisible;
            if (isVisible) visibleCount += 1;
        });

        resultCount.textContent = String(visibleCount);
        emptyState.hidden = visibleCount !== 0;
    };

    searchInput.addEventListener("input", filterPages);
})();
