// Click-to-play video boxes. Nothing is loaded from a video host until the visitor clicks.
//
//   <div class="yt" data-yt-id="VIDEO_ID" data-thumb="assets/poster/x.jpg" data-title="..."></div>
//
// data-yt-id   YouTube video ID (two-click embed, privacy-enhanced mode).
// data-src     A video file on this site instead (used for the local preview while
//              the films are not on YouTube yet). data-yt-id wins when both are set.
// data-thumb   Poster image; must be a local file, not YouTube's image server.
document.querySelectorAll('.yt').forEach(function (box) {
  var id = (box.dataset.ytId || '').trim();
  var src = (box.dataset.src || '').trim();
  var title = box.dataset.title || 'Video';

  if (box.dataset.thumb) {
    box.style.backgroundImage = 'url("' + box.dataset.thumb + '")';
    box.classList.add('has-thumb');
  }
  if (!id && !src) {
    box.innerHTML = '<div class="yt-soon">Video coming soon</div>';
    return;
  }

  var btn = document.createElement('button');
  btn.className = 'yt-button';
  btn.type = 'button';
  btn.setAttribute('aria-label', 'Play video: ' + title);
  // The notice sits in a bar along the bottom edge, so it does not cover the picture.
  btn.innerHTML = '<span class="play"></span>' + (id
    ? '<span class="yt-note">Clicking loads the video from YouTube (Google). Their privacy policy applies.</span>'
    : '');

  btn.addEventListener('click', function () {
    var el;
    if (id) {
      el = document.createElement('iframe');
      el.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(id) + '?autoplay=1&rel=0';
      el.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      el.allowFullscreen = true;
    } else {
      el = document.createElement('video');
      el.src = src;
      el.controls = true;
      el.autoplay = true;
      el.playsInline = true;
      if (box.dataset.thumb) el.poster = box.dataset.thumb;
    }
    el.title = title;
    box.innerHTML = '';
    box.appendChild(el);
  });
  box.appendChild(btn);
});
