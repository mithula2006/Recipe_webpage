/**
 * JTGeats Landing Page Script
 * Handles Carousel, Modal Logic, and Video Interactions
 */

$(document).ready(function () {
    
    // --- Slider/Carousel Implementation ---
    // Using Slick Slider library for the "Popular Items" section
    $('.popular-items-slider').slick({
        infinite: true,
        slidesToShow: 3,
        slidesToScroll: 1,
        centerMode: true,
        centerPadding: '0px',
        autoplay: true,
        autoplaySpeed: 3000,
        pauseOnHover: true,
        prevArrow: $('.prev-arrow'),
        nextArrow: $('.next-arrow'),
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 2,
                    centerMode: false
                }
            },
            {
                breakpoint: 768,
                settings: {
                    slidesToShow: 1,
                    centerMode: true,
                    centerPadding: '40px'
                }
            },
            {
                breakpoint: 480,
                settings: {
                    slidesToShow: 1,
                    centerMode: true,
                    centerPadding: '20px'
                }
            }
        ]
    });

    // --- Request Dish Modal Logic ---
    const elements = {
        modalOverlay: $('#modalOverlay'),
        openModalBtn: $('#openModalBtn'),
        closeModalBtn: $('#closeModalBtn'),
        requestForm: $('#requestDishForm'),
        body: $('body')
    };

    /**
     * Opens the modal and disables body scrolling
     */
    const openModal = () => {
        elements.modalOverlay.css('display', 'flex').hide().fadeIn(300);
        elements.body.addClass('modal-open');
    };

    /**
     * Closes the modal and enables body scrolling
     */
    const closeModal = () => {
        elements.modalOverlay.fadeOut(300, function() {
            $(this).css('display', 'none');
            elements.body.removeClass('modal-open');
        });
    };

    // Event Listeners for Modal
    elements.openModalBtn.on('click', openModal);
    elements.closeModalBtn.on('click', closeModal);

    // Close modal when clicking on the overlay background
    elements.modalOverlay.on('click', function (e) {
        if ($(e.target).is(elements.modalOverlay)) {
            closeModal();
        }
    });

    // Handle Form Submission
    elements.requestForm.on('submit', function (e) {
        e.preventDefault();
        // Visual feedback
        const submitBtn = $(this).find('.btn-submit');
        const originalText = submitBtn.text();
        
        submitBtn.text('Submitting...').prop('disabled', true);
        
        setTimeout(() => {
            closeModal();
            alert('Success! Your request for a custom dish has been received.');
            
            // Reset for next time
            submitBtn.text(originalText).prop('disabled', false);
            elements.requestForm[0].reset();
        }, 800);
    });

    // --- Video Section Interaction ---
    const videoElements = {
        container: $('#videoContainer'),
        video: $('#promoVideo')[0]
    };

    if (videoElements.container.length && videoElements.video) {
        videoElements.container.on('click', function () {
            if (videoElements.video.paused) {
                videoElements.video.play();
                videoElements.container.addClass('playing');
            } else {
                videoElements.video.pause();
                videoElements.container.removeClass('playing');
            }
        });

        // Reset UI when video ends
        $(videoElements.video).on('ended', function () {
            videoElements.container.removeClass('playing');
        });
    }

});
