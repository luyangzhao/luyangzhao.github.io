document.querySelectorAll('.publication-video video').forEach(function (video) {
    const panel = video.closest('details');
    if (!panel) return;
    panel.addEventListener('toggle', function () {
        if (!panel.open) {
            video.pause();
            return;
        }
        if (video.ended) video.currentTime = 0;
        // Native controls remain available if playback needs a second tap.
        const playback = video.play();
        if (playback) playback.catch(function () {});
    });
});

$(document).ready(function() {
    $('a.abstract').click(function() {
        $(this).parent().parent().find(".abstract.hidden").toggleClass('open');
    });
    $('a.bibtex').click(function() {
        $(this).parent().parent().find(".bibtex.hidden").toggleClass('open');
    });
});
