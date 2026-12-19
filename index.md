---
layout: landing
title: Home
description: Nolan McDermott's latest movie reviews, writing, adventures, and personal projects.
---

<section class="feed-hero home-compact" aria-labelledby="feed-heading">
  <header class="feed-heading">
    <div><p class="eyebrow">My digital life</p><h1 id="feed-heading">Noland.</h1></div>
  </header>
  <nav class="running-home" aria-label="My digital life">
  <div class="home-shortcuts">
    {% assign latest_watch = site.data.letterboxd_latest_watch %}
    {% assign poster_url = latest_watch.poster %}
    {% if latest_watch.tmdbId and latest_watch.tmdbId != '' %}
      {% assign poster_path = '/assets/images/letterboxd/' | append: latest_watch.tmdbId | append: '.jpg' %}
      {% assign uploaded_poster = site.static_files | where: 'path', poster_path | first %}
      {% if uploaded_poster %}{% assign poster_url = uploaded_poster.path | relative_url %}{% endif %}
    {% endif %}
    <a class="home-expedition home-expedition__link home-shortcut-movies" href="{{ latest_watch.url | default: 'https://letterboxd.com/NolanMcD/' | escape }}">
      <span class="home-expedition__photos home-shortcut-art">
        {% if poster_url and poster_url != '' %}
        <img src="{{ poster_url | escape }}" alt="">
        {% else %}
        <span class="home-shortcut-icon" aria-hidden="true"><svg viewBox="0 0 64 64" focusable="false"><rect x="9" y="12" width="46" height="40" rx="4"/><path d="M19 12v40M45 12v40M9 22h10M9 32h10M9 42h10M45 22h10M45 32h10M45 42h10"/><path d="m27 24 12 8-12 8z"/></svg></span>
        {% endif %}
      </span>
      <span class="home-expedition__caption"><span>{% if latest_watch.title %}Last watched on Letterboxd{% else %}Film diary{% endif %}</span><strong>{{ latest_watch.title | default: 'Letterboxd' | escape }} <span aria-hidden="true">&rarr;</span></strong></span>
    </a>
    <a class="home-expedition home-expedition__link home-shortcut-books" href="https://www.goodreads.com/user/show/128729179-nolan-mcdermott">
      <span class="home-expedition__photos home-shortcut-art">
        <img src="{{ '/assets/images/books/making-movies.jpg' | relative_url }}" alt="" width="292" height="450">
      </span>
      <span class="home-expedition__caption"><span>Currently reading on Goodreads</span><strong>Making Movies <span aria-hidden="true">&rarr;</span></strong><span>Sidney Lumet</span></span>
    </a>
    <a class="home-expedition home-expedition__link home-shortcut-crossword" href="https://www.instagram.com/nolan_mcdermott/">
      <span class="home-expedition__photos home-shortcut-art"><span class="home-shortcut-icon" aria-hidden="true"><svg viewBox="0 0 64 64" focusable="false"><path d="M9 19h12l5-7h12l5 7h12v34H9z"/><circle cx="32" cy="36" r="11"/><path d="M46 25h3"/></svg></span></span>
      <span class="home-expedition__caption"><span>Photos</span><strong>Instagram <span aria-hidden="true">&rarr;</span></strong></span>
    </a>
    <details class="home-social-menu">
      <summary class="home-expedition home-expedition__link home-shortcut-writing">
        <span class="home-expedition__photos home-shortcut-art"><span class="home-shortcut-icon" aria-hidden="true"><svg viewBox="0 0 64 64" focusable="false"><path d="M17 40a9 9 0 0 1-6-16 10 10 0 0 1 13-13 12 12 0 0 1 21 1 10 10 0 0 1 10 16 9 9 0 0 1-9 14H24"/><circle cx="19" cy="47" r="4"/><circle cx="10" cy="56" r="2"/></svg></span></span>
        <span class="home-expedition__caption"><span>Socials</span><strong>X / Reddit / YouTube <span aria-hidden="true">&#9662;</span></strong></span>
      </summary>
      <div class="home-social-links">
        <a href="https://x.com/NolanMcDerm">X</a>
        <a href="https://old.reddit.com/user/Sheepies123/">Reddit</a>
        <a href="https://www.youtube.com/@NolanMcD">YouTube</a>
      </div>
    </details>
    <a class="home-expedition home-expedition__link home-shortcut-code" href="https://github.com/NolanMcD">
      <span class="home-expedition__photos home-shortcut-art"><span class="home-shortcut-icon" aria-hidden="true"><svg viewBox="0 0 64 64" focusable="false"><rect x="6" y="10" width="52" height="42" rx="4"/><path d="M6 21h52M13 16h1M19 16h1M25 16h1m-3 13-7 7 7 7m20-14 7 7-7 7m-7-17-6 20"/></svg></span></span>
      <span class="home-expedition__caption"><span>Code</span><strong>GitHub <span aria-hidden="true">&rarr;</span></strong></span>
    </a>
  </div>
  {% include running-mileage.html %}
  <figure class="home-expedition">
    <a class="home-expedition__link" href="{{ '/projects/florida-keys/' | relative_url }}" aria-label="Explore Circumnavigating the Florida Keys">
      <span class="home-expedition__photos">
        <img src="{{ '/assets/images/circumnavigation/keys-paddle.webp' | relative_url }}" alt="" width="1024" height="768">
      </span>
      <span class="home-expedition__caption"><span>From the water</span><strong>Circumnavigating the Florida Keys <span aria-hidden="true">&rarr;</span></strong></span>
    </a>
  </figure>
  <figure class="home-expedition home-screenplays">
    <a class="home-expedition__link" href="{{ '/screenplays/' | relative_url }}" aria-label="Explore screenplays">
      <span class="home-expedition__photos">
        <img src="{{ '/assets/images/screenplays/yellowstone-fever.png' | relative_url }}" alt="Yellowstone Fever screenplay cover by Nolan McDermott, draft 2" width="768" height="960">
      </span>
      <span class="home-expedition__caption"><span>From the page</span><strong>Screenplays <span aria-hidden="true">&rarr;</span></strong></span>
    </a>
  </figure>
  </nav>
</section>

<script src="{{ '/assets/js/home-feed.js' | relative_url }}" defer></script>

{% include miami-weather-feature.html %}

<section class="home-projects" aria-labelledby="home-projects-heading">
  <div class="section-heading split-heading"><h2 id="home-projects-heading">Latest writing &amp; projects</h2><a class="text-link" href="{{ '/projects/' | relative_url }}">All writing &amp; projects &rarr;</a></div>
  <div class="archive-stream home-work-feed">{% include work-feed.html compact=true limit=3 %}</div>
</section>
<dialog id="dart-dialog" aria-labelledby="dart-title">
  <form method="dialog"><button aria-label="Close game">×</button></form>
  {% include darts.html %}
</dialog>

<section class="section review-section" id="latest-reviews" aria-labelledby="reviews-heading">
  <div class="section-heading split-heading">
    <div>
      <p class="eyebrow">Fresh from the theater</p>
      <h2 id="reviews-heading">Latest reviews</h2>
    </div>
    <a class="text-link" href="{{ '/reviews/' | relative_url }}">All reviews <span aria-hidden="true">→</span></a>
  </div>

  {% assign movie_reviews = site.posts | where: "layout", "review" %}
  {% if movie_reviews != empty %}
  <div class="review-grid">
    {% for review in movie_reviews limit: 6 %}
    <article class="review-card">
      {% if review.poster %}
      <a class="poster" href="{{ review.url | relative_url }}"><img src="{{ review.poster | relative_url }}" alt="{{ review.title }} poster" width="200" height="300" loading="lazy"></a>
      {% else %}
      <a class="poster poster-placeholder" href="{{ review.url | relative_url }}" aria-label="Read {{ review.title }}"><span aria-hidden="true">N</span></a>
      {% endif %}
      <div class="review-body">
        <p class="review-kicker">{% if review.film_year %}{{ review.film_year }} · {% endif %}{{ review.date | date: "%b %-d, %Y" }}</p>
        <h3><a href="{{ review.url | relative_url }}">{{ review.title }}</a></h3>
        {% if review.rating %}<p class="rating">{% include star-rating.html rating=review.rating %}</p>{% endif %}
        <p>{{ review.excerpt | strip_html | truncatewords: 24 }}</p>
      </div>
    </article>
    {% endfor %}
  </div>
  {% else %}
  <div class="empty-reel">
    <span aria-hidden="true">◎</span>
    <div><h3>The projector is warming up.</h3><p>My first full review is coming soon. Until then, browse everything I've logged on <a href="https://letterboxd.com/NolanMcD/">Letterboxd</a>.</p></div>
  </div>
  {% endif %}
</section>

<section class="home-rating-distribution" aria-labelledby="rating-distribution-heading">
  <header>
    <div><p class="eyebrow">My ratings curve</p><h2 id="rating-distribution-heading">How I rate what I watch</h2></div>
    <p>From the rare disasters to the movies I cannot stop recommending.</p>
  </header>
  <div class="home-rating-summary" id="home-rating-summary" aria-live="polite">
    <div><strong>—</strong><span>rated films</span></div>
    <div><strong>—</strong><span>average rating</span></div>
    <div><strong>—</strong><span>most common</span></div>
  </div>
  <div class="home-rating-chart" id="home-rating-chart" role="group" aria-label="Loading rating distribution">
    <p class="feed-loading">Loading the Film Diary distribution…</p>
  </div>
  <p class="home-rating-source" id="home-rating-source"></p>
  <a class="text-link" href="{{ '/reviews/diary/' | relative_url }}">Explore every rating <span aria-hidden="true">→</span></a>
</section>

<section class="connect-strip" aria-labelledby="elsewhere-heading">
  <div><p class="eyebrow">Beyond the credits</p><h2 id="elsewhere-heading">There's more to explore.</h2></div>
  <div class="connect-links"><a href="{{ '/projects/' | relative_url }}">Writing &amp; Projects</a><a href="{{ '/about/' | relative_url }}">About Nolan</a><a href="mailto:boltjets24@gmail.com">Email</a></div>
</section>
