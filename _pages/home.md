---
layout: default
title: Materials science and electrochemical energy conversion
excerpt: Bo Jiang studies atomic structure, defects and reactions in functional and energy materials at the University of Oslo.
permalink: /
---
<main id="main-content">
{% include gateway.html %}
<div class="research-home field-notes">
  <section class="research-home__research" aria-labelledby="home-research">
    <h2 id="home-research">Research</h2>
    {% include specimen.html %}
    <div class="research-home__grid">
      {% for topic in site.data.research_topics %}
      <article class="research-card">
        <h3><a href="{{ '/research/' | relative_url }}#{{ topic.id }}">{{ topic.title | escape }}</a></h3>
        <p>{{ topic.summary | escape }}</p>
        <ul class="research-card__papers" aria-label="Representative publications">
          {% for paper in topic.papers %}
          <li><a href="{{ paper.url | relative_url }}">{{ paper.label | escape }}</a></li>
          {% endfor %}
        </ul>
      </article>
      {% endfor %}
    </div>
  </section>

  <section class="research-home__selected" aria-labelledby="home-selected-publications">
    <h2 id="home-selected-publications">Selected publications</h2>
    <ul class="research-home__selected-list">
      {% for paper in site.data.featured_publications %}
      <li>
        <a href="{{ paper.url | relative_url }}">{{ paper.title | escape }}</a>
        <span>{{ paper.venue | escape }} · {{ paper.year }}</span>
      </li>
      {% endfor %}
    </ul>
    <a class="research-home__all-publications" href="{{ '/publications/' | relative_url }}">All publications <span aria-hidden="true">→</span></a>
  </section>
<section class="research-home__updates" aria-labelledby="recent-updates">
<h2 id="recent-updates">Recent updates</h2>
<ul class="research-home__selected-list">
<li> <a href="/software/#fit2d-macro-video">Fit2D macros for diffraction data reduction</a> <span class="recent-update__meta">Workshop materials · <time datetime="2026-11-17">17 Nov 2026</time> </span>
</li>
<li> <a href="/software/#rmcprofile-video">Running RMCProfile fits</a> <span class="recent-update__meta">RMCProfile · <time datetime="2026-11-17">17 Nov 2026</time> </span>
</li>
<li> <a href="/software/#artemis-exafs-video">EXAFS fitting in Artemis</a> <span class="recent-update__meta">Athena and Artemis · <time datetime="2026-11-17">17 Nov 2026</time> </span>
</li>
</ul>
</section>
</div>
</main>
