$(function () {

    // 初期状態：q1〜q3・view-lp・footerを非表示
    $('.q1, .q2, .q3, .view-lp, footer').hide();

    // FVのCTAクリック → q1を表示
    $('.cta01').on('click', function () {
        $('.fv').hide();
        $('.q1').show();
        $('html, body').animate({ scrollTop: $('.q1').offset().top });
    });

    // q1の選択肢クリック → q2を表示
    $('.q1 .q-list li').on('click', function () {
        $('.q1 .q-list li').removeClass('active');
        $(this).addClass('active');
        $('.q2').show();
        $('html, body').animate({ scrollTop: $('.q2').offset().top });
    });

    // q2の選択肢クリック → q3を表示
    $('.q2 .q-list li').on('click', function () {
        $('.q2 .q-list li').removeClass('active');
        $(this).addClass('active');
        $('.q3').show();
        $('html, body').animate({ scrollTop: $('.q3').offset().top });
    });

    // q3の選択肢クリック → activeを付与
    $('.q3 .q-list li').on('click', function () {
        $('.q3 .q-list li').removeClass('active');
        $(this).addClass('active');
    });

    // q3の「回答を完了する」クリック → view-lpを表示
    $('.q-finish').on('click', function () {
        $('.q1, .q2, .q3').hide();
        $('.view-lp, footer').show();

        $(".slider").slick({
            autoplay: false,
            autoplaySpeed: 3000,
            infinite: true,
            arrows: true,
            appendArrows: $('.arrow-box'),
            prevArrow: '<div class="slide-arrow prev-arrow"></div>',
            nextArrow: '<div class="slide-arrow next-arrow"></div>',
            dots: false,
            centerMode: false,
            centerPadding: '0',
            slidesToShow: 1,
        });

        $('html, body').animate({ scrollTop: $('.view-lp').offset().top });
    });





    /*=================================================
    アコーディオンメニュー
    ===================================================*/
    jQuery(function ($) {
        $(document).off('click', '.accordion-header').on('click', '.accordion-header', function (e) {
            e.preventDefault();
            e.stopPropagation();

            var $header = $(this);
            var $content = $header.next('.accordion-content');

            if ($header.hasClass('is-active')) {
                $header.removeClass('is-active');
                $content.stop().slideUp(400);
            } else {
                $header.addClass('is-active');
                $content.stop().slideDown(400);
            }
        });
    });
});
