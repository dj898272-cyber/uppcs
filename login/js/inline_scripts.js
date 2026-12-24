function changeHashOnLoad() {
        setTimeout("changeHashAgain()", "50");
    }



    $(document).ready(function () {
        // The sign-in page is the primary entry point; keep the concept note closed by default.
    });
    $(".toggle-password").click(function () {
        $(this).toggleClass("fa-eye fa-eye-slash");
        var input = $($(this).attr("toggle"));
        if (input.attr("type") == "password") {
            input.attr("type", "text");
        } else {
            input.attr("type", "password");
        }
    });
    $('.numberonly').keypress(function (e) {
        var charCode = (e.which) ? e.which : event.keyCode
        if (String.fromCharCode(charCode).match(/[^0-9]/g))
            return false;
    });
    $('.textonly').keypress(function () {
        return /[0-9a-zA-Z_ -]/i.test(event.key);
    })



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
            } else {
            }
        }
                );
            }
    else {
        sweetAlert({ title: message.replace("$", " <br/> "), text: messagemidStatus.replace("$", "<br/><br/> "), type: messageStatus, html: true, confirmButtonText: "OK" });
    }
        }
        function Validate() {
            if ($('#txtMobileNo').val() == "") {
                swal({ title: "Required/अपेक्षित", text: "Please Enter Registered Mobile No./कृपया पंजीकृत मोबाइल नंबर भरें।", type: "warning", html: true, confirmButtonText: "OK" });
                return false;
            }
            else if ($('#txtPassword').val() == "") {
                swal({ title: "Required/अपेक्षित", text: "Please Enter Password./कृपया पासवर्ड भरें।", type: "warning", html: true, confirmButtonText: "OK" });
                return false;
            }
            else if ($('#txtCaptcha').val() == "") {
                swal({ title: "Required/अपेक्षित", text: "Please Enter Calculated Captcha Value/कृपया कैप्चा भरें।", type: "warning", html: true, confirmButtonText: "OK" });
                return false;
            }
    }

     function noBack() { window.history.forward() }
        noBack();
        window.onload = noBack;
        window.onpageshow = function (evt) { if (evt.persisted) noBack() }
        window.onunload = function () { void (0) }
        function RefreshCaptcha() {
            if (typeof window.refreshLocalCaptcha === "function") {
                window.refreshLocalCaptcha();
            }
            return false;
        }


    $(document).ready(function () {
        if (typeof window.refreshLocalCaptcha === "function") {
            window.refreshLocalCaptcha();
        }
    })



    $('#btnLogin').click(function () {
        debugger;

        var seed = $("#hdnTest2").val();

        debugger;
        var username = $("#txtMobileNo").val();
        var password = $("#txtPassword").val();
        var capcha = $("#txtCaptcha").val();
        if (username == "") {
            swal("", "Provide Login Id", "information");
            $("#MobileNo").focus();
            return false;
        }
        if (password.toUpperCase() == "C2ED18676D55983B777625D865440882" || password == "") {
            swal("", "Provide Password", "information");
            $("#Password").focus();
            return false;
        }
        if (capcha == "") {
            swal("", "Provide Captcha", "information");
            $("#Captcha").focus();
            return false;
        }

        debugger;
        //$("#txtPassword").val(encriptdataAES(seed, password));
        //$("#txtMobileNo").val(encriptdataAES(seed, username));
        //$("#hdnLoginId").val(encriptdataAES(seed, username));

       /* getClient();*/
        return true;
    });
    function encriptdataAES(keyReq, ValueToEnc) {
        debugger;
        var key = CryptoJS.enc.Utf8.parse(keyReq);
        var iv = CryptoJS.enc.Utf8.parse(keyReq);

        var encryptedData = CryptoJS.AES.encrypt(CryptoJS.enc.Utf8.parse(ValueToEnc), key,
            {
                keySize: 128 / 8,
                iv: iv,
                mode: CryptoJS.mode.CBC,
                padding: CryptoJS.pad.Pkcs7
            });

        return encryptedData;
    }

    //function getClient() {
    //    // Connect to WMI
    //    var locator = new ActiveXObject("WbemScripting.SWbemLocator");
    //    var service = locator.ConnectServer(".");

    //    // Get the info
    //    var properties = service.ExecQuery("SELECT * FROM Win32_NetworkAdapterConfiguration");
    //    var e = new Enumerator(properties);

    //    var add = "";

    //    for (; !e.atEnd(); e.moveNext()) {
    //        var p = e.item();

    //        if (p.MACAddress != null) {
    //            add = add + p.MACAddress + "$";
    //        }
    //    }
    //    $("#hdnClient").val(add);
    //}



    document.addEventListener('keydown', function (e) {
        if (e.keyCode == 123) { // F12 key
            e.preventDefault();
            return false;
        } else if (e.ctrlKey && e.shiftKey && e.keyCode == 'I'.charCodeAt(0)) { // Ctrl+Shift+I
            e.preventDefault();
            return false;
        } else if (e.ctrlKey && e.shiftKey && e.keyCode == 'J'.charCodeAt(0)) { // Ctrl+Shift+J
            e.preventDefault();
            return false;
        } else if (e.ctrlKey && e.keyCode == 'U'.charCodeAt(0)) { // Ctrl+U
            e.preventDefault();
            return false;
        }
    });



    document.addEventListener('DOMContentLoaded', function () {
        var userNameInput = document.querySelector('.form-control[name="MobileNo"]');
        var passwordInput = document.querySelector('.form-control[name="Password"]');
/*        var captchaInput = document.querySelector('.form-control[name="Captcha"]');*/

        if (userNameInput) {
            userNameInput.addEventListener('cut', preventDefaultAction);
            userNameInput.addEventListener('copy', preventDefaultAction);
            userNameInput.addEventListener('paste', preventDefaultAction);
        }

        if (passwordInput) {
            passwordInput.addEventListener('cut', preventDefaultAction);
            passwordInput.addEventListener('copy', preventDefaultAction);
            passwordInput.addEventListener('paste', preventDefaultAction);
        }

        //if (captchaInput) {
        //    captchaInput.addEventListener('cut', preventDefaultAction);
        //    captchaInput.addEventListener('copy', preventDefaultAction);
        //    captchaInput.addEventListener('paste', preventDefaultAction);
        //}

        function preventDefaultAction(event) {
            event.preventDefault();
            //alert('Copying, cutting, and pasting are not allowed.');
        }



    });

    //For Emptytext(Not autofill field)
    function emptytext() {
        var userName = document.getElementById('MobileNo');
        var password = document.getElementById('Password');

        if (userName.hasAttribute('readonly')) {
            userName.removeAttribute('readonly');
        }

        if (password.hasAttribute('readonly')) {
            password.removeAttribute('readonly');
        }

    }
    //For Right Click Disable
    document.addEventListener('contextmenu', function (e) {
        e.preventDefault();
    });

