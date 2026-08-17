// ===============================
// Wait for Page Load
// ===============================
$(function () {

    // Loader
    $(".loader").fadeOut(800);

    // Navbar Shadow
    $(window).on("scroll", function () {
        if ($(this).scrollTop() > 50) {
            $(".navbar").addClass("shadow-lg");
        } else {
            $(".navbar").removeClass("shadow-lg");
        }
    });

    // Smooth Scroll
    $("a[href^='#']").on("click", function (e) {
        var target = $(this.getAttribute("href"));
        if (target.length) {
            e.preventDefault();
            $("html,body").animate({
                scrollTop: target.offset().top - 70
            }, 700);
        }
    });

    // Back To Top
    $(window).scroll(function () {
        if ($(this).scrollTop() > 250) {
            $("#topBtn").fadeIn();
        } else {
            $("#topBtn").fadeOut();
        }
    });

    $("#topBtn").click(function () {
        $("html,body").animate({
            scrollTop: 0
        }, 700);
    });

    // Fade Up Animation
    function reveal() {
        $(".fade-up").each(function () {
            var top = $(this).offset().top;
            var win = $(window).scrollTop();
            var h = $(window).height();

            if (top < win + h - 100) {
                $(this).addClass("show");
            }
        });
    }

    reveal();
    $(window).on("scroll", reveal);

    // Counter Animation
    $(".counter").each(function () {
        $(this).prop("Counter", 0).animate({
            Counter: $(this).data("count")
        }, {
            duration: 2500,
            easing: "swing",
            step: function (now) {
                $(this).text(Math.ceil(now));
            }
        });
    });

    // Dark Mode
    $("#modeToggle").click(function () {
        $("body").toggleClass("dark");

        if ($("body").hasClass("dark")) {
            $(this).html("☀ Light");
        } else {
            $(this).html("🌙 Dark");
        }
    });

    // Card Hover Effect
    $(".glass-card").hover(function () {
        $(this).css({
            transform: "translateY(-15px) scale(1.03)"
        });
    }, function () {
        $(this).css({
            transform: "translateY(0) scale(1)"
        });
    });

    // Ripple Button Effect
    $(".btn-main").click(function (e) {

        var x = e.pageX - $(this).offset().left;
        var y = e.pageY - $(this).offset().top;

        var ripple = $("<span class='ripple'></span>");

        ripple.css({
            left: x,
            top: y
        });

        $(this).append(ripple);

        setTimeout(function () {
            ripple.remove();
        }, 600);

    });

    // Contact Form Validation
    $("#contactForm").submit(function (e) {

        e.preventDefault();

        var name = $("#name").val().trim();
        var email = $("#email").val().trim();
        var message = $("#message").val().trim();

        if (name == "" || email == "" || message == "") {

            alert("Please fill all fields.");

            return false;
        }

        alert("Message sent successfully!");

        this.reset();

    });

});

// ===============================
// Typing Effect
// ===============================

const words = [
    "Creative Website",
    "Modern Design",
    "Bootstrap SPA",
    "Responsive UI",
    "Animated Experience"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typingEffect() {

    const el = document.getElementById("typing");

    if (!el) return;

    let current = words[wordIndex];

    if (!deleting) {

        el.innerHTML = current.substring(0, charIndex++);

        if (charIndex > current.length) {
            deleting = true;

            setTimeout(typingEffect, 1200);

            return;
        }

    } else {

        el.innerHTML = current.substring(0, charIndex--);

        if (charIndex < 0) {
            deleting = false;
            wordIndex++;

            if (wordIndex >= words.length)
                wordIndex = 0;
        }

    }

    setTimeout(typingEffect, deleting ? 60 : 120);

}

typingEffect();

// ===============================
// Digital Clock
// ===============================

function updateClock() {

    let d = new Date();

    let h = String(d.getHours()).padStart(2, '0');
    let m = String(d.getMinutes()).padStart(2, '0');
    let s = String(d.getSeconds()).padStart(2, '0');

    let clock = document.getElementById("clock");

    if (clock)
        clock.innerHTML = h + ":" + m + ":" + s;

}

setInterval(updateClock, 1000);

// ===============================
// Random Background Glow
// ===============================

setInterval(function () {

    let colors = [
        "#ff416c",
        "#2575fc",
        "#00c9ff",
        "#6a11cb",
        "#00e676",
        "#ff9800"
    ];

    let random = colors[Math.floor(Math.random() * colors.length)];

    $(".hero").css("box-shadow", "0 0 120px " + random);

}, 3000);

// ===============================
// Floating Icons Animation
// ===============================

setInterval(function () {

    $(".service-icon").each(function () {

        $(this).animate({
            marginTop: "-10px"
        }, 400).animate({
            marginTop: "0px"
        }, 400);

    });

}, 2500);

// ===============================
// Mouse Glow
// ===============================

document.addEventListener("mousemove", function (e) {

    let glow = document.getElementById("cursorGlow");

    if (!glow) return;

    glow.style.left = e.clientX + "px";
    glow.style.top = e.clientY + "px";

});

// ===============================
// Welcome Message
// ===============================

setTimeout(function () {

    console.log("Welcome to Colorful Animated SPA");

}, 1000);

$(window).on("load", function () {
    setTimeout(function () {
        $(".loader").fadeOut(500, function () {
            $(this).remove();
        });
    }, 300);
});
